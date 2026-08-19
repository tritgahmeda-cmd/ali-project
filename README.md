# Aurora DL

Aurora DL is a modern Electron, React, TypeScript, yt-dlp, and FFmpeg desktop download manager for public media links the user is allowed to download. It is designed first for Windows 10/11 while keeping Linux and macOS packaging paths clean.

## Architecture

- `src/main`: Electron lifecycle, secure IPC, windows, tray, updater, and native services.
- `src/preload`: a narrow `contextBridge` API; `nodeIntegration` stays disabled.
- `src/renderer`: React UI, layouts, pages, stores, i18n, and styles.
- `src/core`: pure app logic for formats, progress parsing, queues, settings, validation, logging, errors, and history models.
- `resources/binaries`: packaged `yt-dlp`, `ffmpeg`, and `ffprobe` executables when available.
- `resources/locales`: Arabic, English, French, and Spanish translations with RTL support for Arabic.
- `tests`: Vitest coverage for critical parsing, validation, and queue behavior.

## Requirements

- Node.js 20+
- npm
- For development downloads: `yt-dlp`, `ffmpeg`, and `ffprobe` on PATH or copied into `resources/binaries`.

## Development

```bash
npm install
npm run dev
```

Run Electron against the Vite dev server by setting `VITE_DEV_SERVER_URL=http://localhost:5173` and starting Electron after `npm run build:main`.

## Build

```bash
npm run build
npx electron-builder --win nsis
```

The Windows NSIS installer includes metadata, shortcuts, uninstaller support, and `extraResources` for bundled binaries.

## yt-dlp integration

`YtDlpService` calls yt-dlp with `spawn()` and argument arrays, never shell string concatenation. It supports metadata analysis, playlist extraction, version checks, download progress, cancellation, audio extraction, subtitle embedding flags, and ranged downloads using `--download-sections`.

## FFmpeg integration

`FFmpegService` encapsulates merge, remux, audio conversion, and ffprobe version operations. Higher-level jobs can extend this service for metadata and thumbnail embedding without exposing FFmpeg commands to the renderer.

## Release process

1. Update version and release notes.
2. Ensure bundled binaries are present under `resources/binaries`.
3. Run `npm run test`, `npm run typecheck`, and `npm run build`.
4. Build Windows installer with `electron-builder`.
5. Publish update artifacts for `electron-updater`.

## Privacy and responsible use

Aurora DL has no analytics or tracking. History is local-only. The application is intended for content the user owns or has permission to download; it does not bypass DRM, paywalls, or unauthorized access controls.
