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

## Sheet template

Every sheet has the same sections in the same order, so any agent reads them the same way:

```markdown
---
state: testing | closed | legacy
updated: YYYY-MM-DD
supersedes: <path in legacy/, if any>
---
# <Surface>

## Use              what the piece is for and what it is not
## Format           resolution, aspect ratio, base canvas and scale factor, duration
## Safe area        measured in px per platform, plus profile-grid and preview crops
## Composition      allowed layouts, in order of preference
## Type and colour  roles used here, minimum sizes, colours allowed and banned
## People and characters  who appears, how, from which canonical reference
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

Write exact values, not adjectives. State what is not done as clearly as what is. A sheet is sufficient when another agent could produce the first piece from it without asking.

## What each surface must decide

Besides the common sections:

| Surface | Also decide |
| --- | --- |
| Post image | Types of post (quote, photo, announcement, figure) and a layout for each; what text goes on the image and what goes in the caption. |
| Image carousel | Number of slides; slide types and order (cover, content, card, closing); role of the mascot or person; text over photo (overlay opacity, minimum contrast). |
| Video or mixed carousel | Which slides are video; duration per slide; the shared audio track (some platforms use one track for the whole carousel); a static cover; consistency with the image carousel. |
| Story | Its own safe area (top and bottom bars); stickers and links; duration; whether it derives from a reel or a carousel. |
| Vertical short video | Narrative structure and hook; spoken or not; voices; music and mix; captions or bubbles; motion; opening and closing; duration; differences between platforms and whether one file serves all. |
| Horizontal video and YouTube | Types of video; editing of recorded footage (cuts, zooms, B-roll, colour); brand frame or lower thirds; chapters; end screen; captions; music; intro and outro. |
| YouTube thumbnail | Share of the frame for the person or character; number of words (two to four is a common hook); contrast; the corner left free for the duration badge; relation to the blog cover. Loudness comes from size, contrast and expression, not from banned colours or urgency. |
| Blog cover | Formats and sizes (including web formats); background bank; layouts and their rotation; what AI generates and what code composes (headlines and accents outside the AI). |
| Reel cover | Framing inside the profile-grid crop; title legible at thumbnail size; relation to the video frames (the first frame rarely works). |

## Personal brand

When the person is the protagonist, every video sheet also decides: shot and framing, background and light, wardrobe, how it is recorded (phone or camera, microphone), how fluffs are handled, and which parts may use an AI-generated voice or image of the person, with the permission recorded.