---
name: posting-schedule-planner
description: Builds a realistic posting schedule for short videos, setting how often to post from the hours a team really has, which days and times to test with its own analytics, which platforms get which version, and a production pipeline that keeps a buffer of ready videos. Use when someone asks "how often should I post reels", "best time to post on TikTok or Instagram", "make me a posting schedule", "content calendar for YouTube Shorts", "how many videos a week", or keeps missing posting days.
license: MIT
---

# Video Posting Schedule and Content Calendar

The best posting plan is one the user can keep for months. A daily schedule that collapses in week three does less than three posts a week that never miss. This skill sizes the plan from the time and people the user really has, picks posting slots from their own audience data, and builds a small pipeline so there is always a video ready.

## Capacity first

Ask these, then do the arithmetic with the user.

- Who makes the videos, and how many hours a week can each person give?
- How long does one video take today, from idea to posted? Ask them to time the last few, split into idea, script, filming, editing, captions and posting.
- Can filming be batched? Many teams film several videos in one session, which cuts setup time.
- Which platforms, and does each get its own edit or a reformatted copy?
- Any fixed dates: launches, events, seasons, holidays where the audience is.

```text
hours_per_week        = sum of hours each person can give
hours_per_video       = idea + script + shoot share + edit + captions + post
videos_per_week       = hours_per_week / hours_per_video
plan                  = videos_per_week x 0.7 to 0.8, rounded down, leaving room for bad weeks
```

Hypothetical example: two people with 8 hours a week between them, and 2.5 hours per video when filmed in batches. That is 8 / 2.5 = 3.2 videos at full stretch; 70 to 80% of that is 2.2 to 2.6, so the plan is two a week, not five. If the result is under one, plan fewer, shorter or simpler videos (a series format helps) before promising a weekly post.

Time the next few videos against the estimate. Hours per video usually drop once the format is repeated, and that is the moment to raise the plan, not before.

## Choosing posting times

There is no universal best time. Lists of "best times" online come from other accounts with other audiences. Use them only as a first guess.

1. Check the platform's analytics for when the user's own followers are active. Most business and creator accounts show this.
2. Pick two or three slots that fit the audience and the team's day.
3. Rotate those slots for several weeks, keeping other things as steady as possible.
4. Compare results by slot using the same measure (for example views after 48 hours, or watch time per post). One post per slot proves nothing; look for a pattern across several.
5. Remember that on feed-based apps, many views arrive long after posting, so timing often matters less than the video itself.

Times must be in the audience's time zone. Ask where most viewers are, not where the user lives.

## Platform plan

| Platform role | What goes there | Note |
|---|---|---|
| Main | Every video, native edit | Where the audience already is |
| Second | Best performers, reformatted | Adjust text, length and captions per platform |
| Test | A few videos to see if it fits | Decide after a set number of posts, not after one |

Use the platform-format-adapter skill for the changes each version needs. Posting the exact same file with another app's watermark is a common mistake, as some platforms say they may show such videos to fewer people.

## The pipeline

Keep a simple board with these columns. A shared spreadsheet is enough.

```text
Ideas | Scripted | Filmed | Edited | Captioned | Scheduled | Posted | Reviewed
```

Rules that keep it moving:

- Keep a buffer of finished videos, for example one to two weeks of posts. The buffer is what saves the plan when someone is sick.
- Film in batches, edit in batches, but review results weekly.
- Each card has an owner and a due date.
- Leave one slot a week open for a timely video (a trend, news in the field, a customer question).

## Calendar format

```text
Week of [date]
Mon  -  [slot 1]  V12  "Three mistakes when fitting a bike chain"  main + second
Wed  -  [slot 2]  V13  "Customer question: tubeless or not?"       main
Fri  -  [slot 1]  V14  series "Fix it Friday" ep 4                  main + second
Open -            reserved for a timely video
Review: Monday next week, 20 minutes
```

## Scheduling tools and posting

Native schedulers in the platforms or third-party tools can post for the user. Before using any:

- Confirm the tool is allowed to post to the account and what access it asks for.
- Check that the scheduled version is the final file with the final caption.
- The agent must get the user's OK before scheduling or publishing anything, and before changing or deleting a scheduled post.

## When the plan slips

If the user misses posts two weeks running, do not add more posts to catch up. Lower the frequency to what they actually managed, rebuild the buffer, then raise it again slowly. Consistency over months is what lets the user learn from their own results.
