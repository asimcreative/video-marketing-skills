---
name: retention-graph-review
description: Reads a video's own analytics, mainly the audience retention curve, average view duration, viewed versus swiped away and traffic sources, to find where and why viewers leave and to choose one change to test next. Use when someone asks "why do people stop watching my video", "my reels get views but no watch time", "analyse my YouTube analytics", "what is a good audience retention rate", "what does this retention graph mean", or shares a screenshot of their video stats.
license: MIT
---

# Audience Retention Graph Analysis for YouTube and Reels

View counts say how many people were shown a video. Retention says how many stayed, and where they left. This skill reads the numbers a creator already has, finds the moments that lose viewers, matches them to what is on screen, and turns that into one change to try in the next video. It works from the user's own data; it does not guess figures.

## Data to request

Ask for screenshots or exports, and the video itself, so each dip can be matched to a moment.

- The audience retention graph (percent of viewers still watching at each second).
- Average view duration and average percentage viewed.
- For short videos: the share of viewers who kept watching past the start versus those who swiped away, if the platform shows it.
- Traffic sources: feed, search, profile, external, suggested.
- Views over the first days and since.
- Follows, shares, saves and comments.
- Length of the video.

Metric names and how they are counted differ between platforms and change over time. Before reading them, check the platform's help page for its definitions, and say which definition you used.

## Reading the curve

A retention curve almost always falls. What matters is its shape.

| Shape | What it often means | Look at |
|---|---|---|
| Steep drop in the first seconds | The hook did not hold, or the viewer was the wrong audience | First frame, first line, the traffic source |
| Steady slope | Normal loss over time | Compare the slope to the user's other videos |
| Sudden dip at one moment | Something on screen pushed people away | What happens 2 seconds before the dip |
| Flat section | Viewers are engaged here | What is working, to repeat it |
| Bump up | People rewound or rewatched | A key moment, a fast step, or a confusing one |
| Line above 100% on short loops | Rewatches counted | Loop endings, not necessarily quality |
| Drop near the end | The video felt finished before it was | Long outros, early call to action |

Always look at the moment just before a dip. People leave after they decide, not at the moment they decide.

## Compare like with like

A number means little on its own. Compare:

- To the user's own recent videos of a similar length and type. A 50% average viewed is very different for a 15 second clip and a 12 minute video.
- By traffic source. Viewers from search came for the topic and often stay longer than cold viewers from a feed.
- At the same age. A video one day old and one a month old are at different stages.

Do not compare to "industry averages" unless the user has a real source for them, and even then treat them as rough.

## Find the cause, one dip at a time

For each big dip:

1. Note the time.
2. Watch the video from five seconds before to five seconds after.
3. Write what changed: a cut to a slow shot, an explanation, a joke that did not land, a sponsor mention, a change of topic, a sudden loud sound, a promise paid off early.
4. Write one possible reason, and how sure you are.

Present it as a table:

```text
Time  | Drop      | On screen                         | Likely reason                        | Confidence
0:02  | 100 -> 62%| Logo sting, then "Hey everyone"    | Slow start, no reason to stay        | High
0:19  | 55 -> 47% | Long shot of the toolbox          | Nothing happens for 4 seconds        | Medium
0:41  | 44 -> 33% | "Follow for more" before the fix  | Viewers think the video has ended    | Medium
```

The numbers above are hypothetical. All numbers in a real table must be read from the user's graph; each "Drop" is the percent still watching just before and just after the dip, so the second number is always the lower one.

## One change at a time

Pick the single change with the biggest likely effect, usually the earliest big dip. Write it as a test:

```text
Change  : start on the finished result, cut the logo sting
Measure : share of viewers still watching at 3 seconds
Compare : next 3 to 5 similar videos against the last 5
```

Changing the hook, the length, the topic and the posting time at once makes it impossible to know what worked.

## Honest limits

- Small numbers swing a lot. A video with a few hundred views can show a "dip" that is just a handful of people.
- Distribution varies for reasons outside the video, so one video's views prove little.
- Analytics show what happened, not why. The reasons in the table are informed guesses until a test supports them.
- High retention on a video nobody was shown is still a small result. Look at retention and reach together.

## Report for the user

End with: the two or three moments that lost the most viewers, the moments that held them, the one change to test next, and how the user will know if it worked.
