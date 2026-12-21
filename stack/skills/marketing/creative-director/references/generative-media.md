# Generative media

Use when image or video generation is part of the method; it is a shared capability, not a medium of its own.

## Appearance is not motion control

Conditioning that supplies **appearance** differs from conditioning that controls **motion**. Initial/last image, proxy video (pose, depth, flow, scribble, layout), reference images, pre-processed pose or face video, camera parameters and 3D point tracks are different inputs with different contracts. Choose from the **actual interface or checkpoint** and the installed version's docs and model card, not from a model name, paper abstract or catalog entry; do not assume a "last image" works the same across pipelines. Keep one owner per output property.

Conditioning constrains appearance and coarse movement; it does not copy exact geometry or guarantee cross-clip identity or camera continuity.

## Generated footage as reference for authored graphics

An RGB video supplies no rig, vectors, depth or trajectories. Choose the transfer explicitly: visual reference for manual authoring, tracked poses/contours, masks and occlusion layers, depth/camera estimates, or raster stylization; say what must be estimated or authored and how source time maps to the final timeline. Clarify whether the brief accepts stylized source pixels, a hybrid or independent graphics; do not substitute silently. Crafted-object figures: [explanatory figures](explanatory-figures.md).

Before a batch, test the bridge on a representative short clip (camera changes, occlusions, identity, sync). If it fails, revise the method or simplify the shot instead of generating more bases; until inspected, feasibility is unverified.

## Asset roles and joins

- Prepare assets for their consumer (still, opaque loop in a window, full-frame plate, foreground cutout). Request alpha, depth or tracking only when it serves the composition.
- Cutouts: inspect edges, spill, transparency and placement on the target background across a temporal sample; one clean matte does not prove stable alpha or anchoring.
- Chained clips: compare the last frame of one with the first of the next (pose, position, light, camera) and inspect the join.
- Associate each selected asset with its job/take/candidate identity and source, not its prompt text. Keep requested, submitted, received and validated distinct; an acknowledgement or identical prompt does not prove the media arrived or is ready.

## Reproducibility and evidence

- A shared seed does not guarantee identical output across platforms, versions or runs. Record seed, checkpoint, inputs, outputs and environment only when reproducibility is needed; verify the installed version.
- Report metrics with their denominator: a benchmark over a subset of frames is not whole-output success. VRAM examples are not hardware floors, and CPU offload is not CPU-only.

## Rights and QA

- Clear rights **before** composing, downloading, generating or rendering. A public image is not licensed by being public; model-advertising permissions are not a license; check the actual weight/model license for the intended use. Generated music, fonts and voices need clearing.
- For UI, labels, exact text, measurements or product geometry, prefer controlled authoring, or generation only under explicit authorization, and validate at real size and context: generation does not guarantee legibility or factual fidelity.
