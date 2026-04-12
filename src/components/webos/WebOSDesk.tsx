"use client";

import { ControlDock } from "@/components/webos/ControlDock";
import { ExecutiveDossierHome } from "@/components/webos/ExecutiveDossier";
import { InfrastructureCanvas } from "@/components/webos/InfrastructureCanvas";
import { MODULES } from "@/components/webos/moduleConfig";
import { ModuleContent } from "@/components/webos/ModuleContent";
import { OSWindow } from "@/components/webos/OSWindow";
import { WebOSProvider, useWebOS } from "@/components/webos/WebOSContext";

function DeskInner() {
  const { openIds, minimizedIds, openWindow } = useWebOS();

  return (
    <div className="relative h-[100dvh] w-full overflow-hidden bg-[#06090e] text-white">
      <InfrastructureCanvas />
      <div className="absolute inset-0">
        {MODULES.map((m) =>
          openIds.has(m.id) ? (
            <OSWindow
              key={m.id}
              module={m}
              minimized={minimizedIds.has(m.id)}
            >
              <ModuleContent id={m.id} />
            </OSWindow>
          ) : null,
        )}
      </div>
      <div className="pointer-events-none absolute left-0 right-0 top-0 z-[2] flex justify-center px-4 pt-5 sm:pt-6">
        <ExecutiveDossierHome onOpenWindow={openWindow} />
      </div>
      <ControlDock />
    </div>
  );
}

export function WebOSDesk() {
  return (
    <WebOSProvider>
      <DeskInner />
    </WebOSProvider>
  );
}
