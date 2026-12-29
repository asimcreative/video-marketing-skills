---
name: long-video-clip-finder
description: Finds the moments in a long video, podcast, webinar or live stream that work as standalone short clips, scores them, sets clean in and out points, and plans the new hook, vertical reframe, captions and guest consent for each clip. Use when someone asks "turn my podcast into shorts", "find clips in this webinar", "repurpose my YouTube video into reels", "cut highlights from a live stream", "best moments from this transcript", or shares a long recording and wants short videos from it.
license: MIT
---

# Turn Long Videos and Podcasts into Short Clips

One long recording often holds several good short videos, but most of it will not work as a clip. A clip has to make sense to someone who never saw the rest, and it has to start strong even though the original moment did not. This skill searches a transcript for those moments, picks the best, and plans each clip so it stands on its own.

## What to get

- A transcript with time stamps. Many recording and editing tools make one; ask the user to fix names and terms first, or note that it may contain errors.
- The video or audio, to check delivery and visuals. A great line said flatly can be a weak clip.
- Who is speaking, and whether every speaker agreed that clips may be cut and posted. Guests on a podcast agreed to the episode, not always to clips in ads or on other channels. Ask.
- The goal of the clips: grow the show, sell a product, promote an event.
- Target platforms and lengths.

## Signals of a strong clip

Read the transcript and mark moments that have one or more of these:

- **A clear claim or opinion** that people could agree or argue with.
- **A complete mini story**, with a setup, a turn and an ending.
- **A practical tip** that works without context.
- **A surprising fact or number** (which must be checked, see below).
- **A strong reaction**: laughter, disagreement, a pause before an honest answer.
- **A question many people ask**, answered in under a minute.

Skip moments that depend on "as I said earlier", inside jokes, or visuals that are not on screen.

## Score and shortlist

Score each candidate from 1 to 3 on four points, then rank:

```text
Stands alone   : makes sense with no context
Strong start   : can open within the first seconds on the key line
Payoff         : ends on a point, not mid-thought
Fits the goal  : relates to what the user wants people to do next

Clip  | In      | Out     | Stand | Start | Payoff | Goal | Total | Note
C1    | 12:04   | 12:51   | 3     | 3     | 3      | 2    | 11    | guest story, strong ending
C2    | 31:40   | 32:35   | 3     | 2     | 3      | 3    | 11    | tip, needs new hook text
C3    | 48:10   | 49:30   | 2     | 1     | 3      | 2    | 8     | long setup, trim or skip
```

Times and scores here are examples only. Present the top five to ten and let the user choose.

## Set in and out points

- **In point.** Start on the strongest line, not where the topic began. If the clip needs a little context, use on-screen text instead of a minute of setup.
- **Out point.** End right after the payoff line, or after a reaction that seals it. Do not trail into the next topic.
- Do not stitch lines from different parts of the recording into a statement the speaker did not make. Joining two parts is fine only if the meaning stays the same, and a visible cut is more honest than a hidden one.
- Leave a few frames of handle at each end for the editor.

## Make it a short video, not a cut-out

Each clip needs work beyond trimming:

1. **New hook.** Write an on-screen line for the first seconds that tells a cold viewer what this is (the video-hook-writer skill helps).
2. **Reframe.** Long videos are often horizontal. For vertical, follow the speaker; for two people, cut between them or stack them (see the platform-format-adapter skill).
3. **Captions.** Burned in for sound-off viewers, checked for errors in names and terms.
4. **Context label.** Show the speaker's name and the source ("From episode 42 of [show]").
5. **End.** Point to the full episode, or ask a question.

## Check before cutting

- **Facts.** Numbers and claims in a clip get seen far more often than in the long version, often without the caveats said later. Check them with the user, and add a correction or cut the clip if a claim is wrong.
- **Context.** Would the speaker feel the clip represents what they meant? If in doubt, ask them.
- **Sensitive moments.** Personal stories, health, money, conflicts. Confirm the speaker is comfortable with that moment being promoted.
- **Rights.** Music, footage or screenshots inside the recording may not be cleared for reuse in clips (see the video-rights-check skill).

## Deliver

Give the user the ranked list with in and out times, the new hook text for each, the reframing note, and any fact or permission still to confirm. Do not export to a shared drive, schedule or post any clip without the user's OK.
