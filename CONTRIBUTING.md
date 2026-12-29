# Contributing

Corrections matter most. If a skill is wrong or out of date, open an issue or a pull request with a source, or a short example that shows the problem.

## Add or change a skill

1. Write `skills/<name>/SKILL.md`. The frontmatter holds `name`, `description` and `license: MIT`, each on one line. The description says what the skill does and when to use it ("Use when ...").
2. Run `npm run build` to update the README, the website and the plugin files.
3. Run `npm test`. It must report 0 problems.

## What makes a good skill

- **It covers one job.** The description uses the words people really type when they need it.
- **It adds something.** An agent already knows the basics. Write down the order of work, the facts to check first, the traps, and how to prove the result.
- **It is correct.** Check facts, limits and rules in an official source. Do not invent numbers.
- **It is careful.** The agent asks before it sends messages, spends money, deletes data or acts for someone.
- **It is your own text.** Do not copy from other skill collections or books.

Contributions are released under the MIT license.
