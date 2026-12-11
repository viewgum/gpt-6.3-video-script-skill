# AGENTS.md snippet

Paste the block below into your project's AGENTS.md (or CLAUDE.md) if your agent should write video scripts the same way without
installing the skill. It is the skill's method in a few lines; the checker still needs `skills/vertical-video-script/check.mjs`
copied into your project.

```markdown
## Short video scripts

When asked for a script for a vertical short (TikTok, YouTube Shorts, Instagram Reels, Facebook Reels):

- Ask only for what is missing: the topic, who will watch, the one thing they should do or feel at the end, the length (default
  30 seconds) and the facts to use or leave out.
- The first line is the topic itself, 15 words at most: no greeting, no "in this video", no channel or business name.
- One idea per sentence, 25 words at most. End on the payoff and at most one ask.
- Length in words, read aloud in English: 15 s is 37 to 49, 30 s is 75 to 98, 45 s is 112 to 147, 60 s is 150 to 196.
- Use only facts given or sourced. Phone numbers and web addresses go on screen, not in the voice.
- Save the spoken lines to script.txt and run `node check.mjs --seconds <length> script.txt`. Fix every FAIL; fix each WARN or say
  why it stays.
- Hand over: the script one sentence per line, three other first lines, on-screen text per beat, post copy per app, the checker's
  result and the claims to verify. Keep working notes out of the script.
```
