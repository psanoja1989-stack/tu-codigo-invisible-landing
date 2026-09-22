import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/LegalPage";
import { canonicalUrl } from "@/lib/site-config";

const title = "Aviso legal | Paola Sanoja";
const description = "Información legal del sitio web de Paola Sanoja.";
export const Route = createFileRoute("/aviso-legal")({ head: () => ({ meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }], links: [{ rel: "canonical", href: canonicalUrl("/aviso-legal") }] }), component: Page });
function Page() { return <LegalPage title="Aviso legal" introduction="Este documento debe completarse antes de publicar la web y recibir reservas reales." sections={[{ title: "Titular del sitio", body: "Nombre legal: Paola Andrea Sanoja Valbuena\nNIF/NIE: [PENDIENTE]\nDomicilio: [PENDIENTE]\nEmail legal: [PENDIENTE]" }, { title: "Actividad", body: "Descripción e identificación legal de la actividad: [PENDIENTE DE VALIDACIÓN LEGAL]." }, { title: "Propiedad intelectual", body: "Condiciones de uso, propiedad intelectual y responsabilidades: [PENDIENTE DE REDACCIÓN Y VALIDACIÓN LEGAL]." }]} />; }