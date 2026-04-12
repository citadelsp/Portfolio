export type WindowId =
  | "land"
  | "grid"
  | "circular"
  | "compute"
  | "chief"
  | "library";

export type ModuleDef = {
  id: WindowId;
  /** Title shown in window chrome */
  title: string;
  /** Short label for dock */
  dockLabel: string;
  /** Accent for icon tile */
  accent: string;
  defaultSize: { width: number; height: number };
  defaultPosition: { x: number; y: number };
};
