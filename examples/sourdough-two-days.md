# Example: why our sourdough takes two days (30 seconds)

Written in Claude Code with this skill installed as a plugin on December 11, 2026, shown as it came out. The business is made up. The model's own note: the line about the cold rest building a tangy flavor was not one of the facts given, so the bakery should be sure of it before posting.

## The ask

Maple Street Bakery, a made-up bakery on Maple Street in Riverton. Topic: why our sourdough takes two days to make. Viewers: people in Riverton who buy bread. The one thing to do: order a loaf ahead for Saturday pickup on the website. Facts given: the dough rests overnight in the fridge for about 18 hours; baking starts at 5 a.m.; 40 loaves on Saturdays.

## The script

```text
Why does good sourdough take two days to make?
Day one, we mix the dough.
Then it rests in the fridge overnight, for about 18 hours.
That slow, cold rest gives the bread time to build its tangy flavor.
We don't rush it.
Day two, the loaves go into the oven at five in the morning.
On Saturdays, we bake just 40 loaves.
When they're gone, they're gone.
So don't leave your Saturday bread to luck.
Order a loaf ahead on our website for Saturday pickup.
```

## Checker report

```text
$ node skills/vertical-video-script/check.mjs --seconds 30 script.txt
PASS  filled in: no brackets left
PASS  length: 86 words: about 28 seconds read aloud (26 fast, 34 slow); 30 seconds holds about 75 to 98 words
PASS  first line: "Why does good sourdough take two days to make?"
PASS  one ask: a business ask
PASS  sentence length: every sentence 25 words or fewer
PASS  read out: no phone number or web address read out
PASS  claims: no guarantee, best, study or percentage words

0 FAIL, 0 WARN
```

