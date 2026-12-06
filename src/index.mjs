/**
 * Going Places STEAM 6-Season Sense Lab Solvers
 * Pure analytical & numerical physics helpers powering steam.voyagetracable.com.
 */

/**
 * 2D Chladni square plate eigenmode amplitude:
 * z(x, y) = a * sin(pi * n * x) * sin(pi * m * y) + b * sin(pi * m * x) * sin(pi * n * y)
 */
export function evaluateChladniField(x, y, { n = 3, m = 5, a = 1, b = -1 } = {}) {
  return (
    a * Math.sin(Math.PI * n * x) * Math.sin(Math.PI * m * y) +
    b * Math.sin(Math.PI * m * x) * Math.sin(Math.PI * n * y)
  );
}

/**
 * Compute Kuramoto complex order parameter R in [0, 1] and mean phase psi for oscillator phases.
 */
export function kuramotoOrderParameter(phases) {
  if (!phases || phases.length === 0) return { r: 0, psi: 0 };
  let sumCos = 0;
  let sumSin = 0;
  for (let i = 0; i < phases.length; i++) {
    sumCos += Math.cos(phases[i]);
    sumSin += Math.sin(phases[i]);
  }
  const cx = sumCos / phases.length;
  const sy = sumSin / phases.length;
  return { r: Math.hypot(cx, sy), psi: Math.atan2(sy, cx) };
}

/**
 * Step coupled Kuramoto firefly oscillator network using RK4 integration.
 */
export function stepKuramotoNetwork(phases, omegas, couplingK, dt = 0.02) {
  const n = phases.length;
  const deriv = (state) => {
    const out = new Float64Array(n);
    for (let i = 0; i < n; i++) {
      let sum = 0;
      for (let j = 0; j < n; j++) {
        sum += Math.sin(state[j] - state[i]);
      }
      out[i] = omegas[i] + (couplingK / n) * sum;
    }
    return out;
  };
  const k1 = deriv(phases);
  const s2 = phases.map((p, i) => p + 0.5 * dt * k1[i]);
  const k2 = deriv(s2);
  const s3 = phases.map((p, i) => p + 0.5 * dt * k2[i]);
  const k3 = deriv(s3);
  const s4 = phases.map((p, i) => p + dt * k3[i]);
  const k4 = deriv(s4);
  const next = new Float64Array(n);
  const twoPi = Math.PI * 2;
  for (let i = 0; i < n; i++) {
    const updated = phases[i] + (dt / 6) * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]);
    next[i] = ((updated % twoPi) + twoPi) % twoPi;
  }
  return next;
}

/**
 * Snell's Law refraction & total internal reflection detector.
 */
export function solveSnellRefraction(theta1Rad, n1 = 1.0, n2 = 1.333) {
  const sinTheta2 = (n1 / n2) * Math.sin(theta1Rad);
  if (Math.abs(sinTheta2) > 1) {
    return { totalInternalReflection: true, theta2Rad: null, criticalAngleRad: n1 > n2 ? Math.asin(n2 / n1) : null };
  }
  return {
    totalInternalReflection: false,
    theta2Rad: Math.asin(sinTheta2),
    criticalAngleRad: n1 > n2 ? Math.asin(n2 / n1) : null,
  };
}

/**
 * Thin lens equation: 1/f = 1/do + 1/di -> image distance di and magnification m.
 */
export function solveThinLens(focalLength, objectDistance) {
  if (Math.abs(objectDistance - focalLength) < 1e-9) {
    return { imageDistance: Infinity, magnification: Infinity };
  }
  const imageDistance = (focalLength * objectDistance) / (objectDistance - focalLength);
  return { imageDistance, magnification: -imageDistance / objectDistance };
}
