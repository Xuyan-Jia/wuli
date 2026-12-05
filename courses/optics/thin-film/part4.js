import { curvePath } from '../../../shared/visualization/curves.js';

import {
    newtonDarkRadius,
    thinFilmIntensity
} from '../../../shared/physics/optics.js';

const SVG_NS = 'http://www.w3.org/2000/svg';

function drawNewtonPattern() {
    const group = document.getElementById('nr34-rings');
    if (!group) return;

    const wavelength = 589.3e-9; // m
    const R = 1;                 // m
    const n = 1;                 // air
    const nGlass = 1.52;

    const cx = 285;
    const cy = 230;
    const radius = 194;
    const samples = 500;

    // 第五级暗纹半径，用来确定整个显示区域。
    const rhoMax = newtonDarkRadius(
        5, wavelength, R, n
    ) * Math.sqrt(5.5 / 5);

    const fragment = document.createDocumentFragment();

    // 由外向内绘制同心圆，构成径向光强分布。
    for (let j = samples; j >= 1; j--) {
        const u = j / samples;
        const rho = rhoMax * u;

        // 与 P32、P34 的近轴理论保持一致。
        const d = rho * rho / (2 * R);

        const I = thinFilmIntensity(
            d, nGlass, n, 0,
            wavelength, Math.PI
        );

        const color = [
            Math.round(12 + 232 * I),
            Math.round(25 + 183 * I),
            Math.round(34 + 78 * I)
        ];

        const circle = document.createElementNS(
            SVG_NS, 'circle'
        );

        circle.setAttribute('cx', cx);
        circle.setAttribute('cy', cy);
        circle.setAttribute('r', radius * u);
        circle.setAttribute('fill', `rgb(${color.join(',')})`);

        fragment.append(circle);
    }

    group.replaceChildren(fragment);
}

export function initPart4() {
    drawNewtonPattern();
    drawNewtonStructure();
    initNewtonInstrument();
}


// P35-P36: Newton rings, mathematical structure
// and interactive optical instrument.

function nrElement(group, tag, attrs, content) {
    const el = document.createElementNS(
        group.namespaceURI, tag
    );

    for (const [key, value] of Object.entries(attrs)) {
        el.setAttribute(key, String(value));
    }

    if (content !== undefined) {
        el.textContent = content;
    }

    group.append(el);
    return el;
}

function nrIntensity(rho, wavelength, R, n) {
    return thinFilmIntensity(
        rho*rho/(2*R),
        1.52, n, 0, wavelength, Math.PI
    );
}

function nrSpectrum(wavelength) {
    let r = 0, g = 0, b = 0;

    if (wavelength < 440) {
        r = (440-wavelength)/60;
        b = 1;
    } else if (wavelength < 490) {
        g = (wavelength-440)/50;
        b = 1;
    } else if (wavelength < 510) {
        g = 1;
        b = (510-wavelength)/20;
    } else if (wavelength < 580) {
        r = (wavelength-510)/70;
        g = 1;
    } else if (wavelength < 645) {
        r = 1;
        g = (645-wavelength)/65;
    } else {
        r = 1;
    }

    return [r, g, b];
}

function nrDrawPattern(
    group, cx, cy, radius, rhoMax,
    wavelength, R, n, palette
) {
    const count = 1000;

    if (group.children.length !== count) {
        group.replaceChildren();

        for (let j = count; j >= 1; j--) {
            nrElement(group, 'circle', {
                cx, cy, r: radius*j/count
            });
        }
    }

    for (let k = 0; k < count; k++) {
        const u = (count-k)/count;

        const I = nrIntensity(
            rhoMax*u, wavelength, R, n
        );

        const color = palette(I)
            .map(v => Math.round(v))
            .join(',');

        group.children[k].setAttribute(
            'fill', 'rgb(' + color + ')'
        );
    }
}

function drawNewtonStructure() {
    const group = document.getElementById(
        'nr35-pattern'
    );

    if (!group) return;

    const wavelength = 589.3e-9;
    const R = 1;
    const rhoMax = newtonDarkRadius(
        7.3, wavelength, R
    );

    nrDrawPattern(
        group, 320, 290, 268, rhoMax,
        wavelength, R, 1,
        I => [9+228*I, 20+185*I, 29+86*I]
    );

    const marks = document.getElementById(
        'nr35-marks'
    );

    const guides = document.getElementById(
        'nr35-thickness-guides'
    );

    marks.replaceChildren();
    guides.replaceChildren();

    for (let m = 0; m <= 7; m++) {
        const rho = newtonDarkRadius(
            m, wavelength, R
        );

        const u = rho/rhoMax;
        const x = 320+268*u;

        nrElement(marks, 'circle', {
            cx:x, cy:290, r:3.5,
            fill:'#ffffff'
        });

        const labelY = m%2 ? 350 : 322;

        nrElement(marks, 'line', {
            x1:x, y1:296,
            x2:x, y2:labelY-20,
            stroke:'#ffffff',
            'stroke-width':1
        });

        nrElement(marks, 'text', {
            x, y:labelY,
            'text-anchor':'middle',
            'font-size':19,
            fill:'#ffffff'
        }, m);

        if (m === 0) continue;

        const gx = 65+620*u;
        const gy = 205-175*u*u;

        nrElement(guides, 'path', {
            d:'M65 '+gy+' H'+gx+' V205',
            stroke:'#9a651d',
            'stroke-width':1.2,
            'stroke-dasharray':'5 5',
            fill:'none',
            opacity:.65
        });

        nrElement(guides, 'circle', {
            cx:gx, cy:gy, r:3.5,
            fill:'#9a651d'
        });
    }

    document.getElementById(
        'nr35-thickness-curve'
    ).setAttribute(
        'd', curvePath(u => u*u, 65, 205, 620, 175)
    );
}

function initNewtonInstrument() {
    const group = document.getElementById(
        'nr36-pattern'
    );

    if (!group) return;

    const wavelength = document.getElementById(
        'nr36-lambda'
    );

    const radius = document.getElementById(
        'nr36-R'
    );

    const index = document.getElementById(
        'nr36-n'
    );

    const scale = document.getElementById(
        'nr36-scale'
    );

    scale.replaceChildren();

    for (let j = 0; j < 72; j++) {
        const angle = j*Math.PI/36;
        const a = 187;
        const b = j%6 === 0 ? 198 : 192;

        nrElement(scale, 'line', {
            x1:270+a*Math.cos(angle),
            y1:210+a*Math.sin(angle),
            x2:270+b*Math.cos(angle),
            y2:210+b*Math.sin(angle),
            stroke:'#829ba4',
            'stroke-width':j%6 === 0 ? 1.8 : 1
        });
    }

    function update() {
        const lambdaNm = Number(wavelength.value);
        const lambda = lambdaNm*1e-9;
        const R = Number(radius.value);
        const n = Number(index.value);

        const rgb = nrSpectrum(lambdaNm);

        nrDrawPattern(
            group, 270, 210, 180, .003,
            lambda, R, n,
            I => [
                4+246*rgb[0]*I,
                8+237*rgb[1]*I,
                12+233*rgb[2]*I
            ]
        );

        const profile = curvePath(
            u => nrIntensity(.003*u, lambda, R, n),
            55, 120, 745, 85, 1000
        );

        document.getElementById(
            'nr36-profile'
        ).setAttribute('d', profile);

        document.getElementById(
            'nr36-lambda-out'
        ).textContent = lambdaNm.toFixed(1)+' nm';

        document.getElementById(
            'nr36-R-out'
        ).textContent = R.toFixed(2)+' m';

        document.getElementById(
            'nr36-n-out'
        ).textContent = n.toFixed(2);

        document.getElementById(
            'nr36-radius'
        ).textContent = (
            1000*newtonDarkRadius(1, lambda, R, n)
        ).toFixed(3)+' mm';
    }

    let request = 0;

    function scheduleUpdate() {
        cancelAnimationFrame(request);
        request = requestAnimationFrame(update);
    }

    for (const control of [wavelength, radius, index]) {
        control.addEventListener(
            'input', scheduleUpdate
        );
    }

    document.getElementById(
        'nr36-reset'
    ).addEventListener('click', () => {
        wavelength.value = '589.3';
        radius.value = '1';
        index.value = '1';
        scheduleUpdate();
    });

    update();
}
