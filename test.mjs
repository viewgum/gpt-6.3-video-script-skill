// Tests for the checker, the skill file and the examples. Run: node test.mjs (Node 18 or newer, no dependencies).
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import assert from "node:assert/strict";

import { checkScript, sentences, wordCount } from "./skills/vertical-video-script/check.mjs";

const here = (p) => fileURLToPath(new URL(p, import.meta.url));
const CHECK = here("./skills/vertical-video-script/check.mjs");
const run = (args, input) => spawnSync(process.execPath, [CHECK, ...args], { input, encoding: "utf8" });
const level = (report, check) => report.results.filter((r) => r.check === check).map((r) => r.level);
const script = (file) => readFileSync(here(file), "utf8").split("```text\n")[1].split("\n```")[0];
const GOOD = "Why does bread go stale faster in the fridge? The cold speeds up the way starch in the crumb firms back up. That is why a loaf on the counter stays soft longer. Wrap it in a cloth bag and keep it out of the sun. For more than two days, slice it and freeze the slices. Toast them straight from the freezer. Your bread tastes fresh all week, and nothing goes to waste. Save this for your next loaf.";
let passed = 0;
const test = (name, fn) => {
  fn();
  passed += 1;
  console.log(`ok - ${name}`);
};

test("a clean 30-second script passes every check", () => {
  const report = checkScript(GOOD, { seconds: 30 });
  assert.deepEqual(report.results.filter((r) => r.level !== "PASS"), []);
  assert.ok(report.words >= 75 && report.words <= 98, String(report.words));
});

test("an unfilled bracket fails; a warm-up opening, two asks, a long sentence, a web address and a claim each warn", () => {
  assert.deepEqual(level(checkScript("Visit [your shop] today.", { seconds: 15 }), "filled in"), ["FAIL"]);
  assert.deepEqual(level(checkScript(`Hey guys, welcome back. ${GOOD}`), "first line"), ["WARN"]);
  assert.deepEqual(level(checkScript(`${GOOD} Follow for part two and comment below.`), "one ask"), ["WARN"]);
  const long = "This one sentence goes on and on with far too many words for anyone to follow it when it is read out loud in a short video at speed.";
  assert.deepEqual(level(checkScript(`${GOOD} ${long}`), "sentence length"), ["WARN"]);
  assert.deepEqual(level(checkScript(`${GOOD} Find us at maplebakery.com.`), "read out"), ["WARN"]);
  assert.deepEqual(level(checkScript(`${GOOD} It is the best bread in town.`), "claims"), ["WARN"]);
  assert.deepEqual(level(checkScript("Short.", { seconds: 30 }), "length"), ["WARN"]);
});

test("the CLI exits 0 on no FAIL, 1 on a FAIL and 2 on bad input, and --json prints the report", () => {
  assert.equal(run(["--seconds", "30"], GOOD).status, 0);
  assert.equal(run([], "Call [name] now.").status, 1);
  assert.equal(run(["--seconds", "abc"], GOOD).status, 2);
  assert.equal(run([], "").status, 2);
  assert.equal(JSON.parse(run(["--json"], GOOD).stdout).words, wordCount(sentences(GOOD).join(" ")));
});

test("SKILL.md has a name and a description, and its length table matches the checker's rates", () => {
  const skill = readFileSync(here("./skills/vertical-video-script/SKILL.md"), "utf8");
  const [, front] = skill.split("---\n");
  assert.match(front, /^name: vertical-video-script$/m);
  assert.match(front, /^description: .{80,1024}$/m);
  for (const [s, range] of [[15, "37 to 49"], [30, "75 to 98"], [45, "112 to 147"], [60, "150 to 196"]]) {
    assert.ok(skill.includes(`| ${s} seconds | ${range} |`), `${s} seconds`);
    const [lo, hi] = range.split(" to ").map(Number);
    assert.deepEqual([Math.floor((s * 150) / 60), Math.floor((s * 196) / 60)], [lo, hi]);
  }
});

test("both examples pass the checker with no FAIL and no WARN, as their reports say", () => {
  for (const file of ["./examples/first-dental-cleaning.md", "./examples/sourdough-two-days.md"]) {
    const report = checkScript(script(file), { seconds: 30 });
    assert.deepEqual(report.results.filter((r) => r.level !== "PASS"), [], file);
    assert.ok(readFileSync(here(file), "utf8").includes("0 FAIL, 0 WARN"), file);
  }
});

test("no long dashes in anything a reader sees", () => {
  for (const file of ["./README.md", "./AGENTS-snippet.md", "./llms.txt", "./skills/vertical-video-script/SKILL.md", "./examples/first-dental-cleaning.md", "./examples/sourdough-two-days.md"]) {
    assert.doesNotMatch(readFileSync(here(file), "utf8"), /[\u2013\u2014]/, file);
  }
});

console.log(`\n${passed} passed`);
