"use client";

import { usePortfolio } from "@/context/PortfolioContext";
import { createTunnelCurve } from "@/lib/scene/tunnelCurve";
import { useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

/** Drives camera along tunnel from scroll progress (0→1) */
export function ScrollRig() {
  const { camera } = useThree();
  const { scrollProgressRef } = usePortfolio();
  const curve = useMemo(() => createTunnelCurve(), []);
  const pos = useRef(new THREE.Vector3());
  const look = useRef(new THREE.Vector3());
  const up = useRef(new THREE.Vector3(0, 1, 0));

  useFrame(() => {
    const t = THREE.MathUtils.clamp(scrollProgressRef.current, 0, 1);
    curve.getPointAt(t, pos.current);
    camera.position.copy(pos.current);
    const t2 = Math.min(1, t + 0.06);
    curve.getPointAt(t2, look.current);
    camera.up.copy(up.current);
    camera.lookAt(look.current);
  });

  return null;
}
