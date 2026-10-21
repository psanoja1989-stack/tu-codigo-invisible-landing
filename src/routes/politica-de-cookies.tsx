import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/LegalPage";
import { canonicalUrl } from "@/lib/site-config";

const title = "Política de cookies | Paola Sanoja";
const description = "Información sobre el uso de cookies en la web de Paola Sanoja.";
export const Route = createFileRoute("/politica-de-cookies")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/politica-de-cookies") }],
  }),
  component: Page,
});
function Page() {
  return (
    <LegalPage
      title="Política de cookies"
      introduction="Esta web no utiliza cookies de analítica, publicidad ni seguimiento."
      sections={[
        {
          title: "Qué cookies usa esta web",
          body: "Ninguna propia con fines analíticos o publicitarios. No hay píxeles de redes sociales ni herramientas de medición. Por eso no te pedimos que aceptes cookies al entrar.",
        },
        {
          title: "Servicios de terceros",
          body: "La web se aloja en Netlify, que puede procesar datos técnicos como tu dirección IP para mostrarte la página, pero no instala cookies de seguimiento a través de esta web. Las tipografías se sirven desde la propia web, sin recurrir a servicios externos.",
        },
        {
          title: "Cambios",
          body: "Si en el futuro se añade alguna herramienta que use cookies no necesarias, se actualizará esta política y se te pedirá tu consentimiento antes de activarla.",
        },
      ]}
    />
  );
}
