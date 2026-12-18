# Surfaces

## Surface map

Start the map from this list, keep the surfaces the brand uses or may use (including channels not used yet if the user wants them ready), and add any the brand has that are missing. Each surface gets a state and, when closed, a sheet.

- Post image
- Image carousel
- Video or mixed carousel
- Story
- Vertical short video: reel, TikTok, Short
- Horizontal video and YouTube (tutorial, vlog, talking head, brand video)
- YouTube thumbnail
- Blog cover
- Reel cover
- Others the brand uses: social banners, ads, live or podcast covers, newsletter headers.

Sibling surfaces derive from each other (thumbnail and blog cover, post image and carousel slide): close one, then adapt the other in a short round instead of starting from zero.

A system that several surfaces share (a character, a caption style, a sound identity) gets its own line in the map, with state, references and tests, and is closed before the surfaces that use it.

## Sheet template

Every sheet has the same sections in the same order, so any agent reads them the same way:

```markdown
---
state: testing | closed | legacy
validated: yes | no
updated: YYYY-MM-DD
supersedes: <path in legacy/, if any>
---
# <Surface>

## Use              what the piece is for and what it is not
## Format           resolution, aspect ratio, base canvas and scale factor, duration
## Safe area        measured in px per platform, plus profile-grid and preview crops
## Composition      allowed layouts, in order of preference
## Type and colour  roles used here, minimum sizes, colours allowed and banned
## People and characters  who appears, how, from which canonical reference; for a person,
                         shot and framing and which parts may use AI voice or image of them
                         (permission recorded)
## Text             formula, length, tone, call to action per channel
## Sound            spoken or not, voice, music character, mix (video surfaces)
## Editing and motion  rhythm, cuts, effects, captions (video surfaces)
## Fixed / varies   what never changes and what rotates, with its repeat rule
## Generation       what AI makes, what code makes, tool and model, expected cost
## Export           codec, bitrate, file format, naming and delivery path
## Checklist        yes/no checks before delivery, with the tool that measures each
## Fallback         what to do if generation fails after two attempts
## References       approved and rejected examples, one line of why each
```

Write exact values, not adjectives; where the user gave an approximate answer, write the value with its margin. State what is not done as clearly as what is. A sheet is sufficient when another agent could produce the first piece from it without asking.

## What each surface must decide

Besides the common sections:

| Surface | Also decide |
| --- | --- |
| Post image | Whether the brand publishes single images at all, and whether they carry a headline or are just the photo; types of post (quote, photo, announcement, figure) and a layout for each; what text goes on the image and what goes in the caption. |
| Image carousel | Range of slides; whether slides 1 and 2 both work as covers; slide types and order (cover, content, card, closing); role of the mascot or person; text over photo (overlay opacity, minimum contrast). |
| Video or mixed carousel | Which slides are video; duration and amount of movement per slide; the shared audio track (some platforms use one track for the whole carousel); a static cover; consistency with the image carousel. |
| Story | Natural or produced, and who posts it; its own safe area (top and bottom bars); stickers and links; duration; whether it derives from a reel or a carousel. |
| Vertical short video | Narrative structure and hook; pace of shot changes; whether graphics overlay the footage or take the full screen; spoken or not (as settled in the framing, refined here); voices; music and mix; captions or bubbles; motion; opening and closing; duration; differences between platforms and whether one file serves all. |
| Horizontal video and YouTube | Types of video; pace compared with the short format; where the person goes while graphics fill the screen; editing of recorded footage (cuts, zooms, B-roll, colour); brand frame or lower thirds; chapters; end screen; captions; music; intro and outro. |
| YouTube thumbnail | Share of the frame for the person or character; number of words (two to four is a common hook); contrast; the corner left free for the duration badge; relation to the blog cover. Loudness comes from size, contrast and expression, not from banned colours or urgency. |
| Blog cover | Formats and sizes (including web formats); background bank; layouts and their rotation; what AI generates and what code composes (headlines and accents outside the AI). |
| Reel cover | Framing inside the profile-grid crop; title legible at thumbnail size; relation to the video frames (the first frame rarely works). |

## Checks by surface

Defaults of craft for the rounds; the brand's sheet overrides them. Where a line says *ask*, the answer is taste and belongs in the sheet.

**Every surface**

- Each proportion gets its own composition from the same elements; an automatic crop cuts titles and faces.
- Use the platform's or the user's safe-area file as it is, reading its transparency, not the interface drawings it may contain. Only what matters (text, face, mouth) has to stay inside: background and secondary elements may cross it, and the composition stays centred.
- Every fact, figure, label and product step comes from a real source. Mark invented data as an example, at a readable size, and leave out filler labels and numbering. An approved style does not approve an invented claim.
- Charts keep true proportions and a labelled scale readable on a phone.
- A typo or a small defect is reported only after seeing it at full size.
- Open every generated image at full size before using it: orientation, invented text or logos, hands, and room for the subject or the title.

**Covers** (reel, thumbnail, carousel, blog)

- Read the cover alone: it says the topic and what the viewer gains. Whatever it promises happens inside; count it.
- Check it at full size, in the grid crop and at about 150 px beside other covers. If the title does not fit, shorten it without emptying it, or change the layout; shrinking the type is not a fix.
- One protagonist, with supporting objects grouped into a single mass or left out. Prefer a hook or the opening question to a long descriptive title.
- Keep the head whole or frame a deliberate close-up, never a face cut at the forehead or with the mouth half covered. The face shows the emotion the title claims, taken from the approved expressions without distorting them.
- Close several composition families and alternate them; when the user likes several, keep them all and ask only for their order.
- *Ask* where the image comes from (posed photo, generated image, illustration, frame) and how often the person appears. A frame caught mid-word rarely works. A generation draft is not a final file: check its resolution and that the model is still current.
- *Ask* how photo and drawing mix: separate layers, or a treatment of the photo. Anchor titles, arrows and bubbles to the scene's own geometry and light.

**Carousels**

- Platforms may show slide 2 as a second cover, so slides 1 and 2 each stand alone.
- Length follows the story inside an agreed range. Review neighbouring slides together for repeated layouts, and watch any element repeated on every slide (footer bar, numbering): the user approves it once, before the batch.
- Test complete carousels, not covers with the same interior. If only the covers fail, redo only the covers.
- A video slide is an animated slide: complete on its first frame, with visible movement. If only a blink changes, make it a still.

**Recorded footage**

- Look for existing raw takes before asking for a new recording.
- *Ask* what counts as motion graphics for this brand (overlays, or developed full-screen scenes) and how fast the edit moves on each channel.
- Cut pauses where nobody speaks, keep every word and keep the eye line level across cuts.
- Effects sit clearly under the voice. Measure loudness and pauses on the export, and still ask the user to listen: numbers do not say whether a join or an effect annoys.

**Motion graphics**

- Each piece has its own setting and structure. The same title, centred object and subtitle on every shot is one template.
- Captions transcribe the voice literally; a separate headline may carry the hook.
- Show an effect inside an object of the scene; over the whole frame it can read as an encoding fault.

**Image inside another template** (newsletter header, profile banner)

- Open the host template and its owner skill first. What it fixes is not replaced by an image.
