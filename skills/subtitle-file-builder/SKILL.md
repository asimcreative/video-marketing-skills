---
name: subtitle-file-builder
description: Builds and checks subtitle files (SRT or WebVTT) and burned-in caption plans for short videos, with line length, reading speed, timing, speaker labels and sound cues, plus a small script that reports problems without changing the file. Use when someone asks "make an SRT file", "add captions to my video", "fix my auto captions", "subtitles are too fast to read", "convert SRT to VTT", "closed captions vs open captions", or needs accessible captions for a reel, short or ad.
license: MIT
---

# SRT and WebVTT Subtitle File Builder and Checker

Captions make a video usable for deaf and hard-of-hearing viewers and for anyone watching with the sound off. Auto captions are a start, not a finish: they mishear names, drop punctuation and break lines in odd places. This skill produces a clean subtitle file, or a plan for captions burned into the picture, and checks it with a small script.

## Decide the caption type

Ask which one the user needs. Many need both.

- **Closed captions (a file).** Uploaded next to the video. Viewers can turn them off, platforms can index the text, and they can be translated. Formats: SRT is the most widely accepted; WebVTT is used on the web and supports some styling.
- **Open captions (burned in).** Part of the picture. Always visible, styled to match the brand, but cannot be turned off or searched. Common on short video apps where viewers rarely turn captions on.
- **Captions vs subtitles.** Captions include sound cues and speaker names for viewers who cannot hear. Subtitles are a translation of speech for viewers who can hear. Ask which audience the file is for.

## Get the words right first

1. Start from the script if there is one, but caption what was actually said, not what was planned.
2. If starting from auto captions, fix names, brand terms, numbers and technical words. Ask the user for a list of terms that must be spelled a set way.
3. Keep the speaker's words. Remove false starts and "um" only if it does not change the meaning. Do not tidy up a quote into something the person did not say.
4. Add sound cues in square brackets when sound matters to the meaning: [door slams], [upbeat music], [laughs].
5. Label speakers when it is not obvious who is talking: "MAYA: It's done."

## Line and timing rules

Different style guides set different limits, and some clients or broadcasters have their own. Ask whether the user has one. Without one, these are sensible working limits for a horizontal video:

- At most two lines per caption.
- Around 32 to 42 characters per line, fewer for vertical video, where the frame is narrow and burned-in text is often larger.
- Reading speed that most adults can follow, often given as somewhere around 15 to 20 characters per second. Slower for children's content.
- Each caption on screen for at least about one second, and not much more than six or seven.
- Break lines at natural phrase points: before "and", "but", "to", or after a comma. Never split a name, a number and its unit, or an article from its noun.
- Captions should not run across a shot change when that can be avoided.

## SRT and WebVTT

```text
1
00:00:00,000 --> 00:00:03,000
Your bread is flat because
of one step you skip.

2
00:00:03,000 --> 00:00:05,200
It's not your starter.
It's shaping.
```

SRT uses a comma before milliseconds and numbered blocks separated by a blank line. WebVTT starts with the line `WEBVTT`, then a blank line, uses a full stop before milliseconds, and the cue numbers are optional. To convert SRT to WebVTT: add the header, change the comma in each timestamp to a full stop, and keep the blank lines. Save files as UTF-8 so accented letters and other scripts display correctly.

## Check the file

Run the checker in this folder on the finished file. It reports captions that are too long, too fast, too short on screen, overlapping, or out of order.

```bash
node check-subtitles.mjs captions.srt --max-line 42 --max-cps 17
```

The script is [check-subtitles.mjs](check-subtitles.mjs). It reads SRT and WebVTT and only reports; it never changes the file. It counts every character a viewer reads, including spaces and punctuation, and ignores styling tags, which matches how many style guides measure reading speed. Treat its output as a to-do list, then fix the cues by hand, because the right fix (split, merge, reword, retime) needs judgement.

## Burned-in caption plan

For open captions, write a short style spec the editor can follow:

- Font and weight, with a size that stays readable on a phone held at arm's length.
- High contrast: light text with a dark outline or a solid box behind it. Test on the brightest and darkest frames of the video.
- Position clear of the bottom area where apps place the post text and buttons, and clear of the right edge where icons sit. Check the current layout on each target app.
- Two lines at most; short chunks of two to five words often read well in vertical video.
- Highlighting one key word per caption is fine. Animating every word can make the text harder to read for some viewers, so ask the user before going heavy on motion.

## Final pass

Watch the whole video with sound off and only the captions. Can a viewer follow it? Then watch with sound on and check that each caption appears when its words start. Ask the user to approve the file before it is uploaded anywhere.
