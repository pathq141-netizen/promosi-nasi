# NASGORÉ — Beyond Ordinary Fried Rice

Premium dark food landing page built with Vite, React, TypeScript, Three.js and React Three Fiber.

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite.

## Build
```bash
npm run typecheck
npm run build
npm run preview
```

## Deploy to Vercel
1. Push this folder to a Git repository, or install the Vercel CLI.
2. Run `npm install`.
3. Run `npm run build`.
4. Run `vercel --prod` and follow the prompts. Vercel detects Vite; set the output directory to `dist` if asked.

## Structure
- `src/App.tsx` — page sections, product menu, cart count, customizer, synthesized bell.
- `src/Scene.tsx` — Three.js ambient background scene: 3D plate, rice-like pieces, ember particles and distorted glowing mesh.
- `src/styles.css` — responsive styling, 3D CSS interactions and reduced-motion support.
- `public/assets/` — supplied food photography.
- `vercel.json` — SPA rewrite and static asset caching.

## Assets and 3D approach
The ZIP contained three 1080×1080 PNG images. They are used as product photography rather than falsely represented as full 3D scans. The ambient background is real Three.js geometry (plate, torus rim, stylized rice/topping pieces, embers and a distorted blob). The hero/product photography has CSS floating/rotation/tilt effects. For a true rotatable food mesh, create a textured GLB from the cleanest source using an image-to-3D service or Blender, then load it with `useGLTF` from `@react-three/drei`.

## Environment
No environment variables are required. `.env.example` is included as a placeholder.

## QA status
- [x] Three.js background scene implemented (plate, particles, geometry and lights).
- [x] All provided images are square 1080×1080.
- [x] Product cards use square image containers.
- [x] Orange palette is consistently used.
- [x] Responsive layouts and mobile navigation implemented.
- [x] Reduced-motion CSS support implemented.
- [x] Audio bell synthesized on user interaction; mute toggle implemented.
- [x] Product add buttons update cart count and show feedback.
- [x] SEO description, Open Graph metadata and theme color included.
- [ ] `npm install` / `npm run build` not executed in this generation environment; run locally before production.
- [ ] Real-device 60 FPS, Lighthouse scores, disabled-WebGL fallback and browser console QA remain to be measured.
- [ ] External 3D topping models and true image-to-3D GLB are not included; background is procedural Three.js 3D.

## Notes
The first source photo is a real tabletop image; the other two have opaque backgrounds/checkerboard pixels embedded in the image. They are preserved as supplied. Replace them with cleaned transparent exports for the cleanest cutout presentation.


## Fitur pemesanan WhatsApp

- Pengunjung dapat memilih salah satu menu dari kartu produk.
- Pilihan menu, level pedas, topping, dan catatan tambahan otomatis disusun menjadi pesan WhatsApp.
- Tombol **Pesan Sekarang** membuka WhatsApp ke nomor `0895321551449` (format internasional `62895321551449`).
- Efek suara UI menggunakan Web Audio API; tombol suara di navbar dapat digunakan untuk mematikan atau mengaktifkannya.
- Slider level pedas memainkan efek geser bernada tinggi yang singkat.

Nomor WhatsApp dapat diubah di `src/App.tsx`, pada konstanta `whatsappUrl`.
