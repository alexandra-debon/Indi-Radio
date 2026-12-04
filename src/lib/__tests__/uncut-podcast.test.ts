import { describe, expect, it } from "vitest";
import { findInAppEpisode, inAppEpisodesForShow, JOVANNA_EPISODE, podcastStatsUrl, UNCUT_EPISODE, uncutListeningUrl } from "../jovanna-podcast";

describe("UnCuT by InDi, episode 1", () => {
  it("counts online plays on the show's own Netlify counter (/e/2/)", () => {
    expect(UNCUT_EPISODE.statsShowId).toBe("2");
    expect(podcastStatsUrl(UNCUT_EPISODE)).toBe(
      "https://podcast-indi-art-culture.netlify.app/e/2/aHR0cHM6Ly9pbmRpLXJhZGlvLmluZGktYXJ0LWN1bHR1cmUuY29tOjIxNzAvbWVkaWEvcG9kY2FzdHMvU2VydmVyXzEvdW5jdXQtYnktaW5kaS1tZWxvZHktYWxleC1wYXRyaWNrL0lmLUFmdGVyLU1pZG5pZ2h0LUludGVydmlldy1SYWRpby0yNTZrLm1wMw.mp3?app=hub",
    );
  });
  it("is registered for in-app and offline listening", () => {
    expect(findInAppEpisode("uncut-by-indi-01")).toBe(UNCUT_EPISODE);
    expect(UNCUT_EPISODE.audioType).toBe("audio/mpeg");
    expect(UNCUT_EPISODE.publishedAt).toBe("2026-11-26");
  });
  it("is linked to the radio show « UnCuT by InDi » and not to Jovanna's show", () => {
    expect(inAppEpisodesForShow("UnCuT by InDi ")).toEqual([UNCUT_EPISODE]);
    expect(inAppEpisodesForShow("C'était mieux demain")).toEqual([JOVANNA_EPISODE]);
  });
  it("sends French and English listeners to the Podcasts page", () => {
    expect(uncutListeningUrl("fr")).toBe("https://www.radio.indi-art-culture.com/podcasts");
    expect(uncutListeningUrl("en")).toBe("https://www.radio.indi-art-culture.com/podcasts?hl=en");
  });
});
