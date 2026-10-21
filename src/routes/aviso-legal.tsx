import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/LegalPage";
import { canonicalUrl, legalIdentity } from "@/lib/site-config";

const title = "Aviso legal | Paola Sanoja";
const description = "Información legal del sitio web de Paola Sanoja.";
export const Route = createFileRoute("/aviso-legal")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/aviso-legal") }],
  }),
  component: Page,
});
function Page() {
  return (
    <LegalPage
      title="Aviso legal"
      introduction="En cumplimiento de la Ley 34/2002, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE), estos son los datos de la titular de esta web."
      sections={[
        { title: "Titular del sitio", body: legalIdentity() },
        {
          title: "Actividad",
          body: "Lecturas personalizadas de Registros Akáshicos a distancia y encuentros de integración para el autoconocimiento. Son servicios de desarrollo personal: no sustituyen el diagnóstico ni el tratamiento médico, psicológico o psiquiátrico, ni el asesoramiento legal o financiero.",
        },
        {
          title: "Condiciones de uso",
          body: "El acceso a esta web es libre y gratuito. Al usarla te comprometes a hacerlo de forma lícita y a no dañar su funcionamiento. La contratación de los servicios se rige por las Condiciones de contratación.",
        },
        {
          title: "Propiedad intelectual",
          body: "Los textos, imágenes, logotipos y diseño de esta web pertenecen a su titular o se usan con autorización. No está permitida su reproducción, distribución o modificación sin consentimiento expreso.",
        },
        {
          title: "Responsabilidad",
          body: "La titular procura que la información de la web sea correcta y esté actualizada, pero no se hace responsable del mal uso que se haga de sus contenidos ni de las decisiones que cada persona tome a partir de ellos.",
        },
        {
          title: "Legislación aplicable",
          body: "Este aviso legal se rige por la legislación española.",
        },
      ]}
    />
  );
}
