# Project VickyJazz

Official high-contrast monochrome + crimson artist archive and interactive 3D studio experience for **VickyJazz**, featuring **Nocturne** — an interactive 3D Black American Shorthair companion whose golden-amber eyes shift and pulse crimson in real time with the music.

## Tech Stack
- **Next.js 16 (App Router) + TypeScript**
- **Tailwind CSS v4** (custom Obsidian / Alabaster / Crimson design tokens + 35mm analog grain)
- **Three.js + React Three Fiber (`@react-three/fiber` & `@react-three/drei`)** with custom GLSL feline iris & pupil shader
- **GSAP (ScrollTrigger) + Framer Motion + Lenis** smooth inertial scrolling
- **Web Audio API (`AnalyserNode`)** driving both the live crimson frequency spectrum visualizer and the 3D cat's audio-reactive eyes & movement

## Quick Start (Windows, macOS & Linux)

Requires **Node.js 20.9+** (`node -v`):

```bash
cd vickyjazz
npm install
npm run dev
```

Then open **http://localhost:3000** in your browser.

## Push to GitHub from Your Laptop

1. Create a new **empty** repository named `vickyjazz` on GitHub (do **not** add a README or `.gitignore`).
2. Inside the `vickyjazz` folder (where `package.json` is), run:

```bash
git init -b main
git add -A
git commit -m "feat: Project VickyJazz"
git remote add origin https://github.com/Microinfluence/vickyjazz.git
git push -u origin main
```

## Swapping in Real Content & Assets
Everything is centralized so you can update VickyJazz's catalog without hunting through components:

1. **Albums, Tracks, Tour Dates, Bio & Links:** Edit [`src/data/vickyjazz.ts`](src/data/vickyjazz.ts).
2. **Album Covers & Press Photography:** Drop images into `public/images/` and point `coverImage` / `GALLERY_ITEMS` to `/images/<filename>`.
3. **Real Audio Masters / Previews:** Drop `.mp3` or `.wav` files into `public/audio/` and update each track's `audioSrc` in `src/data/vickyjazz.ts`.
4. **Optional Custom Rigged 3D Cat (`.glb`):** The current 3D American Shorthair rig lives in [`src/components/three/BlackCatRig.tsx`](src/components/three/BlackCatRig.tsx) and can be swapped with any rigged Blender `.glb` placed in `public/models/`.
