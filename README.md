# Runner Video Generator

A React + JavaScript foundation for generating animated runner-style YouTube videos through code. The first workflow focuses on long-form interactive fitness, family challenge, reaction workout, and no-equipment movement game videos.

## Run locally

```bash
npm install
npm run dev
```

Open `http://127.0.0.1:5173/`.

## Commands

```bash
npm run build
npm run assets:download
```

`assets:download` creates the asset folders and cache manifest. The starter manifest intentionally uses built-in procedural primitives until a source and license can be safely confirmed.

## Current workflow

- Home page with Long Video active and Shorts Video disabled.
- Long Video generator with mission setup, duration logic, difficulty split, enemy toggles, accent color, audio toggles, export quality, asset library, live preview, timeline summary, export panel, and generation status.
- Five video sections: intro, level intro, mission card, tutorial, and gameplay.
- Gameplay split: Easy, Rest, Normal, Rest, Hard.
- Real distance calculations based on duration and speed.
- Procedural obstacle and enemy data generation.
- Primitive 3D fallback runner, obstacles, enemies, props, and environments.
- Browser WebM export foundation using MediaRecorder.

## Copyright posture

The app does not include copyrighted models, music files, franchise names, official characters, logos, costumes, or scraped assets. Imported assets require visible source and license metadata.

## Limitations

- Export records the visible WebGL canvas in real time.
- Audio is generated procedurally for preview; full audio track muxing for export can be added later.
- MP4 conversion is not included yet. The code is prepared for future ffmpeg.wasm or backend rendering support.
- Local browser uploads are frontend-only; large files may need to be selected again after reload.

