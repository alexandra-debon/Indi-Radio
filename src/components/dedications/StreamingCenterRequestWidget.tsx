import { useEffect, useRef, useState } from "react";
import { useLang, useT } from "@/lib/i18n";
import {
  REQUEST_WIDGET_CSS_URL,
  REQUEST_WIDGET_JS_URL,
  requestWidgetHtml,
} from "@/lib/streaming-center-widget";

let scriptQueue: Promise<void> = Promise.resolve();

type VueHost = Element & { __vue__?: { $destroy?: () => void } };

/**
 * Module « Musique à la demande et dédicace » de l'hébergeur radio.
 * Le script Vue se monte une seule fois, à son chargement, sur `.sc-track-request-widget` :
 * le balisage est donc injecté côté navigateur uniquement et le script recréé à chaque montage.
 */
export function StreamingCenterRequestWidget() {
  const t = useT();
  const { lang } = useLang();
  const hostRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let cancelled = false;
    let script: HTMLScriptElement | null = null;
    setStatus("loading");

    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.type = "text/css";
    link.href = REQUEST_WIDGET_CSS_URL;
    document.head.appendChild(link);

    // Un script retiré du document s'exécute quand même une fois téléchargé : on attend donc la fin
    // du précédent avant d'injecter le balisage, pour qu'un seul script monte le widget.
    scriptQueue = scriptQueue.then(
      () =>
        new Promise<void>((resolve) => {
          if (cancelled) return resolve();
          host.innerHTML = requestWidgetHtml(lang);
          script = document.createElement("script");
          script.type = "text/javascript";
          script.src = REQUEST_WIDGET_JS_URL;
          script.onload = () => {
            if (!cancelled) setStatus("ready");
            resolve();
          };
          script.onerror = () => {
            if (!cancelled) setStatus("error");
            resolve();
          };
          document.body.appendChild(script);
        }),
    );

    return () => {
      cancelled = true;
      script?.remove();
      link.remove();
      host.querySelectorAll("*").forEach((el) => (el as VueHost).__vue__?.$destroy?.());
      host.innerHTML = "";
    };
  }, [lang]);

  return (
    <section className="sc-request-host overflow-hidden rounded-md border border-border bg-[#0c0303]">
      {status === "loading" && (
        <p className="p-4 text-center text-sm text-muted-foreground">{t("page.dedications.loading")}</p>
      )}
      {status === "error" && (
        <p role="alert" className="p-4 text-center text-sm text-muted-foreground">{t("page.dedications.loadError")}</p>
      )}
      <div ref={hostRef} />
    </section>
  );
}
