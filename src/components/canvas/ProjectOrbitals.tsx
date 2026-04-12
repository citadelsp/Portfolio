"use client";

import type { PortfolioProject } from "@/context/PortfolioContext";
import { usePortfolio } from "@/context/PortfolioContext";
import { displayProjects } from "@/lib/fallbackProjects";
import { createTunnelCurve } from "@/lib/scene/tunnelCurve";
import { meshBounds, RoundedBox } from "@react-three/drei";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import gsap from "gsap";
import { useMemo, useRef } from "react";
import * as THREE from "three";

const PALETTE = ["#22d3ee", "#a78bfa", "#fb7185", "#4ade80", "#fbbf24", "#38bdf8"];

function ProjectOrb({
  project,
  index,
  total,
  curve,
}: {
  project: PortfolioProject;
  index: number;
  total: number;
  curve: THREE.CatmullRomCurve3;
}) {
  const { setSelectedId, setHoveredId } = usePortfolio();
  const inner = useRef<THREE.Group>(null);
  const matRef = useRef<THREE.MeshStandardMaterial>(null);
  const pull = useRef(new THREE.Vector3());

  const u = useMemo(() => {
    if (total <= 1) return 0.45;
    return 0.08 + (index / Math.max(1, total - 1)) * 0.82;
  }, [index, total]);

  const position = useMemo(() => {
    const p = new THREE.Vector3();
    const t = new THREE.Vector3();
    const up = new THREE.Vector3(0, 1, 0);
    const bin = new THREE.Vector3();
    curve.getPointAt(u, p);
    curve.getTangentAt(u, t);
    bin.crossVectors(t, up);
    if (bin.lengthSq() < 1e-6) bin.set(1, 0, 0);
    else bin.normalize();
    p.addScaledVector(bin, index % 2 === 0 ? 1.35 : -1.35);
    return p;
  }, [curve, u, index]);

  useFrame((_, delta) => {
    const i = inner.current;
    if (!i) return;
    i.position.lerp(pull.current, 1 - Math.pow(0.001, delta * 60));
  });

  const onPointerMove = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    if (!inner.current) return;
    const local = inner.current.worldToLocal(e.point.clone());
    pull.current.copy(local).multiplyScalar(0.12);
    setHoveredId(project.id);
    const mat = matRef.current;
    if (mat) {
      mat.emissiveIntensity = 0.85 + Math.sin(performance.now() * 0.004) * 0.12;
    }
  };

  const onPointerOut = () => {
    pull.current.set(0, 0, 0);
    setHoveredId(null);
    if (matRef.current) matRef.current.emissiveIntensity = 0.35;
  };

  const onClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    const mesh = inner.current;
    const mat = matRef.current;
    if (!mesh || !mat) return;
    gsap
      .timeline()
      .to(
        mesh.rotation,
        {
          y: mesh.rotation.y + Math.PI * 2,
          duration: 0.85,
          ease: "power3.inOut",
        },
        0,
      )
      .to(
        mesh.scale,
        { x: 1.45, y: 1.45, z: 1.45, duration: 0.22, ease: "power2.out" },
        0,
      )
      .to(mesh.scale, {
        x: 1,
        y: 1,
        z: 1,
        duration: 0.55,
        ease: "elastic.out(1, 0.45)",
      })
      .to(
        mat,
        { emissiveIntensity: 2.4, duration: 0.18, yoyo: true, repeat: 1 },
        0,
      );
    setSelectedId(project.id);
  };

  const color = PALETTE[index % PALETTE.length];

  return (
    <group position={position}>
      <group
        ref={inner}
        onPointerMove={onPointerMove}
        onPointerOut={onPointerOut}
        onClick={onClick}
      >
        <RoundedBox
          args={[1.15, 1.15, 1.15]}
          radius={0.16}
          smoothness={4}
          raycast={meshBounds}
        >
          <meshStandardMaterial
            ref={matRef}
            color="#0f172a"
            metalness={0.65}
            roughness={0.25}
            emissive={color}
            emissiveIntensity={0.35}
          />
        </RoundedBox>
      </group>
    </group>
  );
}

export function ProjectOrbitals() {
  const { projects } = usePortfolio();
  const curve = useMemo(() => createTunnelCurve(), []);
  const list = useMemo(() => displayProjects(projects), [projects]);

  return (
    <group>
      {list.map((p, i) => (
        <ProjectOrb
          key={p.id}
          project={p}
          index={i}
          total={list.length}
          curve={curve}
        />
      ))}
    </group>
  );
}
