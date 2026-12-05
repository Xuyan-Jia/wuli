/**
 * WULI Physics — Optics
 *
 * Angles: radians.
 * Refractive indices: positive real numbers.
 * All lengths in each calculation must use the same unit.
 *
 * Models assume lossless, isotropic, nonmagnetic media.
 */

import {
    interferenceIntensity,
    phaseDifference
} from './waves.js';

/**
 * Snell's law.
 * Returns null when there is no propagating refracted ray.
 */
export function refractionAngle(i, n1, n2) {
    const s = n1*Math.sin(i)/n2;

    if (Math.abs(s) > 1 + 1e-12) {
        return null;
    }

    return Math.asin(Math.max(-1, Math.min(1, s)));
}

/**
 * Normal-incidence Fresnel coefficients.
 * r, t: electric-field amplitude coefficients.
 * R, T: power coefficients.
 */
export function fresnelNormal(n1, n2) {
    const r = (n1-n2)/(n1+n2);
    const t = 2*n1/(n1+n2);

    return {
        r,
        t,
        R: r*r,
        T: n2/n1*t*t
    };
}

/**
 * Reflection phase at normal incidence.
 * null means no reflected field.
 */
export function reflectionPhase(n1, n2) {
    if (n1 === n2) return null;

    return n1 < n2 ? Math.PI : 0;
}

/**
 * Propagation optical path difference of a parallel film.
 * Reflection phase is not included.
 */
export function thinFilmOpticalPath(d, n1, n2, i = 0) {
    const r = refractionAngle(i, n1, n2);

    if (r === null) return null;

    return 2*n2*d*Math.cos(r);
}

/**
 * Equal-amplitude, two-beam normalized intensity.
 * Returns I/Imax, not physical reflectance.
 *
 * reflectionPhaseDifference must be supplied explicitly.
 */
export function thinFilmIntensity(
    d, n1, n2, i, wavelength, reflectionPhaseDifference
) {
    const opl = thinFilmOpticalPath(d, n1, n2, i);

    if (opl === null || reflectionPhaseDifference === null) {
        return null;
    }

    const phase =
        phaseDifference(opl, wavelength)
        + reflectionPhaseDifference;

    return interferenceIntensity(1, 1, phase)/4;
}

/**
 * Wedge fringe spacing at near-normal incidence.
 */
export function wedgeFringeSpacing(wavelength, n, theta) {
    return wavelength/(2*n*Math.tan(theta));
}

/**
 * Exact spherical-surface sagitta.
 * Numerically stable even when rho << R.
 */
export function newtonFilmThickness(rho, R) {
    if (R <= 0 || Math.abs(rho) > R) {
        return null;
    }

    return rho*rho/
        (R + Math.sqrt(R*R-rho*rho));
}

/**
 * Newton's dark-ring radius.
 * Near-normal incidence, paraxial approximation,
 * one relative reflection phase reversal,
 * zero central gap.
 */
export function newtonDarkRadius(m, wavelength, R, n = 1) {
    return Math.sqrt(m*wavelength*R/n);
}
