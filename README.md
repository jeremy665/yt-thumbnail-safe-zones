# yt-thumbnail-safe-zones

Zero-dependency TypeScript/ESM geometry checker for YouTube thumbnails: validates 1280×720 (16:9) specs and 2 MB limits, computes desktop/sidebar/mobile timestamp overlay boxes, and catches text or logo collisions before upload.

Built alongside the free local-browser preview tool at [youtubethumbnailtester.com](https://youtubethumbnailtester.com).

## Install

```bash
npm install yt-thumbnail-safe-zones
```

## Usage

```js
import { auditThumbnailLayout } from 'yt-thumbnail-safe-zones';

const report = auditThumbnailLayout({
  width: 1280,
  height: 720,
  bytes: 420000,
  textBoxes: [{ label: 'Bottom-right text', x: 1050, y: 610, width: 180, height: 80 }],
});

console.log(report.ok, report.collisions);
```

## License

MIT
