"use client";

import { ChiefExecutiveApp } from "@/components/webos/apps/ChiefExecutiveApp";
import { CircularSupplyApp } from "@/components/webos/apps/CircularSupplyApp";
import { ComputeInfraApp } from "@/components/webos/apps/ComputeInfraApp";
import { GridCapacityApp } from "@/components/webos/apps/GridCapacityApp";
import { LandAcquisitionApp } from "@/components/webos/apps/LandAcquisitionApp";
import { PortfolioLibraryApp } from "@/components/webos/apps/PortfolioLibraryApp";
import type { WindowId } from "@/components/webos/types";

export function ModuleContent({ id }: { id: WindowId }) {
  switch (id) {
    case "land":
      return <LandAcquisitionApp />;
    case "grid":
      return <GridCapacityApp />;
    case "circular":
      return <CircularSupplyApp />;
    case "compute":
      return <ComputeInfraApp />;
    case "chief":
      return <ChiefExecutiveApp />;
    case "library":
      return <PortfolioLibraryApp />;
    default:
      return null;
  }
}
