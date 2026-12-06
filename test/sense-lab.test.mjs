import test from 'node:test';
import assert from 'node:assert/strict';
import {
  evaluateChladniField,
  kuramotoOrderParameter,
  stepKuramotoNetwork,
  solveSnellRefraction,
  solveThinLens,
} from '../src/index.mjs';

test('evaluateChladniField vanishes along symmetric diagonal nodal lines when a + b = 0', () => {
  const nodeVal = evaluateChladniField(0.37, 0.37, { n: 2, m: 5, a: 1, b: -1 });
  assert.ok(Math.abs(nodeVal) < 1e-12);
});

test('stepKuramotoNetwork drives R toward synchronization under supercritical coupling', () => {
  let phases = new Float64Array([0.1, 1.2, 2.5, 3.8, 5.1, 5.9]);
  const omegas = new Float64Array([1.0, 1.02, 0.98, 1.01, 0.99, 1.0]);
  const r0 = kuramotoOrderParameter(phases).r;
  for (let step = 0; step < 300; step++) {
    phases = stepKuramotoNetwork(phases, omegas, 2.5, 0.04);
  }
  const rFinal = kuramotoOrderParameter(phases).r;
  assert.ok(rFinal > r0 && rFinal > 0.9, `Expected R > 0.9, got ${rFinal}`);
});

test('solveSnellRefraction and solveThinLens match classical geometric optics', () => {
  const airToWater = solveSnellRefraction(Math.PI / 6, 1.0, 1.333);
  assert.equal(airToWater.totalInternalReflection, false);
  assert.ok(Math.abs(1.0 * Math.sin(Math.PI / 6) - 1.333 * Math.sin(airToWater.theta2Rad)) < 1e-9);

  const tir = solveSnellRefraction((60 * Math.PI) / 180, 1.5, 1.0);
  assert.equal(tir.totalInternalReflection, true);

  const lens = solveThinLens(50, 100);
  assert.ok(Math.abs(lens.imageDistance - 100) < 1e-9);
  assert.ok(Math.abs(lens.magnification + 1) < 1e-9);
});
