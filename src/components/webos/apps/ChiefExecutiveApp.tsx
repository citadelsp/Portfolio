"use client";

import { ExecutiveDossierFull } from "@/components/webos/ExecutiveDossier";
import { useWebOS } from "@/components/webos/WebOSContext";

export function ChiefExecutiveApp() {
  const { openWindow } = useWebOS();
  return <ExecutiveDossierFull onOpenWindow={openWindow} />;
}
