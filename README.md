# GPT-6.3 video script skill

An agent skill that writes the spoken script for a vertical short video (TikTok, YouTube Shorts, Instagram Reels, Facebook Reels):
it asks who will watch and what they should do at the end, starts on the topic, fits the length in words, adds on-screen text and
post copy for each app, and checks the script with a script checker before it hands it over.

It is written to follow OpenAI's prompting advice for GPT-6.3 Astra, and it works on any model. It is in the open Agent Skills
format (a folder with a `SKILL.md`), so it runs in Codex, Claude Code and other agents that read skills, and in any chat assistant
you paste [SKILL.md](skills/vertical-video-script/SKILL.md) into.

## What is in it

- **The skill**: what to ask, how to write the first line, the build and the end, the length table, the check and what to hand
  over: [SKILL.md](skills/vertical-video-script/SKILL.md).
- **A script checker**: brackets left, length against the seconds aimed at (150 to 196 words a minute read aloud), a first line
  that starts on the topic, one ask at most, sentence length, a phone number or web address read out, and claim words to back up
  (a guarantee, a best, what studies say, a percentage). Node 18 or newer, nothing to install:
  [check.mjs](skills/vertical-video-script/check.mjs).
- **An AGENTS.md snippet**: the method in a few lines for a project's AGENTS.md: [AGENTS-snippet.md](AGENTS-snippet.md).
- **Two worked examples**, each the script as the model wrote it with its checker report:
  [a first dental cleaning](examples/first-dental-cleaning.md), written by GPT-6.3 Astra in the Codex CLI, and
  [why sourdough takes two days](examples/sourdough-two-days.md), written in Claude Code. Both businesses are made up.

## Install

Claude Code:

```bash
claude plugin marketplace add viewgum/gpt-6.3-video-script-skill
claude plugin install gpt-6-3-video-script-skill@viewgum-gpt63-video-script
```

Other agents that read skills:

```bash
npx skills add viewgum/gpt-6.3-video-script-skill
```

Or copy `skills/vertical-video-script` into your agent's skills folder.

## Use the checker on its own

```bash
node skills/vertical-video-script/check.mjs --seconds 30 script.txt
node skills/vertical-video-script/check.mjs --json script.txt
cat script.txt | node skills/vertical-video-script/check.mjs
```

Give it the spoken lines only. Each line of its report is PASS, WARN or FAIL. It exits 0 when nothing fails (WARN lines are
advice), 1 when something fails and 2 on bad input. Only a bracket left unfilled is a FAIL. The 15-word first line and 25-word
sentence limits are this repository's own, so read each WARN before you change the line.

## GPT-6.3 Astra, in OpenAI's words

OpenAI released GPT-6.3 Astra on December 11, 2026 ([changelog](https://developers.openai.com/api/docs/changelog)). Its
[model page](https://developers.openai.com/api/docs/models/gpt-6.3-astra) calls it "a reasoning model for complex coding, visual
design, and research" that "can follow your project's conventions, check its work, and try a different approach when a check
fails". It reads text, images and audio and writes text, and its knowledge stops at May 18, 2026. It does not output video or
speech: the model page marks the Videos and Speech generation endpoints as not supported.

OpenAI's [Using GPT-6.3](https://developers.openai.com/api/docs/guides/latest-model) guide says to try removing broad formatting
instructions while keeping the output formats your work relies on, to include "the intended audience and purpose with the request"
when the model writes for others, and to "define how to verify the result" for work it does on its own. The skill does each of
these: it asks for the audience and purpose first, keeps one output format, and ends on a check the model runs. Read on OpenAI's
pages on December 11, 2026.

## Related

Fill-in scripts for twelve kinds of local business with their own checker:
[viewgum/small-business-video-scripts](https://github.com/viewgum/small-business-video-scripts). Prompts for thirteen trades to
paste into GPT-6.3 Astra: [viewgum/gpt-6.3-small-business-prompts](https://github.com/viewgum/gpt-6.3-small-business-prompts).

## License

[CC BY 4.0](LICENSE). Credit "ViewGum" with a link to this repository.

The skill writes the words; the video is a separate job. ViewGum turns a script into a finished vertical short with a voice,
pictures, captions and music, priced before it starts, and anyone can pick GPT-6.3 Astra there by the Make button: https://viewgum.com/models/openai/gpt-6-3-astra
