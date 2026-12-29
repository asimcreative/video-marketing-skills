---
name: platform-format-adapter
description: Adapts one video into versions for several platforms and placements, covering aspect ratio and vertical reframing, safe zones for text, length, captions, sound, cover frame and post text, with a checklist per version and current specs checked at the official source. Use when someone asks "resize my video for Reels, Shorts and TikTok", "turn a horizontal video into vertical", "16:9 to 9:16", "post the same video everywhere", "what size should my video be", "safe zone for text", or has one master edit and needs platform versions.
license: MIT
---

# Resize One Video for Reels, TikTok and YouTube Shorts

Posting one file everywhere is fast, but each platform crops, covers and plays video differently. Text ends up under buttons, faces get cut off, and a long intro that works on one app loses viewers on another. This skill plans the changes so each version looks made for its place, while keeping the work small.

## Before adapting

- List every target: platform, placement (feed, story, ad, channel page), and whether it is organic or paid.
- Get the current specs for each. Supported aspect ratios, length limits, file size, frame rate and caption support are set by each platform and change. Ask the user to open each platform's official help or ads spec page, or check it if the agent can browse, and note the date checked.
- Find out what the master edit is: horizontal 16:9, vertical 9:16, or square. Ask for the project file, not just the export, if reframing is needed.
- Ask which version matters most. That one gets the most care.

## Aspect ratio and reframing

Aspect ratio is width to height. A 16:9 frame is wide, 9:16 is tall, 1:1 is square, 4:5 is slightly tall.

Going from horizontal to vertical keeps only a narrow strip of the original width, so the subject must be followed:

1. Mark the subject in each shot (the speaker, the hands, the product).
2. Reframe shot by shot, moving the crop to keep the subject in view. Automatic reframing tools help, but check every cut by eye; they lose subjects in fast or two-person shots.
3. Wide shots that do not survive the crop: replace with a close-up from the shoot, split the frame top and bottom, or use a blurred background fill only as a last resort.
4. On-screen graphics made for a wide frame need rebuilding, not cropping.

Filming for the tallest frame and the widest frame at once is easier with the subject centred and some empty space around them. Tell the user this for the next shoot.

## Safe zones

Each app lays its own buttons, profile name, caption text and progress bar over the video. Those areas differ by app, by placement and by update.

- Get the current overlay layout for each target. Some platforms publish safe zone guides for ads; otherwise, upload a private test or draft and look at it on a phone.
- Keep faces, key text and logos inside the area that stays clear on every target. In vertical feeds this usually means away from the bottom part of the screen and the right edge.
- Place burned-in captions so they do not clash with the app's own caption text.

## Per-version checklist

| Item | Check per version |
|---|---|
| Ratio and resolution | Matches the current spec for that placement |
| Length | Within the limit, and right for how people watch there |
| Opening | Hook still lands in the first moments on this platform |
| Text position | Inside the safe zone, readable on a phone |
| Captions | Burned in, uploaded file, or both, per platform support |
| Sound | Music licensed for this platform and account type |
| Watermarks | No other app's logo on the file |
| Cover frame | Readable in this platform's grid or crop |
| Post text | Adapted (see the post-caption-writer skill) |
| Links | Placed where this platform allows them |

## Length by platform

Do not trim every version to the shortest limit. Ask what each version is for. A teaser on one app can point to the full video on another; a paid ad version may need a shorter cut with the product earlier. Make the cuts at beat boundaries from the script, not in the middle of a sentence.

## Export settings

- Export each version from the edit, not by re-exporting an already compressed file. Each re-encode loses quality.
- Use the frame rate the footage was shot at, unless the platform asks otherwise.
- Name files clearly: `v14_fixitfriday_9x16_45s_final.mp4`.
- Watch each export on a phone before posting.

## Hand back to the user

Give a table of versions, each with its ratio, length, what changed from the master, and any spec the user still has to confirm. Do not upload or publish any version without the user's OK.
