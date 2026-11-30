export const YT_STANDARD = { width: 1280, height: 720, aspectRatio: 16 / 9, maxBytes: 2 * 1024 * 1024 };

/**
 * Compute YouTube's bottom-right timestamp badge occlusion rectangle in image pixel coordinates
 * for desktop Home grid, Watch sidebar (most aggressive), and Mobile feed views.
 */
export function getOverlayOcclusionZones(width = 1280, height = 720) {
  if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) {
    throw new RangeError('width and height must be positive numbers');
  }
  const rect = (rx, ry, rw, rh) => ({
    x: Math.round(width * rx),
    y: Math.round(height * ry),
    width: Math.round(width * rw),
    height: Math.round(height * rh),
  });
  return {
    desktopHomeTimestamp: rect(0.81, 0.84, 0.17, 0.13),
    watchSidebarTimestamp: rect(0.75, 0.78, 0.23, 0.19),
    mobileFeedTimestamp: rect(0.80, 0.82, 0.18, 0.15),
    progressBarBottom: rect(0, 0.96, 1, 0.04),
    safeTitleBox: rect(0.05, 0.06, 0.90, 0.72),
  };
}

export function rectsIntersect(a, b) {
  return a.x < b.x + b.width && a.x + a.width > b.x && a.y < b.y + b.height && a.y + a.height > b.y;
}

/**
 * Audit thumbnail dimensions, file size, and optional text/logo bounding boxes against YouTube UI overlays.
 */
export function auditThumbnailLayout({ width, height, bytes = null, textBoxes = [] }) {
  const ratio = width / height;
  const aspectDelta = Math.abs(ratio - YT_STANDARD.aspectRatio);
  const warnings = [];
  if (width < 1280 || height < 720) warnings.push(`Resolution ${width}x${height} is below YouTube's recommended 1280x720`);
  if (aspectDelta > 0.02) warnings.push(`Aspect ratio ${ratio.toFixed(3)} deviates from 16:9 (1.778) and will be cropped/letterboxed`);
  if (bytes !== null && bytes > YT_STANDARD.maxBytes) warnings.push(`File size ${bytes} bytes exceeds YouTube's 2 MB thumbnail limit`);

  const zones = getOverlayOcclusionZones(width, height);
  const collisions = [];
  for (const box of textBoxes) {
    for (const [zoneName, zRect] of Object.entries(zones)) {
      if (zoneName === 'safeTitleBox') continue;
      if (rectsIntersect(box, zRect)) {
        collisions.push({ boxLabel: box.label || 'element', zone: zoneName });
      }
    }
  }
  return {
    ok: warnings.length === 0 && collisions.length === 0,
    width,
    height,
    aspectRatio: Number(ratio.toFixed(4)),
    warnings,
    collisions,
    zones,
  };
}
