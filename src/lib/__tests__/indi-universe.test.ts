import { describe, expect, it } from "vitest";
import { SUBSCRIBE_URL } from "@/components/magazines/FeaturedIssue";
import {
  UNIVERSE_MAGAZINE_URL,
  UNIVERSE_PRICING_URL,
  UNIVERSE_RADIO_URL,
  UNIVERSE_URL,
} from "@/lib/indi-universe";

describe("liens vers le site principal", () => {
  it("pointe vers les adresses demandées", () => {
    expect(UNIVERSE_URL).toBe("https://www.indi-art-culture.com");
    expect(UNIVERSE_MAGAZINE_URL).toBe("https://www.indi-art-culture.com/magazine");
    expect(UNIVERSE_RADIO_URL).toBe("https://www.indi-art-culture.com/radio");
    expect(UNIVERSE_PRICING_URL).toBe("https://www.indi-art-culture.com/offres-et-tarifs");
  });

  it("envoie les boutons généraux du magazine vers la page des magazines", () => {
    expect(SUBSCRIBE_URL).toBe("https://www.indi-art-culture.com/magazine");
  });
});
