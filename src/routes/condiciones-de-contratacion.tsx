import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/LegalPage";
import { canonicalUrl, legalIdentity, siteConfig } from "@/lib/site-config";

const title = "Condiciones de contratación | Paola Sanoja";
const description = "Condiciones aplicables a Tu Código Invisible.";
export const Route = createFileRoute("/condiciones-de-contratacion")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/condiciones-de-contratacion") }],
  }),
  component: Page,
});
function Page() {
  return (
    <LegalPage
      title="Condiciones de contratación"
      introduction="Estas condiciones regulan la contratación de Tu Código Invisible a través de esta web."
      sections={[
        { title: "Prestadora del servicio", body: legalIdentity() },
        {
          title: "Servicios y precios",
          body: "Tu Código Invisible: 66 €. Incluye una conversación previa a la lectura, la lectura personalizada de Registros Akáshicos a distancia, la exploración de tus cinco capas, un informe PDF personalizado, preguntas de autoconocimiento, una práctica simbólica de integración, un mensaje de oráculo y un encuentro privado de integración de 30 minutos por videollamada.\nEl precio es final.",
        },
        {
          title: "Cómo se contrata",
          body: "1. Rellenas el formulario de reserva.\n2. Haces el Bizum de 66 € y me envías el comprobante por WhatsApp.\n3. Te escribo para confirmar la reserva y enviarte los siguientes pasos. La reserva queda confirmada cuando recibo el pago y te lo confirmo.",
        },
        {
          title: "Prestación del servicio",
          body: "1. Conversación previa: antes de la lectura hablamos por videollamada, llamada o WhatsApp, según te venga mejor.\n2. Lectura: la realizo a distancia; no necesitas estar conectada.\n3. Informe: lo recibes en PDF en un plazo estimado de 7 días hábiles después de la lectura.\n4. Integración: nos encontramos 30 minutos por videollamada en la fecha que acordemos.",
        },
        {
          title: "Derecho de desistimiento",
          body:
            "Como consumidora, tienes 14 días naturales desde la contratación para desistir sin necesidad de justificarlo, escribiéndome a " +
            siteConfig.email +
            " o por WhatsApp. Te devolveré el importe por el mismo medio de pago.\nSi me pides expresamente que empiece el proceso antes de que terminen esos 14 días, y el servicio se completa, pierdes el derecho de desistimiento. Si desistes con el servicio ya iniciado, se descontará la parte proporcional ya prestada.",
        },
        {
          title: "Naturaleza del servicio",
          body: "Las lecturas y los encuentros son herramientas de autoconocimiento y desarrollo personal. No sustituyen la atención médica, psicológica o psiquiátrica, ni el asesoramiento legal o financiero. Las decisiones que tomes a partir de ellas son tuyas.",
        },
        {
          title: "Legislación aplicable",
          body:
            "Estas condiciones se rigen por la legislación española. Si tienes cualquier duda o reclamación, escríbeme a " +
            siteConfig.email +
            " y lo resolveremos.",
        },
      ]}
    />
  );
}
