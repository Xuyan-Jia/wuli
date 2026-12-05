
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
}
