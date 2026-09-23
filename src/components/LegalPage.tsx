import { Link } from "@tanstack/react-router";
import logoDark from "@/assets/trimmed-logo-paola-oscuro.png.asset.json";

type LegalSection = { title: string; body: string };

export function LegalPage({ title, introduction, sections }: { title: string; introduction: string; sections: LegalSection[] }) {
  return (
    <div className="min-h-dvh bg-background">
      <header className="border-b border-taupe/40 px-5 py-4 sm:px-8">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <Link to="/" aria-label="Volver a Tu Código Invisible"><img src={logoDark.url} alt="Paola Sanoja" className="h-14 w-28 object-contain object-left" /></Link>
          <Link to="/" className="text-sm font-semibold uppercase underline decoration-taupe underline-offset-4">Volver</Link>
        </div>
      </header>
      <main className="px-5 py-16 sm:px-8 sm:py-24">
        <article className="mx-auto max-w-3xl">
          <p className="text-xs font-semibold uppercase text-primary">Información legal</p>
          <h1 className="mt-4 text-5xl text-primary sm:text-7xl">{title}</h1>
          <p className="mt-8 text-lg">{introduction}</p>
          <div className="mt-12 border-t border-taupe/50">
            {sections.map((section) => (
              <section key={section.title} className="border-b border-taupe/50 py-8">
                <h2 className="text-2xl text-primary">{section.title}</h2>
                <p className="mt-4 whitespace-pre-line">{section.body}</p>
              </section>
            ))}
          </div>
          <aside className="mt-10 border-l-2 border-primary bg-rose-cream p-5">
            <p className="font-semibold">Documento pendiente de completar</p>
            <p className="mt-2 text-sm">Esta página identifica de forma transparente la información legal que Paola debe facilitar antes de aceptar reservas reales.</p>
          </aside>
        </article>
      </main>
    </div>
  );
}