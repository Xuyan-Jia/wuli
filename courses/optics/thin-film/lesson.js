import { bindObservationLifecycle } from './observation.js';
import './total.js';
import './geometry.js';
import { bindReflectionLifecycle } from './reflection.js';
import { bindPhaseLifecycle } from './phase.js';
import { bindMechanismLifecycle } from './mechanisms.js';
import { initPart4 } from './part4.js';
import { createSlides } from '../../../shared/components/slides.js';
import { initPart2 } from './part2.js';
import { initPart3 } from './part3.js';
import { bindExperimentLifecycle } from './experiments.js';

const $ = id => document.getElementById(id);
function wavePath(fn, x, y, width, scale, samples=400) {
    return Array.from({length:samples+1}, (_,j)=>{
        const u=j/samples;
        return `${j?'L':'M'}${(x+u*width).toFixed(2)} ${(y-scale*fn(u)).toFixed(2)}`;
    }).join(' ');
}

// P07: each plot uses its own normalized amplitude; compare wavelengths, not interface amplitudes.
function drawOpticalPath() {
    const x=145,w=602;
    $('optical-path-plot').innerHTML = [3,6].map((cycles,i)=>{
        const y=104+i*155, peak=x+w/(4*cycles), end=peak+w/cycles;
        const color=i?'#286b82':'#365c6b';
        return `<g font-family="inherit" fill="#192f3c">
        <rect x="${x}" y="${y-54}" width="${w}" height="108" rx="5" fill="${i?'#e5eeed':'#efeee7'}"/>
        <text x="8" y="${y-8}" font-size="28" font-weight="500">${i?'介质':'真空'}</text>
        <text x="8" y="${y+25}" font-size="24" fill="#486273">n = ${i+1}</text>
        ${[0,1,2,3,4,5,6].map(k=>`<line x1="${x+k*w/6}" x2="${x+k*w/6}" y1="${y-49}" y2="${y+49}" stroke="#aabfc1" stroke-opacity=".32"/>`).join('')}
        <line x1="${x}" x2="${x+w+13}" y1="${y}" y2="${y}" stroke="#91a9ae" stroke-width="1.6"/>
        <path d="M${x+w+5} ${y-5} l8 5 -8 5" fill="none" stroke="#486273" stroke-width="1.6"/>
        <text x="767" y="${y+8}" font-size="23" font-style="italic">x</text>
        <path d="${wavePath(u=>Math.sin(2*Math.PI*cycles*u),x,y,w,34)}" fill="none" stroke="${color}" stroke-width="4"/>
        <path d="M${peak} ${y-58} v-9 H${end} v9" fill="none" stroke="#9a651d" stroke-width="2"/>
        <text x="${(peak+end)/2}" y="${y-78}" text-anchor="middle" font-size="26" fill="#8b5b1c">${i?'λ₀/2':'λ₀'}</text>
        <path d="M${x} ${y+48} V${y-48} l-4 7 m4 -7 l4 7" fill="none" stroke="#91a9ae" stroke-width="1.6"/><text x="${x-9}" y="${y-38}" text-anchor="end" font-size="20" fill="#486273">E/E₀</text>
        </g>`;
    }).join('')+`<path d="M${x} 326 v12 H${x+w} v-12" fill="none" stroke="#486273" stroke-width="2"/>
    <text x="${x+w/2}" y="369" font-size="26" text-anchor="middle" fill="#192f3c">相同几何距离 l</text>
    <text x="${x+w/2}" y="398" font-size="21" text-anchor="middle" fill="#486273">同一时刻的空间波形（振幅分别归一化）</text>`;
}

const colors=['#286b82','#745698','#9a651d'];
const plot = $('superposition-plot');
const x=111,w=576,centers=[43,131,219],scale=18;
// Draw the axes once. Every row shares the same amplitude scale, including the sum.
plot.innerHTML = centers.map((y,i)=>`<g fill="#486273">
    <rect x="${x}" y="${y-40}" width="${w}" height="80" rx="4" fill="#faf9f3"/>
    ${Array.from({length:7},(_,k)=>`<line x1="${x+k*w/6}" x2="${x+k*w/6}" y1="${y-39}" y2="${y+39}" stroke="#b5c9c9" stroke-opacity=".48"/>`).join('')}
    ${[-2,-1,0,1,2].map(k=>`<line x1="${x}" x2="${x+w}" y1="${y-k*scale}" y2="${y-k*scale}" stroke="#98adb2" stroke-width="${k===0?1.4:.8}" stroke-opacity="${k===0?.8:.28}"/>`).join('')}
    <text x="6" y="${y+8}" font-size="24" fill="${colors[i]}" font-weight="500">${['E₁','E₂','E₁+E₂'][i]}</text>
    ${i===0?`<text x="${x-9}" y="${y-2*scale+7}" text-anchor="end" font-size="18">2</text>`:""}
    <text x="${x-9}" y="${y+7}" text-anchor="end" font-size="18">0</text>
    ${i===2?`<text x="${x-9}" y="${y+2*scale+7}" text-anchor="end" font-size="18">−2</text>`:""}
    <path id="wave-${i}" fill="none" stroke="${colors[i]}" stroke-width="${i===2?3.5:3}" stroke-linecap="round"/>
</g>`).join('')+`${[0,1,2,3].map(k=>`<text x="${x+k*w/3}" y="287" text-anchor="middle" font-size="22" fill="#486273">${k}</text>`).join('')}
<text x="745" y="287" font-size="22" text-anchor="end" fill="#486273">x/λ</text>`;

function updateSuperposition() {
    const phaseDeg=Number($('phase').value), a=Number($('amplitude').value), time=Number($('time').value);
    const phase=phaseDeg*Math.PI/180;
    const e1=u=>Math.sin(6*Math.PI*u-2*Math.PI*time);
    const e2=u=>a*Math.sin(6*Math.PI*u-2*Math.PI*time+phase);
    const I=Math.max(0,1+a*a+2*a*Math.cos(phase));
    $('phase-value').textContent=`${phaseDeg}°`;
    $('amplitude-value').textContent=a.toFixed(2);
    $('time-value').textContent=time.toFixed(2);
    $('result-amplitude').textContent=`${Math.sqrt(I).toFixed(3)} A₁`;
    $('result-intensity').textContent=`${I.toFixed(3)} I₁`;
    $('intensity-meter').style.width=`${I/4*100}%`;
    [e1,e2,u=>e1(u)+e2(u)].forEach((f,i)=>$('wave-'+i).setAttribute('d',wavePath(f,x,centers[i],w,scale)));
    for(const id of ['phase','amplitude','time']) {
        const input=$(id);
        const percent=(Number(input.value)-Number(input.min))/(Number(input.max)-Number(input.min))*100;
        input.style.setProperty('--fill',`${percent}%`);
    }
    const constructive=(phaseDeg===0||phaseDeg===360)&&a===1;
    const destructive=phaseDeg===180&&a===1;
    $('constructive').classList.toggle('is-selected',constructive);
    $('destructive').classList.toggle('is-selected',destructive);
    $('constructive').setAttribute('aria-pressed',String(constructive));
    $('destructive').setAttribute('aria-pressed',String(destructive));
}
for(const id of ['phase','amplitude','time']) $(id).addEventListener('input',updateSuperposition);
for(const [id,p,a,t] of [['constructive',0,1,null],['destructive',180,1,null],['reset',90,1,0]]) {
    $(id).addEventListener('click',event=>{
        $('phase').value=p; $('amplitude').value=a;
        if(t!==null) $('time').value=t;
        updateSuperposition();
        if(event.detail) event.currentTarget.blur();
    });
}
drawOpticalPath();
updateSuperposition();
initPart2();
initPart3();
initPart4();
const deck = await createSlides();
bindExperimentLifecycle(deck);
bindMechanismLifecycle(deck);
bindPhaseLifecycle(deck);
bindReflectionLifecycle(deck);
bindObservationLifecycle(deck);
