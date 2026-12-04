import { describe, expect, it } from "vitest";
import { resolveRedirect } from "../legacy-redirects";
import { isAchievementVisible } from "../paused-features";
import { STATIC_ENTRIES } from "../sitemap-entries";

describe("dedications are paused since 4 December 2026", () => {
  it("sends the page and its old addresses to the radio home with a temporary redirect", () => {
    for (const path of ["/dedicaces", "/dedicaces/", "/dedicace", "/dedication", "/dedications"]) {
      expect(resolveRedirect(path)).toEqual({ target: "/", statusCode: 302 });
    }
  });
  it("keeps permanent redirects for real legacy addresses", () => {
    expect(resolveRedirect("/podcast")).toEqual({ target: "/podcasts", statusCode: 301 });
  });
  it("hides the two dedication badges and no other", () => {
    expect(isAchievementVisible("dedicace_1")).toBe(false);
    expect(isAchievementVisible("dedicace_10")).toBe(false);
    expect(isAchievementVisible("comment_1")).toBe(true);
  });
  it("leaves the page out of the sitemap", () => {
    expect(STATIC_ENTRIES.some((e) => e.path === "/dedicaces")).toBe(false);
  });
});
