import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { toast } from "@/lib/toast";
import { useLang } from "@/lib/i18n";
import { ShoppingBag, ChevronDown, ChevronUp } from "lucide-react";
import { ArtistShopManager } from "@/components/artist/ArtistShopManager";

const TXT = {
  fr: {
    title: "Ma boutique d'artiste",
    open: "Ma boutique est ouverte",
    closed: "Ma boutique est fermée",
    hintOpen: "Les visiteurs voient tes objets (vinyles, merch, billets…) sur ta page.",
    hintClosed: "Personne ne voit ta boutique. Ouvre-la quand tu veux.",
    toggleAria: "Ouvrir ou fermer ma boutique",
    manage: "Gérer mes objets",
    hide: "Masquer la gestion",
    openedToast: "Boutique ouverte",
    closedToast: "Boutique fermée",
  },
  en: {
    title: "My artist shop",
    open: "My shop is open",
    closed: "My shop is closed",
    hintOpen: "Visitors see your items (vinyls, merch, tickets…) on your page.",
    hintClosed: "Nobody sees your shop. Open it whenever you like.",
    toggleAria: "Open or close my shop",
    manage: "Manage my items",
    hide: "Hide management",
    openedToast: "Shop opened",
    closedToast: "Shop closed",
  },
} as const;

/** Commandes réservées au propriétaire : ouvrir/fermer sa boutique et gérer ses objets depuis sa page. */
export function ShopOwnerControls({ userId, pseudo, enabled }: { userId: string; pseudo: string; enabled: boolean }) {
  const { lang } = useLang();
  const T = TXT[lang === "en" ? "en" : "fr"];
  const qc = useQueryClient();
  const [on, setOn] = useState(enabled);
  const [saving, setSaving] = useState(false);
  const [manage, setManage] = useState(false);

  async function toggle(v: boolean) {
    setSaving(true);
    setOn(v);
    const { error } = await supabase.from("profiles").update({ show_shop_section: v } as any).eq("id", userId);
    setSaving(false);
    if (error) {
      setOn(!v);
      toast.error(error.message);
      return;
    }
    toast.success(v ? T.openedToast : T.closedToast);
    qc.invalidateQueries({ queryKey: ["profile", pseudo] });
    qc.invalidateQueries({ queryKey: ["profile", userId] });
  }

  return (
    <section className="card-brut space-y-3 p-4" data-testid="shop-owner-controls">
      <h2 className="flex items-center gap-2 text-sm font-black uppercase tracking-wide">
        <ShoppingBag className="size-4 text-primary" /> {T.title}
      </h2>
      <label className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-2 border-border p-2">
        <span className="min-w-0">
          <span className="block text-sm font-black">{on ? T.open : T.closed}</span>
          <span className="block text-xs text-muted-foreground">{on ? T.hintOpen : T.hintClosed}</span>
        </span>
        <Switch checked={on} disabled={saving} onCheckedChange={toggle} aria-label={T.toggleAria} className="shrink-0" />
      </label>
      {on && (
        <Button type="button" variant="outline" size="sm" onClick={() => setManage((m) => !m)} className="gap-1.5">
          {manage ? <ChevronUp className="size-4" /> : <ChevronDown className="size-4" />}
          {manage ? T.hide : T.manage}
        </Button>
      )}
      {on && manage && <ArtistShopManager artistId={userId} />}
    </section>
  );
}
