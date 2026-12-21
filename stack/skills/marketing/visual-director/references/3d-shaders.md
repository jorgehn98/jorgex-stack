# 3D and shaders

Use when a required idea depends on spatial, material or procedural graphics. 3D is a method and asset source, not a default route.

## Method before renderer

Build fidelity only where the idea needs it: **previz / blocking / camera** in a lightweight scene, then a **proxy or reference image**, then **compatible generation control** where the interface accepts it. Promise appearance and control, not exact geometry or identity. A complex offline renderer only when its role justifies project and runtime cost. Generation inputs and seed caveats: [generative media](generative-media.md).

## Choose the layer

- **Three.js** (R3F + Drei inside React): web 3D, product/model rendering, procedural geometry, particles, postprocessing, custom materials.
- **PixiJS**: fundamentally 2D (sprites, particles, filters, compositing).
- **Blender**: 3D authored or rendered rather than displayed (modeling, UV/material, Geometry Nodes, simulation, offline quality, Python batch); outputs GLB/glTF, sequences, textures or video.
- **Unreal Engine**: only for a production-scale cinematic where the environment can realistically be operated.

## Shaders

- Evaluate `WebGPURenderer`/TSL compatibility before migrating an existing shader or material stack; prefer engine abstractions unless direct GPU control is needed.
- **GLSL** for WebGL custom shaders; **TSL** for Three.js nodes and `WebGPURenderer`; **WGSL** only for direct WebGPU or frameworks requiring it. Do not drop to raw shaders when engine materials express the effect.
- If a CSS mask, gradient or filter achieves the effect at the required quality, use it instead.

## Assets and performance

For web delivery prefer glTF/GLB: reduced polygons, packed/resized and compressed textures, compressed geometry where supported, intentional animation clips, static separated from animated. Measure GPU memory, load time and frame rate on representative target hardware.

## Design decisions and fallback

- Camera/lens, framing, light direction, roughness, color management and motion matter as much as model complexity. Bloom, chromatic aberration, grain, depth of field, vignette, glitch and motion blur are strong style signals: use only when they serve the concept without hurting legibility or product fidelity.
- Do not add 3D because an engine is available; a default orbit-spin or floating hero object is not a concept.
- Decorative or nonessential 3D gets a static or 2D fallback and essential content stays in accessible DOM/text; interactive 3D gets real controls and a fallback.
