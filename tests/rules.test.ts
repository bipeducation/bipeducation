import assert from "node:assert/strict";
import { test } from "node:test";
import { cleanEmail, grade, safeNext, slugify, toPence, videoEmbed } from "../lib/lms/rules.ts";

test("video links", () => {
  const yt = "https://www.youtube-nocookie.com/embed/abcdefghijk?rel=0";
  assert.equal(videoEmbed("https://www.youtube.com/watch?v=abcdefghijk&t=3"), yt);
  assert.equal(videoEmbed("https://youtu.be/abcdefghijk"), yt);
  assert.equal(videoEmbed("https://vimeo.com/123456/abc123"), "https://player.vimeo.com/video/123456?dnt=1&h=abc123");
  for (const bad of ["javascript:alert(1)", "https://evil.com/watch?v=abcdefghijk", "https://youtube.com.evil.com/watch?v=abcdefghijk", "http://youtu.be/abcdefghijk", "x"])
    assert.equal(videoEmbed(bad), null);
});

test("quiz marking", () => {
  assert.deepEqual(grade([0, 2, 1], [0, 1, null]), { right: [true, false, false], score: 33 });
  assert.equal(grade([], []).score, 0);
});

test("login never redirects off the site", () => {
  assert.equal(safeNext("/learn/a/3/"), "/learn/a/3/");
  for (const bad of ["//evil.com", "/\\evil.com", "https://evil.com", "", null, "/\t/evil.com"]) assert.equal(safeNext(bad), "/my-account/");
});

test("prices", () => {
  assert.equal(toPence("£1,200.50"), 120050);
  assert.equal(toPence(""), null);
  for (const bad of ["free", "-5", "0", "1.234"]) assert.equal(toPence(bad), undefined);
});

test("slugs and emails", () => {
  assert.equal(slugify("Strategic Management: L7 & more"), "strategic-management-l7-more");
  assert.equal(cleanEmail(" A@B.com "), "a@b.com");
  assert.equal(cleanEmail("a@b.com, c@d.com"), null);
});
