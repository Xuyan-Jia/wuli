/**
 * WULI Visualization — Function curves
 *
 * Independent of physical models, DOM and slide themes.
 */

/**
 * Sample a scalar function over a closed interval.
 */
export function sampleFunction(
    fn, min = 0, max = 1, samples = 400
) {
    if (!Number.isInteger(samples) || samples < 1) {
        throw new RangeError('samples must be a positive integer');
    }

    return Array.from({length: samples + 1}, (_, j) => {
        const x = min + (max-min)*j/samples;

        return [x, fn(x)];
    });
}

/**
 * Generate an SVG path from a normalized-domain function.
 *
 * fn: function of u, where 0 <= u <= 1
 * x, y: SVG origin
 * width: horizontal extent
 * scale: vertical amplitude scale
 *
 * Non-finite values interrupt the path.
 */
export function curvePath(
    fn, x, y, width, scale, samples = 400
) {
    let penDown = false;

    return sampleFunction(fn, 0, 1, samples)
        .map(([u, v]) => {
            const X = x + width*u;
            const Y = y - scale*v;

            if (!Number.isFinite(X) || !Number.isFinite(Y)) {
                penDown = false;
                return '';
            }

            const command = penDown ? 'L' : 'M';
            penDown = true;

            return `${command}${X.toFixed(2)} ${Y.toFixed(2)}`;
        })
        .filter(Boolean)
        .join(' ');
}
