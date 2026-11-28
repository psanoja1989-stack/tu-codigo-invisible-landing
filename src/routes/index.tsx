import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { Menu, X } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { BookingForm } from "@/components/BookingForm";
import { cn } from "@/lib/utils";
import { canonicalUrl, siteConfig, whatsappContactUrl } from "@/lib/site-config";
import { images } from "@/lib/images";

const { heroImage, imagineImage, paolaImage, logoLight, logoDark } = images;

const title = "Tu Código Invisible · Lectura de Registros Akáshicos | Paola Sanoja";
const description =
  "Has escuchado tantas voces que quizá has olvidado la tuya. Una experiencia de Registros Akáshicos para explorar tu historia, comprender patrones que se repiten y encontrar nuevas perspectivas sobre quién eres.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: canonicalUrl("/") },
      { property: "og:image", content: canonicalUrl("/images/og-tucodigoinvisible.jpg") },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: canonicalUrl("/images/og-tucodigoinvisible.jpg") },
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/") }],
  }),
  component: Index,
});

const layers = [
  ["01", "EL ORIGEN", "¿Desde cuándo crees eso que crees sobre ti?"],
  ["02", "EL CONTRATO", "¿Cuántos «debería» sigues obedeciendo sin preguntarte si son tuyos?"],
  ["03", "EL BLOQUEO", "¿Qué puede estar frenando eso que tantas ganas tienes de vivir?"],
  ["04", "EL DON", "¿Y si llevas toda la vida quitándole importancia a algo extraordinario de ti?"],
  [
    "05",
    "LA DIRECCIÓN",
    "¿Qué nuevas posibilidades aparecen cuando empiezas a mirar más allá de lo conocido?",
  ],
] as const;

const imagine = [
  "Reconocer por qué sigues repitiendo ciertas historias y empezar a contemplar otras posibilidades.",
  "Encontrar palabras para eso que llevabas tiempo sintiendo y no sabías cómo explicar.",
  "Descubrir capacidades y facetas de ti que apenas habías explorado.",
  "Mirar esa decisión que llevas meses posponiendo desde una perspectiva diferente.",
  "Y sentir que, por una vez, no necesitas otra opinión para empezar a escuchar la tuya.",
] as const;

const forYou = [
  "Te has acostumbrado a atender a todos menos a ti y quieres empezar a darte más protagonismo.",
  "Hay algo que deseas hacer, pero entre dudas y el qué dirán nunca terminas de decidirte.",
  "Te gustaría comprender por qué determinadas situaciones o patrones se repiten.",
  "Sientes curiosidad por descubrir tus dones, tus aprendizajes y las distintas facetas de ti.",
  "Lo espiritual te llama, pero no te sirven las respuestas de manual.",
] as const;

const experienceSteps = [
  [
    "01",
    "ME CUENTAS TU MOMENTO",
    "Antes de abrir tus Registros hablamos con calma: me cuentas qué estás viviendo y qué deseas explorar. Por videollamada, llamada o WhatsApp, como te venga mejor.",
  ],
  [
    "02",
    "REALIZO TU LECTURA",
    "Abro tus Registros Akáshicos y realizo la canalización a distancia. No necesitas estar conectada durante el proceso.",
  ],
  [
    "03",
    "RECIBES TU CÓDIGO",
    "Un informe PDF personalizado con tus cinco capas, preguntas de reflexión, una práctica simbólica y un mensaje de oráculo. Lo recibes en un plazo estimado de 7 días hábiles después de la lectura.",
  ],
  [
    "04",
    "LO INTEGRAMOS JUNTAS",
    "Nos encontramos durante 30 minutos por videollamada para conversar sobre lo que te haya resonado y cómo puedes llevarlo a tu vida real.",
  ],
] as const;

const includes = [
  "Lectura personalizada de Registros Akáshicos.",
  "Conversación previa a tu lectura.",
  "Exploración de tus cinco capas.",
  "Informe PDF personalizado.",
  "Preguntas de autoconocimiento.",
  "Práctica simbólica de integración.",
  "Mensaje de oráculo.",
  "Encuentro privado de integración de 30 minutos.",
] as const;

const faqs = [
  [
    "¿Qué son los Registros Akáshicos?",
    "Una práctica espiritual que los concibe como una memoria del alma. A través de la canalización realizo una interpretación personalizada. No es un método científicamente verificado para conocer hechos sobre tu vida.",
  ],
  [
    "¿Tengo que estar presente durante la lectura?",
    "No. La realizo a distancia y después recibes tu informe. Nos encontramos posteriormente para la integración.",
  ],
  [
    "¿Me dirás qué camino elegir?",
    "No. La lectura ofrece perspectivas para reflexionar. Las decisiones siguen siendo tuyas.",
  ],
  [
    "¿Cómo reservo?",
    "Rellenas el formulario, realizas el Bizum y me envías el comprobante por WhatsApp. Después yo misma te escribo para confirmar la reserva y enviarte los siguientes pasos.",
  ],
] as const;

const bookingSteps = [
  "Rellenas el formulario con tus datos.",
  "Realizas el Bizum de 66 € y me envías el comprobante por WhatsApp.",
  "Yo misma te escribo para confirmar tu reserva y enviarte los siguientes pasos.",
] as const;

const navLinks = [
  ["El método", "#metodo"],
  ["La experiencia", "#experiencia"],
] as const;

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const solid = scrolled || menuOpen;
  return (
    <div className="bg-background text-foreground">
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${solid ? "border-b border-lavender/60 bg-white/95 text-plum backdrop-blur-sm" : "text-ivory"}`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
          <a
            href="#inicio"
            aria-label="Paola Sanoja, inicio"
            className="relative z-10 block h-14 w-28"
          >
            <img
              src={(solid ? logoDark : logoLight).url}
              alt="Paola Sanoja"
              className="h-full w-full object-contain"
            />
          </a>
          <nav aria-label="Navegación principal" className="hidden items-center gap-8 md:flex">
            {navLinks.map(([label, href]) => (
              <a key={href} href={href} className="eyebrow hover:opacity-70">
                {label}
              </a>
            ))}
            <Button asChild variant={scrolled ? "plum" : "onDark"}>
              <a href="#oferta">Reservar</a>
            </Button>
          </nav>
          <div className="flex items-center gap-2 md:hidden">
            <Button asChild size="sm" variant={solid ? "plum" : "onDark"}>
              <a href="#oferta">Reservar</a>
            </Button>
            <button
              type="button"
              aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
              className="grid size-11 place-items-center"
            >
              {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav
            aria-label="Navegación móvil"
            className="border-t border-lavender/60 bg-white px-5 py-5 md:hidden"
          >
            {[...navLinks, ["Reservar", "#oferta"] as const].map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="block min-h-11 py-2 font-display text-3xl text-plum"
              >
                {label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main>
        {/* 1 · HERO */}
        <section
          id="inicio"
          className="relative overflow-hidden bg-ink text-ivory sm:min-h-[720px] lg:min-h-[780px]"
        >
          <div className="absolute inset-0">
            <img
              src={heroImage.url}
              alt="Mujer con velo ciruela y halo dorado, con los ojos cerrados"
              fetchPriority="high"
              className="h-full w-full object-cover object-[88%_top] sm:object-[72%_center]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-ink/35 from-0% via-ink/30 via-40% to-ink/85 to-100% sm:bg-gradient-to-r sm:from-ink/90 sm:via-ink/35 sm:via-50% sm:to-transparent sm:to-100%"
            />
          </div>
          <div className="relative mx-auto flex max-w-7xl px-5 pb-14 pt-28 sm:min-h-[720px] sm:items-center sm:px-8 sm:pb-12 sm:pt-20 lg:min-h-[780px] lg:px-12">
            <div className="max-w-[36rem] [text-shadow:0_1px_14px_oklch(0.203_0.087_306.3/0.55)] sm:[text-shadow:none]">
              <p className="eyebrow text-gold">Lectura personalizada de Registros Akáshicos</p>
              <h1 className="mt-4 text-[3.25rem] leading-[0.92] sm:text-[4.25rem] lg:text-[5.25rem]">
                TU CÓDIGO
                <br />
                <em>INVISIBLE</em>
              </h1>
              <p className="mt-7 max-w-md font-display text-[1.75rem] leading-[1.12] sm:text-[2.125rem]">
                Has escuchado tantas voces que quizá has olvidado la tuya.
              </p>
              <div className="mt-6 max-w-[20rem] space-y-3 text-base leading-relaxed text-ivory/90 sm:max-w-md sm:text-lg">
                <p>
                  Te dicen qué hacer, qué es lo correcto, cuándo es el momento y hasta cómo deberías
                  sentirte.
                </p>
                <p>
                  Y tú, entre tantas opiniones y expectativas, vas dejando lo que quieres para
                  después.
                </p>
              </div>
              <Button asChild variant="light" size="lg" className="mt-8 w-full sm:w-auto">
                <a href="#oferta">Quiero descubrir mi código</a>
              </Button>
            </div>
          </div>
        </section>

        {/* 1b · CONTINUACIÓN DEL HERO */}
        <Section id="descubre" className="text-center">
          <div className="mx-auto max-w-2xl">
            <p className="text-lg leading-relaxed sm:text-xl">
              Pero ¿qué hay de tus deseos? ¿De tus dones? ¿De esas decisiones que llevan tiempo
              rondándote la cabeza?
            </p>
            <p className="mt-8 font-display text-[2rem] leading-[1.08] text-primary text-balance sm:text-[2.75rem]">
              Hay mucho más de ti de lo que siempre te han contado.
              <span className="hand mt-3 block text-[2.25rem] text-plum sm:text-[2.75rem]">
                ¿Te atreves a descubrirlo?
              </span>
            </p>
            <p className="mx-auto mt-8 max-w-xl text-base leading-relaxed sm:text-lg">
              Tu Código Invisible es una experiencia de Registros Akáshicos para explorar tu
              historia, comprender patrones que se repiten y encontrar nuevas perspectivas sobre
              quién eres y hacia dónde quieres ir.
            </p>
            <p className="mt-8 font-display text-[1.5rem] italic leading-snug text-balance sm:text-[1.875rem]">
              Porque tu vida no necesita más instrucciones. Necesita más de ti.
            </p>
          </div>
        </Section>

        {/* 2 · DESEO */}
        <Section id="deseo" className="bg-blush">
          <div className="mx-auto max-w-3xl">
            <h2 className="section-title text-primary">HAY UNA VIDA QUE QUIERES.</h2>
            <div className="mt-8 space-y-5 font-display text-[1.5rem] leading-[1.25] sm:text-[1.875rem]">
              <p>
                Una en la que puedas <em className="text-plum">elegir sin pedir permiso</em>,
                atreverte a probar lo que te ilusiona y dejar de ponerte siempre en último lugar.
              </p>
              <p>
                Pero ahí están <em className="text-plum">los «deberías»</em>, las expectativas, los
                consejos que nadie pidió y esas historias que llevas tanto tiempo repitiendo que ya
                parecen parte de ti.
              </p>
              <p>
                Y entre tanto ruido, lo que tú quieres{" "}
                <em className="text-plum">se va quedando bajito</em>.
              </p>
            </div>
            <p className="mt-10 border-t border-primary/25 pt-8 font-display text-[1.75rem] leading-[1.15] text-primary text-balance sm:text-[2.125rem]">
              ¿Y si empiezas a cuestionar todo eso que siempre has dado por hecho?
            </p>
          </div>
        </Section>

        {/* 3 · EL MÉTODO */}
        <Section id="metodo">
          <div className={wide}>
            <div className="max-w-3xl">
              <h2 className="section-title text-primary">TU CÓDIGO INVISIBLE NO ES QUIÉN ERES.</h2>
              <div className="mt-7 space-y-4 text-lg leading-relaxed">
                <p>
                  Es una invitación a descubrir qué puede estar influyendo en cómo te ves, cómo
                  decides y cómo vives.
                </p>
                <p>
                  A través de una lectura canalizada de Registros Akáshicos exploramos cinco capas
                  de tu historia.
                </p>
              </div>
            </div>

            <h3 className="mt-14 flex items-center gap-4 font-sans text-sm font-semibold tracking-[0.14em] text-primary">
              <span aria-hidden="true" className="h-px w-10 bg-periwinkle/60" />
              CINCO CAPAS. CINCO PUERTAS.
            </h3>
            <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
              {layers.map(([number, name, question], i) => (
                <li
                  key={number}
                  className={cn(
                    "flex h-full flex-col rounded-[1.5rem] bg-lavender/70 p-6 shadow-[0_18px_40px_-32px_oklch(0.203_0.087_306.3/0.5)]",
                    i < 3 ? "lg:col-span-2" : "lg:col-span-3",
                    i === 4 && "sm:col-span-2",
                  )}
                >
                  <div className="flex items-baseline gap-3">
                    <span
                      aria-hidden="true"
                      className="font-display text-[2.25rem] leading-none text-periwinkle"
                    >
                      {number}
                    </span>
                    <span aria-hidden="true" className="text-[0.625rem] text-periwinkle">
                      ✦
                    </span>
                    <p className="eyebrow text-primary">{name}</p>
                  </div>
                  <p className="mt-3 font-display text-[1.375rem] leading-[1.2] sm:text-[1.5rem]">
                    {question}
                  </p>
                </li>
              ))}
            </ol>

            <p className="mx-auto mt-14 max-w-2xl text-center font-display text-[1.875rem] italic leading-[1.12] text-primary text-balance sm:text-[2.5rem]">
              No puedes elegir lo que nunca te has permitido cuestionar.
            </p>
          </div>
        </Section>

        {/* 4 · IMAGINA ESTO */}
        <section id="imagina" className="grid scroll-mt-20 bg-lavender lg:grid-cols-2">
          <img
            src={imagineImage.url}
            alt="Mujer caminando libre junto al mar al atardecer"
            loading="lazy"
            className="h-[52vh] max-h-[560px] min-h-[340px] w-full object-cover lg:sticky lg:top-20 lg:h-[calc(100vh-5rem)] lg:max-h-none"
          />
          <div className="px-5 py-16 sm:px-12 sm:py-20 lg:px-[8%] lg:py-24">
            <div className="max-w-xl">
              <h2 className="section-title text-primary">IMAGINA ESTO.</h2>
              <ul className="mt-8 space-y-5 text-lg leading-relaxed">
                {imagine.map((item) => (
                  <li key={item} className="flex gap-3">
                    <Sparkle />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-10 border-l border-primary/40 pl-5 font-display text-[1.5rem] leading-[1.25] text-primary sm:text-[1.75rem]">
                No se trata de que una lectura te cambie la vida por arte de magia.{" "}
                <em>Se trata de lo que tú puedes empezar a hacer con aquello que descubres.</em>
              </p>
            </div>
          </div>
        </section>

        {/* 5 · IDENTIFICACIÓN */}
        <Section id="para-ti">
          <div className={wide}>
            <div className="grid gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
              <div>
                <h2 className="section-title text-primary">ESTO ES PARA TI SI...</h2>
                <ul className="mt-8 space-y-4 text-lg leading-relaxed">
                  {forYou.map((item) => (
                    <li key={item} className="flex gap-3">
                      <Sparkle />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="hand mt-9 text-[1.875rem] text-plum sm:text-[2.125rem]">
                  Y no, no tienes que estar atravesando una crisis existencial para querer conocerte
                  más.
                </p>
              </div>
              <aside className="self-start rounded-[1.75rem] bg-gradient-to-br from-burgundy to-ink p-7 text-ivory sm:p-9 lg:mt-24">
                <h2 className="font-display text-[2rem] leading-none sm:text-[2.375rem]">
                  NO ES PARA TI SI...
                </h2>
                <p className="mt-5 text-base leading-relaxed text-ivory/90 sm:text-lg">
                  Esperas que alguien prediga tu futuro, te diga qué decisiones tomar o tenga todas
                  las respuestas por ti.
                </p>
                <p className="hand mt-5 text-[2rem] text-gold">
                  Bastantes voces hay ya opinando sobre tu vida.
                </p>
              </aside>
            </div>
          </div>
        </Section>

        {/* 6 · SOBRE MÍ */}
        <section
          id="sobre-mi"
          className="grid scroll-mt-20 bg-ink text-ivory lg:grid-cols-[43%_57%]"
        >
          <img
            src={paolaImage.url}
            alt="Paola Sanoja sosteniendo sus cartas durante una lectura"
            loading="lazy"
            className="h-[60vh] max-h-[640px] min-h-[400px] w-full object-cover object-center lg:h-full lg:max-h-none"
          />
          <div className="px-5 py-16 sm:px-12 sm:py-20 lg:px-[8%] lg:py-24">
            <div className="max-w-xl">
              <h2 className="section-title">
                NO ES BULLSHIT.
                <br />
                <em className="text-blush">LO VIVÍ.</em>
              </h2>
              <div className="mt-8 space-y-5 text-lg leading-relaxed text-ivory/90">
                <p>
                  Durante mucho tiempo también creí que tenerlo todo bajo control era la mejor
                  manera de vivir.
                </p>
                <p>
                  Pensaba, anticipaba, intentaba llegar a todo. Y, entre tantas cosas, me había
                  acostumbrado a dejarme para después.
                </p>
                <p>
                  Hasta que empecé a cuestionar muchas de las ideas que daba por ciertas sobre mí.
                </p>
                <p>
                  La espiritualidad, la intuición y el autoconocimiento me han permitido explorar
                  otras formas de entenderme y mirar la vida.
                </p>
                <p>
                  No tengo una varita mágica ni todas las respuestas. Y tampoco pretendo tenerlas.
                </p>
                <p>
                  Soy Paola, y he creado Tu Código Invisible para compartir contigo una de las
                  herramientas espirituales que forman parte de mi camino.
                </p>
              </div>
              <p className="mt-9 font-display text-[1.625rem] italic leading-[1.2] text-blush sm:text-[1.875rem]">
                Porque una cosa es escuchar otras perspectivas. Y otra muy distinta dejar que vivan
                tu vida por ti.
              </p>
            </div>
          </div>
        </section>

        {/* 7 · EXPERIENCIA */}
        <Section id="experiencia">
          <div className={wide}>
            <div className="max-w-3xl">
              <h2 className="section-title text-primary">UNA EXPERIENCIA CREADA SOLO PARA TI.</h2>
              <div className="mt-7 space-y-3 text-lg leading-relaxed">
                <p>No es una lectura genérica ni un PDF que reciben otras veinte personas.</p>
                <p>Es un proceso personalizado en cuatro momentos:</p>
              </div>
            </div>
            <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {experienceSteps.map(([number, heading, body]) => (
                <li
                  key={number}
                  className="flex h-full flex-col rounded-[1.5rem] border border-taupe/30 bg-card p-6 shadow-[0_18px_40px_-32px_oklch(0.203_0.087_306.3/0.5)] sm:p-7"
                >
                  <span className="font-display text-[2rem] leading-none text-periwinkle">
                    {number}
                  </span>
                  <h3 className="eyebrow mt-4 text-primary">{heading}</h3>
                  <p className="mt-3 text-base leading-relaxed">{body}</p>
                </li>
              ))}
            </ol>
            <div className="mx-auto mt-14 max-w-2xl text-center">
              <p className="text-lg leading-relaxed">
                Porque la idea no es que leas algo bonito, cierres el PDF y sigas exactamente igual.
              </p>
              <p className="mt-3 font-display text-[1.75rem] italic leading-[1.15] text-primary text-balance sm:text-[2.125rem]">
                Es darte un espacio para mirar, reconocer y decidir qué quieres hacer con ello.
              </p>
            </div>
          </div>
        </Section>

        {/* 8 · OFERTA */}
        <Section id="oferta" className="bg-gradient-to-b from-burgundy to-ink text-ivory">
          <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-16">
            <div>
              <h2 className="section-title">¿Y SI TE ATREVES A DESCUBRIR TU CÓDIGO?</h2>
              <div className="mt-7 space-y-3 text-lg leading-relaxed text-ivory/90">
                <p>No necesitas esperar a que todo vaya mal para hacer algo por ti.</p>
                <p>Ni tener todas las respuestas antes de empezar a hacerte otras preguntas.</p>
              </div>
            </div>
            <div className="rounded-[1.75rem] bg-ivory p-7 text-foreground shadow-[0_30px_60px_-40px_oklch(0_0_0/0.6)] sm:p-9">
              <p className="font-display text-[2rem] leading-none text-primary sm:text-[2.375rem]">
                TU CÓDIGO INVISIBLE
              </p>
              <p className="eyebrow mt-6 text-muted-foreground">Tu experiencia incluye:</p>
              <ul className="mt-4 space-y-2.5 text-base leading-relaxed">
                {includes.map((item) => (
                  <li key={item} className="flex gap-3">
                    <Sparkle />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-7 border-t border-taupe/40 pt-6">
                <p className="eyebrow text-muted-foreground">Inversión</p>
                <p className="mt-1 font-display text-[3.25rem] leading-none text-primary">
                  {siteConfig.products.base.price}
                </p>
              </div>
              <Button asChild size="lg" className="mt-6 w-full">
                <a href="#reservar">Quiero descubrir mi código</a>
              </Button>
              <p className="mt-4 text-center text-sm leading-relaxed text-muted-foreground">
                Rellenas el formulario, haces el Bizum y yo misma te escribo para confirmar.
              </p>
            </div>
          </div>
        </Section>

        {/* 9 · PREGUNTAS FRECUENTES */}
        <Section id="preguntas">
          <div className={narrow}>
            <h2 className="section-title text-primary">PREGUNTAS FRECUENTES</h2>
            <EditorialAccordion
              idPrefix="faq"
              className="mt-8"
              items={faqs.map(([q, a]) => ({ title: q, content: <p>{a}</p> }))}
            />
          </div>
        </Section>

        {/* RESERVA · FORMULARIO NETLIFY */}
        <Section id="reservar" className="bg-blush">
          <div className={narrow}>
            <h2 className="section-title text-primary">RESERVAR ES ASÍ DE SIMPLE</h2>
            <ol className="mt-6 max-w-2xl space-y-3 text-lg leading-relaxed">
              {bookingSteps.map((step) => (
                <li key={step} className="flex gap-3">
                  <Sparkle />
                  <span>{step}</span>
                </li>
              ))}
            </ol>
            <div className="mt-10 rounded-[1.75rem] bg-ivory p-6 sm:p-10">
              <BookingForm />
            </div>
          </div>
        </Section>
      </main>

      <footer className="bg-ink px-5 py-14 text-ivory sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <img
              src={logoLight.url}
              alt="Paola Sanoja"
              className="h-24 w-40 object-contain object-left"
            />
            <p className="mt-3 text-sm text-dark-muted">Autoconocimiento · Registros Akáshicos</p>
          </div>
          <div className="grid gap-8 text-sm sm:grid-cols-2">
            <nav aria-label="Contacto" className="flex flex-col gap-2">
              {siteConfig.instagramUrl && <a href={siteConfig.instagramUrl}>Instagram</a>}
              {siteConfig.email && <a href={`mailto:${siteConfig.email}`}>Email</a>}
              <a href={whatsappContactUrl()} target="_blank" rel="noreferrer">
                WhatsApp
              </a>
            </nav>
            <nav aria-label="Legal" className="flex flex-col gap-2">
              <a href="/aviso-legal">Aviso legal</a>
              <a href="/politica-de-privacidad">Política de privacidad</a>
              <a href="/condiciones-de-contratacion">Condiciones de contratación</a>
              <a href="/politica-de-cookies">Política de cookies</a>
            </nav>
          </div>
        </div>
      </footer>
    </div>
  );
}

const wide = "mx-auto max-w-6xl";
const narrow = "mx-auto max-w-3xl";

function Section({
  id,
  className = "",
  children,
}: {
  id?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={cn("scroll-mt-20 px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24", className)}
    >
      {children}
    </section>
  );
}

function Sparkle({ className }: { className?: string | undefined }) {
  return (
    <span
      aria-hidden="true"
      className={cn("mt-[0.4em] shrink-0 text-[0.75rem] leading-none text-plum", className)}
    >
      ✦
    </span>
  );
}

function EditorialAccordion({
  items,
  idPrefix,
  className = "",
}: {
  items: { title: string; content: ReactNode }[];
  idPrefix: string;
  className?: string;
}) {
  return (
    <Accordion type="single" collapsible className={cn("border-t border-taupe/50", className)}>
      {items.map((item, i) => (
        <AccordionItem key={item.title} value={`${idPrefix}-${i}`} className="border-taupe/50">
          <AccordionTrigger className="gap-4 py-5 font-display text-[1.375rem] font-normal leading-snug no-underline hover:text-primary hover:no-underline sm:text-[1.625rem] [&>svg]:text-taupe">
            {item.title}
          </AccordionTrigger>
          <AccordionContent className="max-w-2xl pb-6 text-base leading-relaxed sm:text-lg">
            {item.content}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
