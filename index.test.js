import test from 'node:test';
import assert from 'node:assert/strict';
import { auditThumbnailLayout } from './index.js';

test('detects bottom-right timestamp collision on 1280x720 thumbnail', () => {
  const bad = auditThumbnailLayout({
    width: 1280,
    height: 720,
    textBoxes: [{ label: 'CTA badge', x: 1050, y: 610, width: 180, height: 80 }],
  });
  assert.equal(bad.ok, false);
  assert.ok(bad.collisions.some((c) => c.zone === 'desktopHomeTimestamp'));

  const good = auditThumbnailLayout({
    width: 1280,
    height: 720,
    bytes: 450000,
    textBoxes: [{ label: 'Headline', x: 80, y: 80, width: 600, height: 180 }],
  });
  assert.equal(good.ok, true);
});
