/**
 * WULI Physics — Waves
 *
 * Angles and phases: radians.
 * Lengths and times: consistent units.
 */

/**
 * Harmonic traveling wave:
 * A cos(kx - omega*t + phase)
 */
export function waveField(x, t, {
    amplitude = 1,
    k,
    omega,
    phase = 0
}) {
    return amplitude * Math.cos(k*x - omega*t + phase);
}

/**
 * Two fully coherent waves with matching polarization.
 */
export function interferenceIntensity(I1, I2, phase) {
    return Math.max(
        0,
        I1 + I2 + 2*Math.sqrt(I1*I2)*Math.cos(phase)
    );
}

/**
 * Resultant amplitude of two harmonic waves.
 */
export function resultantAmplitude(A1, A2, phase) {
    return Math.sqrt(
        interferenceIntensity(A1*A1, A2*A2, phase)
    );
}

/**
 * Phase difference from optical path difference.
 */
export function phaseDifference(opticalPath, wavelength) {
    return 2*Math.PI*opticalPath/wavelength;
}
