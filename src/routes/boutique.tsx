import { createFileRoute, redirect } from "@tanstack/react-router";

// La boutique globale est retirée : chaque artiste ouvre (ou non) sa boutique sur sa propre page.
export const Route = createFileRoute("/boutique")({
  beforeLoad: () => {
    throw redirect({ to: "/artistes", statusCode: 301 });
  },
});
