import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/LegalPage";
import { canonicalUrl } from "@/lib/site-config";

const title = "Política de cookies | Paola Sanoja";
const description = "Información sobre el uso de cookies en la web de Paola Sanoja.";
export const Route = createFileRoute("/politica-de-cookies")({ head: () => ({ meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }], links: [{ rel: "canonical", href: canonicalUrl("/politica-de-cookies") }] }), component: Page });
function Page() { return <LegalPage title="Política de cookies" introduction="Esta versión de la web no incorpora analítica, píxeles publicitarios ni cookies no esenciales añadidas por Paola." sections={[{ title: "Cookies técnicas", body: "El proveedor de alojamiento puede utilizar funciones técnicas imprescindibles para servir y proteger la web. La información definitiva debe revisarse después del despliegue." }, { title: "Analítica y publicidad", body: "No se han incorporado herramientas de analítica ni publicidad en este proyecto. Si se añaden en el futuro, deberá actualizarse esta política e implementarse el consentimiento correspondiente." }]} />; }