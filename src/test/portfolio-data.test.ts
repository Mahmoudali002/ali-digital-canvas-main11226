import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { PERSONAL, TESTIMONIALS, VIDEOS, getYoutubeId } from "@/lib/portfolio-data";

describe("portfolio-data integrity", () => {
  it("resolves the primary portrait from a local public path with zero Lovable references", () => {
    assert.equal(PERSONAL.avatar, "/images/portrait/mahmoud-about.jpg");
    assert.ok(!PERSONAL.avatar.includes("__l5e"));
    assert.ok(!PERSONAL.avatar.includes("lovable"));
  });

  it("excludes unverified anonymous placeholder testimonials", () => {
    assert.equal(TESTIMONIALS.length, 0);
  });

  it("extracts valid 11-character YouTube IDs from standard, short-link, and Shorts URLs", () => {
    assert.equal(getYoutubeId("https://www.youtube.com/watch?v=9jLoij3DZXQ"), "9jLoij3DZXQ");
    assert.equal(getYoutubeId("https://youtu.be/C_jE0FHW6ZQ?si=IOQpMn8M3pMRR9-N"), "C_jE0FHW6ZQ");
    assert.equal(
      getYoutubeId("https://youtube.com/shorts/Huug1df6Xq8?si=c9fLdpmypzXom4Co"),
      "Huug1df6Xq8",
    );
    assert.equal(getYoutubeId("https://www.youtube.com/shorts/YDLYVIZwk4M"), "YDLYVIZwk4M");
    assert.equal(getYoutubeId(""), "");
    assert.equal(getYoutubeId("https://example.com/not-youtube"), "");
  });

  it("parses a valid 11-character YouTube ID for every configured video entry", () => {
    for (const video of VIDEOS) {
      assert.match(getYoutubeId(video.url), /^[a-zA-Z0-9_-]{11}$/);
    }
  });
});
