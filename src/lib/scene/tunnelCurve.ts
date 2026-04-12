import * as THREE from "three";

export const TUNNEL_SEGMENTS = 32;

/** Closed-ish path through neon fog — camera flies along parameter 0→1 */
export function createTunnelCurve(): THREE.CatmullRomCurve3 {
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= TUNNEL_SEGMENTS; i++) {
    const u = i / TUNNEL_SEGMENTS;
    const z = 14 - u * 28;
    const angle = u * Math.PI * 3.2;
    pts.push(
      new THREE.Vector3(
        Math.sin(angle) * 4.2,
        Math.cos(angle * 0.65) * 2.4,
        z,
      ),
    );
  }
  return new THREE.CatmullRomCurve3(pts);
}
