---
name: short-video-script-writer
description: Writes a timed script for a 15 to 90 second vertical video, with beats, spoken lines, on-screen text and visuals in one table, sized to a word budget from the speaker's real pace so it fits the target length. Use when someone asks "write a script for a reel", "TikTok script template", "turn this blog post into a 30 second video", "script for YouTube Shorts", "what should I say in my video", "how many words for a 60 second video", or has an idea but no structure for a short video.
license: MIT
---

# Short Video Script Writer for Reels, TikTok and Shorts

A short video script is a timing plan as much as a set of words. This skill turns one idea into a script with a beat for every few seconds, so the speaker knows what to say, the editor knows what to show, and the video ends before the viewer gets bored. It works for talking-head videos, voiceover over footage and text-only videos.

## Brief before writing

Collect these. If the user gives only a topic, ask for the rest in one short list.

- The single takeaway. One video, one point. If there are three points, that is likely three videos or a list video.
- Target length. Pick it from the content, not from a rule. A quick tip may need 15 seconds; a before and after with steps may need 60.
- Format: talking to camera, voiceover over b-roll, text on screen with music, or a mix.
- Who speaks, and how they talk. Get one or two real sentences from them, or a past video, to match their voice.
- The action wanted at the end: follow, comment with a word, visit a link, save, nothing.
- Hard facts: prices, steps, product names, claims. The agent does not fill these from memory.

## Word budget

Natural speech in short videos is often somewhere around two to three words per second, but people differ a lot. Ask the user to read a sample paragraph aloud and time it, then use their pace.

```text
words_available = target_seconds x words_per_second
reserve          = about 2 seconds for the hook visual and 2 for the end
script_words     = (target_seconds - 4) x words_per_second
```

Example with hypothetical numbers: a 30 second video and a speaker at 2.5 words per second gives about (30 - 4) x 2.5 = 65 words. If the draft has 110 words, cut ideas, not just filler words. Speaking faster to fit is the wrong fix.

## Beat structure

Most short scripts fit this order. Change it when the content asks for it.

1. **Hook (0 to 3 s).** The promise. Use the video-hook-writer skill if the opening is weak.
2. **Context (3 to 8 s).** Why this matters to the viewer, in one line. Skip it when the hook already says it.
3. **Body (most of the time).** The steps, the story or the proof. Change something on screen every few seconds: a new shot, a zoom, a text card, a graphic.
4. **Payoff.** The result the hook promised, shown clearly.
5. **End.** One call to action, or a line that loops back into the start so a replay feels natural.

## Script table

Write the script as a table. Each row is one beat. The timing column makes it easy to see where a beat is too long.

| Time | Spoken | On screen text | Visual |
|---|---|---|---|
| 0-3 | "Flat sourdough? It's one step you skip." | Flat sourdough? It's this step | Close-up, flat loaf cut open |
| 3-6 | "It's not your starter. It's shaping." | Not the starter | Jar of starter, red cross |
| 6-14 | "After the bulk rise, fold the edges in, flip it, and drag it toward you to build tension." | Fold, flip, drag | Hands shaping, top-down |
| 14-18 | "See how it holds its shape now?" | Tight surface = tall loaf | Side by side, before and after, held 1 s after the line |
| 18-22 | "Save this for bake day." | Save for bake day | Speaker to camera |

Check each row the same way as the whole script: words in the row divided by the speaker's pace must fit the row's time. At 2.5 words per second the hook's 7 words need about 3 seconds and the 18 word shaping line needs about 7, so those rows get 3 and 8 seconds. A 10 word line squeezed into a 2 second row is a common timing fault in drafts. This example runs about 22 seconds with 43 words, about 17 seconds of speech plus the held shots; if the target was 30, add a step, not padding.

If the call to action promises something ("comment a word and I'll send it"), confirm the user will really send it, by hand or with a tool they already run. Do not write a promise nobody keeps. All facts in an example like this must come from the user. The agent can draft the table with blanks such as [STEP 2] where it does not know.

## Write for the ear

- Short sentences. One idea each. Viewers cannot reread speech.
- Use the words the audience uses, not the brand's internal terms.
- Cut "so", "basically", "in this video I'm going to". Start with the content.
- Numbers and names should be said and also shown on screen.
- Put the most important word at the end of a sentence, where speech lands.
- Read the whole script aloud with a timer before calling it done.

## Common faults to fix

- **Two takeaways.** The second one weakens the first. Split it into another video.
- **The payoff comes too late.** If the result is at second 50 of 60, many viewers never see it. Show a glimpse early.
- **On-screen text that copies every word.** That is a subtitle track, not a design choice. Burned-in captions are separate (see the subtitle-file-builder skill); on-screen text should highlight key words.
- **Several calls to action.** "Follow, like, comment and click the link" gets none of them. Pick one.
- **Claims with no source.** Mark any health, money or performance claim and ask the user for the source before it is filmed.

## Hand-off check

Before handing over, confirm:

- Word count fits the budget at the speaker's pace.
- Every beat has a visual, and the user can film or find each one.
- The hook's promise is paid off in the payoff row.
- One call to action, said and shown.
- A list of any facts the user still needs to confirm.
