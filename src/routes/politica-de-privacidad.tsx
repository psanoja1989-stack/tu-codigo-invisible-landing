import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/LegalPage";
import { canonicalUrl, legalIdentity, siteConfig } from "@/lib/site-config";

const title = "Política de privacidad | Paola Sanoja";
const description = "Información sobre el tratamiento de datos de las solicitudes de reserva.";
export const Route = createFileRoute("/politica-de-privacidad")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/politica-de-privacidad") }],
  }),
  component: Page,
});
function Page() {
  return (
    <LegalPage
      title="Política de privacidad"
      introduction="Aquí te explico qué datos recojo a través del formulario de reserva, para qué los uso y qué derechos tienes, conforme al Reglamento General de Protección de Datos (RGPD) y la Ley Orgánica 3/2018 (LOPDGDD)."
      sections={[
        { title: "Responsable del tratamiento", body: legalIdentity() },
        {
          title: "Qué datos recojo",
          body: "Nombre y apellidos, email, número de WhatsApp, la modalidad reservada, lo que quieres entender o mirar en este momento y, si lo indicas, cómo me conociste. Después, por WhatsApp, te pediré tu fecha de nacimiento para preparar la lectura.",
        },
        {
          title: "Para qué los uso",
          body: "Para gestionar tu solicitud de reserva, confirmar el pago, organizar la conversación previa y la videollamada de integración, preparar y realizar tu lectura y comunicarme contigo sobre el servicio. No uso tus datos para enviarte publicidad ni los cedo a terceros con fines comerciales.",
        },
        {
          title: "Base legal",
          body: "La aplicación de medidas precontractuales y la ejecución del servicio que solicitas (art. 6.1.b RGPD). La información que compartes sobre tu momento personal la tratas voluntariamente para que pueda realizar la lectura, y puedes retirarla cuando quieras.",
        },
        {
          title: "Cuánto tiempo los conservo",
          body: "Mientras dure la relación y, después, durante los plazos que exija la ley (por ejemplo, obligaciones fiscales). Si no llegas a contratar, elimino tu solicitud en un plazo razonable.",
        },
        {
          title: "Quién más puede acceder",
          body: "Netlify, Inc., proveedor que aloja la web y recibe el formulario, actúa como encargado del tratamiento. Sus servidores pueden estar en Estados Unidos; las transferencias se amparan en el Marco de Privacidad de Datos UE-EE. UU. y en cláusulas contractuales tipo. Cuando me escribes por WhatsApp, esa conversación se rige también por la política de privacidad de WhatsApp (Meta). Para la videollamada de integración usaremos la plataforma que acordemos, que tratará los datos necesarios para la llamada según su propia política.",
        },
        {
          title: "Tus derechos",
          body:
            "Puedes pedir acceso, rectificación, supresión, oposición, limitación del tratamiento y portabilidad de tus datos escribiendo a " +
            siteConfig.email +
            ". Si consideras que no se han atendido correctamente, puedes reclamar ante la Agencia Española de Protección de Datos (www.aepd.es).",
        },
      ]}
    />
  );
}
