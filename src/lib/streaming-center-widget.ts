/** Module « Musique à la demande et dédicace » de l'hébergeur radio (Streaming Center). */
const BASE = "https://indi-radio.indi-art-culture.com:2170";

export const REQUEST_WIDGET_CSS_URL = `${BASE}/media/static/css/request_track_widget/request_widget.css`;
export const REQUEST_WIDGET_JS_URL = `${BASE}/media/static/js/request_track_widget/request_widget.js`;

/** Attributs fournis par l'hébergeur ; seule la langue suit celle de l'application. */
const ATTRIBUTES: Record<string, string> = {
  "api-base": `${BASE}/api/v2`,
  "server-id": "1",
  "ip-timeout": "86400000",
  "track-timeout": "43200000",
  bgcolor: "#0c0303",
  bgopacity: "1",
  tracks_num: "20",
  track_width: "180",
  track_image_default: `${BASE}/media/tracks/default_track_img.png`,
  meta_font_size: "14",
  meta_font_style: "normal",
  meta_font_color: "#dbce3d",
  meta_opacity: "1",
  button_color: "#e9d135",
  button_color_active: "#eac02a",
  button_font_color: "#1b1b13",
  button_font_size: "14",
  ordering: "1",
  allow_person_and_message: "true",
  modal_background_color: "#0c0303",
  modal_font_color: "#e6df1e",
  modal_background_opacity: "1",
};

export function requestWidgetLang(lang: string): "fr" | "en" {
  return lang === "en" ? "en" : "fr";
}

/** HTML que le script Vue de l'hébergeur lit sur `.sc-track-request-widget`. */
export function requestWidgetHtml(lang: string): string {
  const attrs = Object.entries({ lang: requestWidgetLang(lang), ...ATTRIBUTES })
    .map(([k, v]) => `${k}="${v}"`)
    .join(" ");
  return `<div class="sc-track-request-widget"><div is="track-request-widget" ${attrs}></div></div>`;
}
