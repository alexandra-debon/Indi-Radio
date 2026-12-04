import { describe, expect, it } from "vitest";
import { resolveLegacyRedirect } from "../legacy-redirects";
import { STATIC_ENTRIES } from "../sitemap-entries";
import { requestWidgetHtml } from "../streaming-center-widget";

describe("dedications are back since 4 December 2026, through the radio host's request module", () => {
  it("serves the page itself and sends its old addresses to it permanently", () => {
    expect(resolveLegacyRedirect("/dedicaces")).toBeNull();
    for (const path of ["/dedicace", "/dedication", "/dedications"]) {
      expect(resolveLegacyRedirect(path)).toBe("/dedicaces");
    }
  });
  it("lists the page in the sitemap", () => {
    expect(STATIC_ENTRIES.some((e) => e.path === "/dedicaces")).toBe(true);
  });
  it("makes the request module follow the app language", () => {
    expect(requestWidgetHtml("fr")).toContain('lang="fr"');
    expect(requestWidgetHtml("en")).toContain('lang="en"');
  });
  it("keeps the readable dark request window and the name and message fields", () => {
    const html = requestWidgetHtml("fr");
    expect(html).toContain('modal_background_color="#0c0303"');
    expect(html).toContain('allow_person_and_message="true"');
    expect(html).toContain('server-id="1"');
  });
});
