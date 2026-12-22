# Imagery

## Where pictures come from

Do not plan around pictures you do not have. Order of preference for the source of a picture (an idea can still make a drawing or a page of type the lead):

1. **The project's own.** Ordinary photographs of the real thing beat beautiful photographs of something else.
2. **Generated**, when a tool and its cost are authorized. Brief it like a photographer: subject, angle, light, background, crop, "no text". Make the hero first and match the rest to its light.
3. **Found in open collections.**
4. **Drawn from the subject**, when no honest picture exists.
5. **Generic stock**, only where generic is true (the open sea for a house on the sea).
6. **Type and colour alone**, on purpose.

A found, stock or generated picture is never presented as the client's own product, room, dish, person or team. It shows the world around the client, and its caption says what it is, not what it is not.

## Finding and licensing

Openverse, Wikimedia Commons, the Art Institute of Chicago, the Met, NASA and the Prelinger collection. Avoid the rest of the Internet Archive for client work: anyone can upload and licence claims are unchecked.

- Search the [subject inventory](direction.md), not the category, in the place's own words (`azulejo`, not "blue tile"), with a medium or decade: postcard, engraving, old map, 1950s.
- A good find belongs to this subject, reads at its crop, is at least twice its displayed width and has no watermark or recognizable person.
- Keep to one family (all engravings, or all photographs of one period); a mix reads as a scrapbook.
- Read each licence on the source page. CC0, public domain and CC BY are usable; CC BY-SA requires sharing alike when altered; NC and ND are out for client work. Download rather than hotlink, record source, author, licence and page per file, and carry the credit where required.

## Drawing

Draw the subject's own things (the stool's three legs, the enamel sign, the street plan). If you cannot name what a drawing depicts, it is decoration. Three levels of detail: shapes that read at a glance, shapes that describe, small ones that reward a second look. One graphic language in the palette's real colours, light from flat tone steps instead of gradients. If a drawing could be mistaken for the real product, say nearby that it is a drawing.

## Placement and treatment

- **A picture leads its screen or stays small.** Leading means about half of the screen or more, or a full-height side touching the outer edge; an accent stays under about 10%. The sizes in between, floating with equal margins, look placed by default.
- Set the crop per image and re-crop for the phone rather than shrinking. One corner treatment. No stock shadows, frames or device mockups.
- One treatment per piece: untouched, greyscale, multiplied on a light field or slightly darkened. Duotone, blur, fake grain and vignettes are effects, not treatments, unless the concept asks for them.
- When photographs carry the colour, keep the interface neutral and take its ink from the image's darkest tone.
- Only display text goes over a picture, on a calm area or a scrim limited to the text. Measure contrast where the text sits, across the whole loop on video.
- **Showing software:** a real fragment at real size, cropped to the point, with real labels and figures that add up ([product UI](product-ui.md)). Grey bars standing in for text are worse than nothing.
- **Clips on the web:** 5-20 s without a visible jump, always a poster, about 5 MB at most in a section and 10 MB in a hero, paused out of view, the poster under reduced motion, one moving picture per screen. A full film goes behind a play button with sound off by default.

## Generating images and video

- Conditioning constrains appearance and coarse movement. It does not guarantee exact geometry, cross-clip identity or camera continuity, and a shared seed does not guarantee identical output. Choose inputs from the actual interface and its documentation, not from the model's name, and check the model's licence for the intended use.
- **Before a batch, test the hardest case on one short sample** (camera change, occlusion, identity, sync). If it fails, change the method or simplify the shot instead of generating more.
- Exact text, labels, measurements, UI and product geometry are authored, not generated; if generation is authorized for them, validate at real size.
- Generated footage supplies no rig, vectors or depth. When it becomes authored graphics, say what must be traced or estimated, and whether the brief accepts stylized source pixels.
- Cutouts: check edges, spill and anchoring over time on the target background; one clean matte proves nothing.
- Tie each selected asset to its job and take, not to its prompt text. An acknowledged request is not a received or validated file.
