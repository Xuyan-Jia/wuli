#!/usr/bin/env python3
"""Wuli image downloader. Standard library + curl + file; no runtime packages."""
import argparse
import hashlib
import json
import os
from pathlib import Path
import platform
import re
import shutil
import subprocess
import sys
import tempfile
from urllib.parse import urlsplit

MAX_BYTES = 40 * 1024 * 1024
MAX_ASSETS = 6
MIMES = {'.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png',
         '.webp': 'image/webp', '.gif': 'image/gif', '.tif': 'image/tiff', '.tiff': 'image/tiff'}
NAME = re.compile(r'[A-Za-z0-9][A-Za-z0-9_-]{0,79}\.(?:jpg|jpeg|png|webp|gif|tif|tiff)', re.I)
UA = 'Wuli-Teaching-Assets/1.0 (https://github.com/Xuyan-Jia/wuli)'


def validate(data):
    if not isinstance(data, dict) or not isinstance(data.get('assets'), list):
        raise ValueError('Manifest must be a JSON object with an assets array')
    assets = data['assets']
    if not 1 <= len(assets) <= MAX_ASSETS:
        raise ValueError(f'One batch must have 1–{MAX_ASSETS} images')
    seen = set()
    for a in assets:
        if not isinstance(a, dict):
            raise ValueError('Each asset must be an object')
        name, url = a.get('name'), a.get('url')
        if not isinstance(name, str) or not NAME.fullmatch(name) or name.lower() in seen:
            raise ValueError(f'Invalid or duplicate image filename: {name!r}')
        seen.add(name.lower())
        if not isinstance(url, str) or len(url) > 4096 or any(c.isspace() or ord(c) < 32 for c in url):
            raise ValueError(f'Invalid URL for {name}')
        u = urlsplit(url)
        if u.scheme != 'https' or not u.hostname or u.username is not None or u.password is not None:
            raise ValueError(f'Only public HTTPS image URLs without credentials: {name}')
        if u.hostname.lower() == 'localhost' or u.hostname.lower().endswith(('.local', '.localhost')):
            raise ValueError(f'Local URLs not accepted: {name}')
        for key in ('source', 'credit', 'purpose'):
            if key in a and (not isinstance(a[key], str) or len(a[key]) > 4096):
                raise ValueError(f'Invalid {key}: {name}')
    return assets


def mac_proxy():
    if platform.system() != 'Darwin':
        return []
    if any(os.environ.get(k) for k in ('https_proxy','HTTPS_PROXY','all_proxy','ALL_PROXY')):
        return []  # Honor explicitly configured terminal proxies first.
    try:
        s = subprocess.check_output(['/usr/sbin/scutil', '--proxy'], text=True, timeout=5)
        def val(key):
            m = re.search(r'^\s*' + key + r'\s*:\s*(.*?)\s*$', s, re.M)
            return m.group(1) if m else ''
        if val('HTTPSEnable') == '1':
            host, port = val('HTTPSProxy'), val('HTTPSPort')
            if host and port.isdigit() and 1 <= int(port) <= 65535:
                if ':' in host and not host.startswith('['):
                    host = '[' + host + ']'
                print('Using macOS HTTPS system proxy', file=sys.stderr)
                return ['--proxy', f'http://{host}:{port}']
        if val('SOCKSEnable') == '1':
            host, port = val('SOCKSProxy'), val('SOCKSPort')
            if host and port.isdigit() and 1 <= int(port) <= 65535:
                if ':' in host and not host.startswith('['):
                    host = '[' + host + ']'
                print('Using macOS SOCKS system proxy', file=sys.stderr)
                return ['--proxy', f'socks5h://{host}:{port}']
    except (OSError, subprocess.SubprocessError):
        pass
    return []


def download(a, directory, proxy):
    name = a['name']
    dst = directory / name
    print(f'Downloading {name}', flush=True)
    cmd = ['curl', '--disable', '--fail', '--location', '--max-redirs', '5',
           '--proto', '=https', '--proto-redir', '=https', '--globoff',
           '--silent', '--show-error', '--connect-timeout', '10', '--max-time', '90',
           '--max-filesize', str(MAX_BYTES), '--user-agent', UA,
           '--output', str(dst), *proxy, '--', a['url']]
    subprocess.run(cmd, check=True, timeout=100)
    n = dst.stat().st_size
    if not 0 < n <= MAX_BYTES:
        raise ValueError(f'Invalid image size: {name} ({n} bytes)')
    mime = subprocess.check_output(['file','-b','--mime-type',str(dst)], text=True, timeout=10).strip()
    if mime != MIMES[dst.suffix.lower()]:
        raise ValueError(f'{name}: expected {MIMES[dst.suffix.lower()]}, received {mime}')
    info = subprocess.check_output(['file','-b',str(dst)], text=True, timeout=10).strip()
    sha = hashlib.sha256()
    with dst.open('rb') as f:
        for chunk in iter(lambda: f.read(1024 * 1024), b''):
            sha.update(chunk)
    digest = sha.hexdigest()
    result = {k: a[k] for k in ('name','url','source','credit','purpose') if k in a}
    result.update(bytes=n, mime=mime, file_description=info, sha256=digest)
    print(f'  OK: {n:,} bytes; {info}', flush=True)
    return result


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('manifest', type=Path)
    p.add_argument('--output', type=Path, required=True)
    args = p.parse_args()
    if args.manifest.stat().st_size > 64 * 1024:
        raise ValueError('Manifest exceeds 64 KiB')
    assets = validate(json.loads(args.manifest.read_text(encoding='utf-8')))
    for tool in ('curl','file'):
        if not shutil.which(tool):
            raise RuntimeError(f'Missing required system tool: {tool}')
    output = args.output.resolve()
    if output.exists():
        raise FileExistsError(f'Output exists; refusing to overwrite: {output}')
    output.parent.mkdir(parents=True, exist_ok=True)
    proxy = mac_proxy()
    with tempfile.TemporaryDirectory(prefix='.wuli-assets-', dir=output.parent) as tmp:
        stage = Path(tmp) / 'images'
        stage.mkdir()
        records = [download(a, stage, proxy) for a in assets]
        (stage / 'sources.json').write_text(json.dumps({'assets': records}, ensure_ascii=False, indent=2)+'\n', encoding='utf-8')
        if output.exists():
            raise FileExistsError(f'Output exists: {output}')
        stage.rename(output)
    print(f'Complete: {output} ({len(records)} images)')


if __name__ == '__main__':
    try:
        main()
    except (OSError, ValueError, RuntimeError, subprocess.SubprocessError) as e:
        print(f'WULI ASSETS FAILED: {e}', file=sys.stderr)
        sys.exit(1)
