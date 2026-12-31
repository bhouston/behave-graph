export const EPSILON = 0.000001; // chosen from gl-matrix

/**
 * @requires Number.isFinite(a) && Number.isFinite(b)
 * @ensures result === (-tolerance < a - b && a - b < tolerance)
 */
export function equalsTolerance(a: number, b: number, tolerance: number = EPSILON): boolean {
  return Math.abs(a - b) < tolerance;
}

// taken from gl-matrix
/**
 * @requires Number.isFinite(a) && Number.isFinite(b)
 * @ensures a !== b || result
 * @ensures Math.abs(a) > 1 || Math.abs(b) > 1 || result === (Math.abs(a - b) <= EPSILON)
 * @ensures a !== 0 || Math.abs(b) < 1 || !result
 */
export function equalsAutoTolerance(a: number, b: number): boolean {
  return Math.abs(a - b) <= EPSILON * Math.max(1, Math.abs(a), Math.abs(b));
}

/**
 * @requires Number.isFinite(a)
 * @ensures a !== 1 || result === Math.PI / 180
 * @ensures a !== 0 || result === 0
 * @ensures a !== 180 || result === Math.PI
 * @ensures a < 0 || result >= 0
 * @ensures a > 0 || result <= 0
 */
export function degreesToRadians(a: number) {
  return a * (Math.PI / 180);
}

/**
 * @requires Number.isFinite(a)
 * @ensures a !== 1 || result === 180 / Math.PI
 * @ensures a !== 0 || result === 0
 * @ensures a !== Math.PI || result === 180
 * @ensures a < 0 || result >= 0
 * @ensures a > 0 || result <= 0
 */
export function radiansToDegrees(a: number) {
  return a * (180 / Math.PI);
}

/**
 * @requires min <= max && !Number.isNaN(a)
 * @ensures min <= result && result <= max
 * @ensures a >= min || result === min
 * @ensures a <= max || result === max
 * @ensures a < min || a > max || result === a
 */
export function clamp(a: number, min: number, max: number): number {
  return a < min ? min : a > max ? max : a;
}
