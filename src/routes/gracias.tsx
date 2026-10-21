import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { canonicalUrl, siteConfig, whatsappUrl } from "@/lib/site-config";

const title = "Solicitud enviada | Tu Código Invisible";
const description = "Siguientes pasos para confirmar tu reserva con Paola Sanoja.";
export const Route = createFileRoute("/gracias")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/gracias") }],
  }),
  component: Page,
});

function Page() {
  const product = siteConfig.products.base;
  return (
    <main className="grid min-h-dvh place-items-center bg-blush px-5 py-16">
      <div className="max-w-2xl rounded-[1.75rem] bg-ivory p-8 sm:p-12">
        <p className="eyebrow text-primary">Solicitud enviada</p>
        <h1 className="mt-4 text-5xl text-primary">YA ESTÁS UN PASO MÁS CERCA.</h1>
        <p className="mt-8">
          Si has enviado el formulario sin JavaScript, haz el Bizum de {product.price} a:
        </p>
        <p className="mt-4 font-display text-3xl text-primary">{siteConfig.bizumDisplay}</p>
        <p className="mt-8">
          Envíame por WhatsApp el comprobante, tu nombre completo y tu fecha de nacimiento.
        </p>
        <Button asChild className="mt-6">
          <a href={whatsappUrl("base")}>Enviar comprobante</a>
        </Button>
        <Link to="/" className="mt-8 block underline decoration-taupe underline-offset-4">
          Volver a la landing
        </Link>
      </div>
    </main>
  );
}
