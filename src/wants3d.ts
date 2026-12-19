/**
 * Whether this visitor should get the 3D table: a roomy screen, a browser with WebGL 2, and no reduced-motion setting.
 * It does not open a test context, which costs a quarter of a second. If the real one fails, the pictures show instead.
 */
export function wants3D() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || !matchMedia("(min-width: 760px)").matches) return false;
  return typeof WebGL2RenderingContext !== "undefined";
}
