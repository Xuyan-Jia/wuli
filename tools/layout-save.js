import { createHash, randomUUID } from 'node:crypto';
import { readFile, realpath, open, rename, rm } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { endpoint, isLayout as validate, fonts as builtins, limits } from '../shared/editor/schema.js';

const loopback = new Set(['127.0.0.1','::1','::ffff:127.0.0.1']);
const revisionOf = raw => createHash('sha256').update(raw).digest('hex');
const send = (res,status,payload) => {
  res.writeHead(status,{'content-type':'application/json; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff'});
  res.end(JSON.stringify(payload));
};
const error = (status,message) => Object.assign(new Error(message),{status});
async function body(req){
  if(Number(req.headers['content-length'])>limits.body) throw error(413,'编辑记录太大。');
  const parts=[];let size=0;
  for await(const part of req){
    size+=part.length;
    if(size>limits.body) throw error(413,'编辑记录太大。');
    parts.push(part);
  }
  try{return JSON.parse(Buffer.concat(parts).toString('utf8'));}
  catch{throw error(400,'无法识别编辑记录。');}
}

export function layoutSave({layoutFiles,fonts}) {
  const allowed={...builtins,...fonts};
  const isLayout=value=>validate(value,allowed);
  // Serialize saves for the same course. The revision check also protects a later
  // save against overwriting an earlier one from a different editor tab.
  const pending=new Map();
  return {
    name:'wuli-local-layout-save',
    apply:'serve',
    configureServer(server){
      server.middlewares.use((req,res,next)=>{
        if(!req.url?.startsWith(endpoint)) return next();
        void (async()=>{
          const host=req.headers.host||'';
          if(!loopback.has(req.socket.remoteAddress) || !/^127\.0\.0\.1:\d+$/.test(host) ||
             (req.headers.origin && req.headers.origin!==`http://${host}`) ||
             req.headers['sec-fetch-site']==='cross-site'){
            throw error(403,'只能从本机课件编辑器访问。');
          }
          const course=req.url.slice(endpoint.length);
          if(!Object.hasOwn(layoutFiles,course)) throw error(404,'没有这个课件。');
          const root=await realpath(server.config.root);
          const target=resolve(root,layoutFiles[course]);
          if(await realpath(target)!==target) throw error(403,'不向链接指向的文件保存。');
          if(req.method==='GET'){
            const raw=await readFile(target,'utf8'), layout=JSON.parse(raw);
            if(!isLayout(layout)) throw error(500,'项目里的排版记录格式不正确。');
            return send(res,200,{layout,revision:revisionOf(raw)});
          }
          if(req.method!=='PUT') throw error(405,'不支持这个操作。');
          if(req.headers.origin!==`http://${host}` || req.headers['x-wuli-editor']!=='1' ||
             !/^application\/json(?:\s*;|$)/i.test(req.headers['content-type']||'')){
            throw error(403,'请从本机课件编辑器保存。');
          }
          const incoming=await body(req);
          if(!incoming || !/^[a-f0-9]{64}$/.test(incoming.revision) || !isLayout(incoming.layout)){
            throw error(400,'编辑记录中有不支持的选项。');
          }
          const save=(pending.get(course)||Promise.resolve()).catch(()=>{}).then(async()=>{
            const current=await readFile(target,'utf8');
            if(revisionOf(current)!==incoming.revision) throw error(409,'此文件已被其他窗口或 Git 更新。请先保留当前改动，再刷新，避免覆盖。');
            const raw=JSON.stringify(incoming.layout,null,2)+'\n';
            if(raw===current) return revisionOf(raw);
            const tmp=resolve(dirname(target),`.wuli-edit-${randomUUID()}.tmp`);
            try{
              const file=await open(tmp,'wx',0o644);
              try{await file.writeFile(raw,'utf8');}finally{await file.close();}
              await rename(tmp,target);
            } finally{await rm(tmp,{force:true});}
            return revisionOf(raw);
          });
          pending.set(course,save);
          try{return send(res,200,{revision:await save,file:layoutFiles[course]});}
          finally{if(pending.get(course)===save) pending.delete(course);}
        })().catch(e=>{
          if(!res.writableEnded) send(res,e.status||500,{error:e.status?e.message:'读取或写入项目文件失败。检查文件是否存在且可写。'});
        });
      });
    }
  };
}
