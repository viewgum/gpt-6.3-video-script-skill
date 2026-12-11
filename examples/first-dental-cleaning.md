# Example: what happens at a first dental cleaning (30 seconds)

Written by GPT-6.3 Astra (Codex CLI, medium reasoning effort) following this skill on December 11, 2026, shown as it came out. The business is made up.

## The ask

Bayside Family Dental, a made-up dental office in Riverton. Topic: what happens at a first cleaning. Viewers: adults in Riverton who have put off a checkup. The one thing to do: book online. Facts given: a first visit takes about an hour; it includes a cleaning, an exam and X-rays if needed; the price comes before any treatment. Leave out: guarantees, words like painless, any patient's name or story.

## The script

```text
What happens at your first cleaning if it’s been years since your last checkup?
At Bayside Family Dental in Riverton, your first visit takes about an hour.
That gives us time to clean your teeth and do a dental exam.
We’ll also take X-rays if you need them.
And if cost is what’s been holding you back, here’s what to expect.
We’ll tell you the price before we start any treatment.
Book your first cleaning online.
```

## Checker report

```text
$ node skills/vertical-video-script/check.mjs --seconds 30 script.txt
PASS  filled in: no brackets left
PASS  length: 76 words: about 25 seconds read aloud (23 fast, 30 slow); 30 seconds holds about 75 to 98 words
PASS  first line: "What happens at your first cleaning if it’s been years since your last..."
PASS  one ask: a business ask
PASS  sentence length: every sentence 25 words or fewer
PASS  read out: no phone number or web address read out
PASS  claims: no guarantee, best, study or percentage words

0 FAIL, 0 WARN
```

