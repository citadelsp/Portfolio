"use client";

import { ProjectOrbitals } from "@/components/canvas/ProjectOrbitals";
import { ScrollRig } from "@/components/canvas/ScrollRig";

/** No dense particle field — it competed with copy. Fog + lights + project nodes only. */
export function Experience() {
  return (
    <>
      <color attach="background" args={["#0a0c14"]} />
      <fogExp2 attach="fog" args={["#0a0c14", 0.012]} />
      <ambientLight intensity={0.38} />
      <hemisphereLight args={["#7dd3fc", "#1a1028", 0.45]} />
      <pointLight position={[8, 5, 6]} intensity={2.8} color="#67e8f9" />
      <pointLight position={[-6, -3, -6]} intensity={1.8} color="#d946ef" />
      <pointLight position={[0, 0, 0]} intensity={0.6} color="#f0f9ff" />
      <directionalLight position={[0, 10, 4]} intensity={0.45} color="#a5f3fc" />
      <ScrollRig />
      <ProjectOrbitals />
    </>
  );
}
