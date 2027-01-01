# Video Marketing Skills: 17 agent skills for short-form video marketing: hooks, scripts, storyboards, subtitles, captions, thumbnails and posting plans for Reels, TikTok and YouTube Shorts

**Video Marketing Skills is a free, open-source collection of 17 agent skills for short-form video marketing on Reels, TikTok and YouTube Shorts: video hooks, short video scripts, storyboards and shot lists, SRT subtitles, post captions and hashtags, thumbnails, titles, editing plans, posting schedules and retention analysis. Each skill is a SKILL.md file that teaches an agent the questions to ask, the order of work, the traps and the checks for one video task. They use the open Agent Skills format, so they work in Claude Code, Codex, Cursor and other agents.**

[![CI](https://github.com/asimcreative/video-marketing-skills/actions/workflows/ci.yml/badge.svg)](https://github.com/asimcreative/video-marketing-skills/actions/workflows/ci.yml) [![Skills: 17](https://img.shields.io/badge/skills-17-0c6b4e.svg)](#all-17-skills) [![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE) [![PRs welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

**[Browse and search the skills on the website](https://asimcreative.github.io/video-marketing-skills/)**

If these skills save you time, a ⭐ star on GitHub helps other people find them.

## Install

Choose skills from a list, for any supported agent (needs Node.js 22 or newer):

```bash
npx skills add asimcreative/video-marketing-skills
```

Install one skill by name:

```bash
npx skills add asimcreative/video-marketing-skills --skill video-hook-writer
```

In Claude Code, add the marketplace once, then install the plugin:

```text
/plugin marketplace add asimcreative/video-marketing-skills
/plugin install video-marketing-skills@video-marketing-skills
```

To install by hand, copy a folder from `skills/` into your agent's skills folder, for example `.claude/skills/`.

## All 17 skills

| Skill | What it does |
| --- | --- |
| [creator-collab-brief](skills/creator-collab-brief/SKILL.md) | Writes an influencer or UGC creator brief and a short outreach message, covering goal, audience fit, deliverables, must-say and must-avoid points, usage rights, ad access, exclusivity, disclosure, review rounds, payment and dates, so both sides agree before filming. |
| [edit-pacing-plan](skills/edit-pacing-plan/SKILL.md) | Plans the edit of a short video, from picking takes and a paper cut to pacing, visual changes, sound design, music level, text timing and the ending, and gives the editor a cut list and a review checklist. |
| [long-video-clip-finder](skills/long-video-clip-finder/SKILL.md) | Finds the moments in a long video, podcast, webinar or live stream that work as standalone short clips, scores them, sets clean in and out points, and plans the new hook, vertical reframe, captions and guest consent for each clip. |
| [phone-filming-setup](skills/phone-filming-setup/SKILL.md) | Sets up a phone shoot for marketing videos with clean sound, soft light, steady framing, locked focus and exposure, and a test clip before the real takes, using kit most small teams already own. |
| [platform-format-adapter](skills/platform-format-adapter/SKILL.md) | Adapts one video into versions for several platforms and placements, covering aspect ratio and vertical reframing, safe zones for text, length, captions, sound, cover frame and post text, with a checklist per version and current specs checked at the official source. |
| [post-caption-writer](skills/post-caption-writer/SKILL.md) | Writes the post text that goes under a short video, with a first line that earns the tap on "more", a body that adds to the video, one call to action, a few relevant hashtags and keywords, and any required ad or affiliate disclosure, adapted per platform. |
| [posting-schedule-planner](skills/posting-schedule-planner/SKILL.md) | Builds a realistic posting schedule for short videos, setting how often to post from the hours a team really has, which days and times to test with its own analytics, which platforms get which version, and a production pipeline that keeps a buffer of ready videos. |
| [retention-graph-review](skills/retention-graph-review/SKILL.md) | Reads a video's own analytics, mainly the audience retention curve, average view duration, viewed versus swiped away and traffic sources, to find where and why viewers leave and to choose one change to test next. |
| [short-video-script-writer](skills/short-video-script-writer/SKILL.md) | Writes a timed script for a 15 to 90 second vertical video, with beats, spoken lines, on-screen text and visuals in one table, sized to a word budget from the speaker's real pace so it fits the target length. |
| [storyboard-shot-list](skills/storyboard-shot-list/SKILL.md) | Turns a short video script into a storyboard and a shot list grouped by location and camera setup, with framing, movement, props, b-roll, safety shots and a pickup list, so a shoot day runs in order and nothing is missed. |
| [subtitle-file-builder](skills/subtitle-file-builder/SKILL.md) | Builds and checks subtitle files (SRT or WebVTT) and burned-in caption plans for short videos, with line length, reading speed, timing, speaker labels and sound cues, plus a small script that reports problems without changing the file. |
| [thumbnail-concept-brief](skills/thumbnail-concept-brief/SKILL.md) | Plans video thumbnails and cover frames that read at phone size, with one focal subject, a few words of text, strong contrast and a clear pairing with the title, then writes a brief a designer can follow and a fair way to compare options. |
| [video-ad-script-writer](skills/video-ad-script-writer/SKILL.md) | Writes scripts for short paid video ads, including UGC-style and testimonial ads, built on one offer and one audience, with the product shown early, every claim checked against proof, disclosure and ad policy flagged, and variants planned for fair testing. |
| [video-hook-writer](skills/video-hook-writer/SKILL.md) | Writes and tests the opening one to three seconds of a short video, matching the first frame, the first spoken line and the on-screen text so a scrolling viewer knows why to stay, with a promise the rest of the video keeps. |
| [video-rights-check](skills/video-rights-check/SKILL.md) | Checks a marketing video before it goes out for the rights it depends on, including music and trending audio, stock and found footage, fonts, logos and artwork in shot, model releases and consent, locations and quoted reviews, and lists what to clear, replace or remove. |
| [video-series-format-planner](skills/video-series-format-planner/SKILL.md) | Designs a repeatable short video series with a fixed name, opening, structure, look and length, an episode bank built from real audience questions, and a review point for when to keep, change or end the series. |
| [video-title-writer](skills/video-title-writer/SKILL.md) | Writes searchable, honest titles and descriptions for videos, using the words viewers actually type, a clear promise, the key words before the cut-off, and chapters, links and disclosures in the description. |

## Good skills to try first

| Your problem | Skill |
| --- | --- |
| People swipe away from my videos in the first second. | [video-hook-writer](skills/video-hook-writer/SKILL.md) |
| I have an idea for a reel but I don't know what to say or show. | [short-video-script-writer](skills/short-video-script-writer/SKILL.md) |
| My auto captions are full of mistakes and too fast to read. | [subtitle-file-builder](skills/subtitle-file-builder/SKILL.md) |
| I keep missing posting days and don't know how often to post. | [posting-schedule-planner](skills/posting-schedule-planner/SKILL.md) |
| My video gets views but people stop watching halfway. | [retention-graph-review](skills/retention-graph-review/SKILL.md) |
| Can I use this song or film my customers in a video for my business? | [video-rights-check](skills/video-rights-check/SKILL.md) |

## Who it is for

For small business owners, marketers and creators who film on a phone and post short videos, and for anyone who wants an agent that plans and checks the work instead of guessing. You get skills that write hooks and timed scripts, turn a script into a shot list, build subtitle files that pass a reading speed check, write post text with honest disclosures, plan thumbnails that read at small sizes, size a posting plan to the time you really have, read retention graphs, cut long recordings into clips, and check music, footage and people's consent before anything goes out. The skills never post, schedule, send or spend money without your OK.

## How a skill works

1. The agent sees only the name and description of each installed skill.
2. When your request matches a description, the agent loads the full instructions.
3. The agent follows the steps, checks the result, and tells you what it did and what it could not check.

You can also name a skill yourself: "Use the video-hook-writer skill."

## What is in each skill

- **A clear trigger:** the situations and the words people use when they need it.
- **The order of work:** what to find out first and what to do next.
- **Known traps:** the mistakes that cause real problems.
- **Proof:** how to check that the result is right.
- **Limits:** what needs your decision or approval, and what the agent must not guess.

## Quality checks

`npm test` runs on every change. It checks the format of every skill, every relative link, the syntax of code samples, filler wording and promises that cannot be kept, and how much text any two skills share. It cannot prove that advice fits your situation, so review what your agent does.

## FAQ

### How long should a short marketing video be?

As long as its one point needs and no longer. A quick tip may fit in 15 seconds and a before and after with steps may need a minute; time the speaker's real pace and cut ideas, not words, until the script fits.

### How do you write a good hook for a Reel or TikTok?

Make the first frame, the first spoken line and the on-screen text point at one specific promise, with no logo or greeting first. Then check that the video really delivers that promise, because a hook that overpromises wins the stop and loses the viewer seconds later.

### What is the best time to post on Instagram Reels or TikTok?

There is no single best time for every account. Check when your own followers are active in your analytics, rotate two or three slots over several weeks, and compare results by slot; the video itself usually matters more than the minute it was posted.

### What is a good audience retention rate on YouTube?

There is no fixed good number, because retention depends on length, topic and where viewers came from. Compare a video with your own recent videos of similar length and type, and look at where the curve drops rather than at one average.

### Can I use popular songs in videos for my business?

Usually not without a licence, and a short clip or a credit to the artist is not a licence. Some platforms offer music cleared for business accounts, but terms differ by platform, account type and country, so check the current terms and keep a record of every licence.

### What is the difference between SRT and VTT subtitle files?

Both are plain text caption files with numbered or listed cues and start and end times. SRT uses a comma before the milliseconds and is the most widely accepted; WebVTT starts with a WEBVTT header, uses a full stop before the milliseconds and supports some styling and positioning on the web.

### What are agent skills?

An agent skill is a folder with a SKILL.md file: a short description that says when it applies, and instructions for doing one kind of task well. The agent reads the full instructions only when your request matches the description.

### Which tools can use these skills?

Any agent that supports the open Agent Skills format, including Claude Code, Codex, Cursor and GitHub Copilot. The files are plain Markdown, so you can also paste one into any chat assistant.

### Are these skills free for commercial work?

Yes. The MIT license covers personal, client and commercial use.

### Can I suggest or fix a skill?

Yes. Open an issue or a pull request at https://github.com/asimcreative/video-marketing-skills. Corrections with a source are the most welcome.

## See also

- [web-dev-skills](https://github.com/asimcreative/web-dev-skills): 410 agent skills for web developers
- [More open-source projects by the author](https://github.com/asimcreative)

If a skill saved you time, a star helps other people find it.

## License and author

[MIT](LICENSE). Made by [Muhammad Asim Saleem](https://www.asimsaleem.dev), a full-stack developer from Karachi, Pakistan.
