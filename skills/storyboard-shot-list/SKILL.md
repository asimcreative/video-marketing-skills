---
name: storyboard-shot-list
description: Turns a short video script into a storyboard and a shot list grouped by location and camera setup, with framing, movement, props, b-roll, safety shots and a pickup list, so a shoot day runs in order and nothing is missed. Use when someone asks "make a shot list", "storyboard this reel", "shot list template for a video shoot", "plan my filming day", "what b-roll do I need", "batch film content", or is about to film several short videos in one session.
license: MIT
---

# Video Storyboard and Shot List Planner

A storyboard shows what each moment of the video looks like. A shot list is the same content re-sorted into the order you will actually film it. Short videos still need both: the storyboard checks the story, the shot list saves the shoot day. This skill makes both from a script and tells the user what to capture as backup.

## What the agent needs

- The script, ideally as a timed table with spoken lines and visuals (the short-video-script-writer skill makes one).
- Final format: vertical 9:16, square, horizontal, or several. Framing for a vertical video is different from a horizontal one, so decide this first.
- Locations available, and when (daylight hours, opening times of a shop).
- Who appears on camera, and whether every person has agreed to be filmed (see the video-rights-check skill).
- Gear: phone or camera, tripod, gimbal, microphone, lights. Plan only shots the gear can make.
- How many videos are being shot in one session.

## Storyboard frames

One frame per beat. A frame does not need a drawing; a clear description works, and a rough phone photo of the spot is even better.

```text
Frame 03  (0:06 - 0:14)
Shot      : top-down, hands and bench only, fills the vertical frame
Action    : fold the edges in, flip, drag toward camera
Movement  : locked off on tripod
Audio     : voiceover, plus natural sound of dough on the bench
Text      : "Fold, flip, drag" upper third, clear of the bottom UI
Note      : flour the bench lightly so the texture reads
```

Check the storyboard as a viewer would: does each frame look different enough from the one before? Two talking-head frames in a row with the same framing feel like a stall. Change the size (wide, medium, close), the angle, or cut to b-roll.

## Shot sizes and what they say

| Size | What it shows | Use it for |
|---|---|---|
| Wide | The person and the place | Setting the scene, once |
| Medium | Waist up | Most talking to camera |
| Close-up | Face, or one object | Emotion, the key moment, the product |
| Detail (insert) | Hands, a label, a screen | Steps, proof, texture |
| Point of view | What the person sees | Tutorials, "come with me" videos |

In vertical video, a medium shot is tighter than it is in horizontal video, because the frame is narrow. Keep the subject's eyes around the upper third and leave room at the bottom where the app shows captions and buttons.

## Build the shot list

Re-sort the frames by setup, because moving lights and the tripod costs the most time.

1. Group every shot by location.
2. Inside a location, group by camera position and lens or zoom.
3. Inside a setup, group by person on camera.
4. Put the setups with the hardest timing first (daylight, a borrowed space, a person with little time).
5. Number each shot so the editor can match clips to frames: video number, frame number, take.

```text
#    | Video | Frame | Location | Setup        | Shot                        | Done
1    | V1    | 03    | Kitchen  | Top-down     | Fold, flip, drag            | [ ]
2    | V1    | 04    | Kitchen  | Top-down     | Finished loaf, slow push in | [ ]
3    | V2    | 02    | Kitchen  | Top-down     | Scoring the loaf            | [ ]
4    | V1    | 01    | Kitchen  | Side, medium | To camera, hook line        | [ ]
```

## B-roll and safety shots

Ask for extra footage the edit will need. It is cheap on the day and costly to go back for.

- Each step filmed twice: once wide, once close.
- Five to ten seconds of the location with no one talking, for transitions.
- The product or result from three angles.
- Hands-only versions of key actions, in case a face take has an error.
- A clean plate (the frame with nothing happening) for any text-heavy beat.
- Ten seconds of room sound with everyone silent, for audio clean-up.

## Shoot day checks

- Hold each shot two seconds before and after the action. Editors need handles.
- Film every take of a spoken line in the same framing, so takes can be mixed.
- Check focus and exposure on the phone screen after each setup, not just before.
- Watch the background: logos, private papers, faces of people who have not agreed, screens with customer data.
- Mark the best take on the list as you go, so the editor does not review every clip.

## Pickup list

After the shoot, compare the shot list to the footage. Anything missing goes on a pickup list with the frame number and why it matters. Ask the user whether to reshoot it, replace it with stock or a graphic, or rewrite that beat.
