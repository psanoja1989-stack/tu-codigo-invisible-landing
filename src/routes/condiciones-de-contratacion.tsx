import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/LegalPage";
import { canonicalUrl, legalIdentity, siteConfig } from "@/lib/site-config";

const title = "Condiciones de contratación | Paola Sanoja";
const description = "Condiciones aplicables a Tu Código Invisible y Tu Código Invisible VIP.";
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
      introduction="Estas condiciones regulan la contratación de Tu Código Invisible y Tu Código Invisible VIP a través de esta web."
      sections={[
        { title: "Prestadora del servicio", body: legalIdentity() },
        {
          title: "Servicios y precios",
          body: "Tu Código Invisible: 88 €. Lectura de Registros Akáshicos a distancia, mapa de 5 capas, informe personalizado en PDF, práctica de integración, preguntas de reflexión y mensaje de oráculo.\nTu Código Invisible VIP: 333 €. Incluye todo lo anterior más 21 días de acompañamiento, con 3 sesiones privadas de 60 minutos, WhatsApp privado y los recursos descritos en la web.\nLos precios son finales.",
        },
        {
          title: "Cómo se contrata",
          body: "1. Rellenas el formulario de reserva.\n2. Haces el Bizum por el importe de la opción elegida y me envías el comprobante por WhatsApp.\n3. Te escribo para confirmar la reserva y enviarte los siguientes pasos. La reserva queda confirmada cuando recibo el pago y te lo confirmo.",
        },
        {
          title: "Prestación del servicio",
          body: "La lectura se realiza a distancia. Al confirmar la reserva te indico los plazos de entrega del informe y, en el VIP, organizamos juntas las fechas de las sesiones.",
        },
        {
          title: "Derecho de desistimiento",
          body:
            "Como consumidora, tienes 14 días naturales desde la contratación para desistir sin necesidad de justificarlo, escribiéndome a " +
            siteConfig.email +
            " o por WhatsApp. Te devolveré el importe por el mismo medio de pago.\nSi me pides expresamente que empiece la lectura o el acompañamiento antes de que terminen esos 14 días, y el servicio se completa, pierdes el derecho de desistimiento. Si desistes con el servicio ya iniciado, se descontará la parte proporcional ya prestada.",
        },
        {
          title: "Naturaleza del servicio",
          body: "Las lecturas y el acompañamiento son herramientas de autoconocimiento y desarrollo personal. No sustituyen la atención médica, psicológica o psiquiátrica, ni el asesoramiento legal o financiero. Las decisiones que tomes a partir de ellas son tuyas.",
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
