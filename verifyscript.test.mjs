import {
  clamp,
  EPSILON,
  equalsTolerance,
  equalsAutoTolerance,
  degreesToRadians as degToRad,
  radiansToDegrees as radToDeg,
} from './packages/core/src/mathUtilities.ts';
import { parseSafeFloat, parseSafeFloats, toSafeString } from './packages/core/src/parseFloats.ts';
import assert from 'node:assert/strict';
import test from 'node:test';
import { findCounterexample } from '@verifyscript/core';

function check(generate, property) {
  assert.equal(findCounterexample(generate, property, { numRuns: 5000 }), undefined);
}

await test('clamping projects onto the requested interval', () => {
  check(
    (int) => ({ x: int(-200, 200) / 10, lo: int(-10, 0), hi: int(0, 10) }),
    ({ x, lo, hi }) => {
      const y = clamp(x, lo, hi);
      return lo <= y && y <= hi && (x >= lo || y === lo) && (x <= hi || y === hi) && (x < lo || x > hi || y === x);
    },
  );
});

await test('strict and scale-dependent tolerances agree with their boundaries', () => {
  check(
    (int) => ({ a: int(-100, 100) / 10, steps: int(-12, 12), tolerance: int(0, 10) * EPSILON }),
    ({ a, steps, tolerance }) => {
      const b = a + steps * EPSILON;
      const radius = EPSILON * Math.max(1, Math.abs(a), Math.abs(b));
      return (
        equalsTolerance(a, b, tolerance) === (-tolerance < a - b && a - b < tolerance) &&
        equalsAutoTolerance(a, b) === (-radius <= a - b && a - b <= radius)
      );
    },
  );
});

await test('angles round-trip within floating-point precision', () => {
  check(
    (int) => int(-3600, 3600) / 10,
    (x) => Math.abs(radToDeg(degToRad(x)) - x) < 1e-12,
  );
  assert.equal(degToRad(180), Math.PI);
  assert.equal(radToDeg(Math.PI), 180);
});

await test('decimal lists round-trip without exponent notation', () => {
  check(
    (int) => Array.from({ length: int(0, 8) }, () => int(-1000, 1000) / 10),
    (values) => {
      const parsed = parseSafeFloats(toSafeString(values));
      return (
        parsed.length === values.length && values.every((x, i) => parsed[i] === x && parseSafeFloat(String(x)) === x)
      );
    },
  );
});

await test('serialized lists preserve brackets and field count', () => {
  check(
    (int) => Array.from({ length: int(0, 10) }, () => [NaN, Infinity, -Infinity, int(-100, 100)][int(0, 3)]),
    (values) => {
      const text = toSafeString(values);
      if (values.length === 0) return text === '[]';
      return (
        text.startsWith('[') &&
        text.endsWith(']') &&
        text.slice(1, -1).split(',').length === values.length &&
        text.length > 2
      );
    },
  );
});
