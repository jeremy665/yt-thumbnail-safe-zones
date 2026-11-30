export interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
  label?: string;
}

export interface OcclusionZones {
  desktopHomeTimestamp: Rect;
  watchSidebarTimestamp: Rect;
  mobileFeedTimestamp: Rect;
  progressBarBottom: Rect;
  safeTitleBox: Rect;
}

export const YT_STANDARD: { width: number; height: number; aspectRatio: number; maxBytes: number };
export function getOverlayOcclusionZones(width?: number, height?: number): OcclusionZones;
export function rectsIntersect(a: Rect, b: Rect): boolean;
export function auditThumbnailLayout(input: { width: number; height: number; bytes?: number | null; textBoxes?: Rect[] }): {
  ok: boolean;
  width: number;
  height: number;
  aspectRatio: number;
  warnings: string[];
  collisions: Array<{ boxLabel: string; zone: string }>;
  zones: OcclusionZones;
};
