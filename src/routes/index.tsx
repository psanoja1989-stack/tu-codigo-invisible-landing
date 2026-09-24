import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { Menu, X } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { BookingForm } from "@/components/BookingForm";
import { canonicalUrl, siteConfig, whatsappUrl, type ProductKey } from "@/lib/site-config";
import heroDesktop from "@/assets/hero-desktop.webp.asset.json";
import heroMobile from "@/assets/hero-mobile.webp.asset.json";
import imagineImage from "@/assets/imagina-esto.webp.asset.json";
import paolaImage from "@/assets/paola-registros.webp.asset.json";
import logoLight from "@/assets/trimmed-logo-paola-claro.png.asset.json";
import logoDark from "@/assets/trimmed-logo-paola-oscuro.png.asset.json";

const title = "Tu Código Invisible | Paola Sanoja";
const description = "Una lectura profunda de Registros Akáshicos para comprender patrones, memorias, cargas, dones y dirección, y empezar a elegir distinto.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: canonicalUrl("/") },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/") }],
  }),
  component: Index,
});

const layers = [
  { n: "01", title: "EL ORIGEN", lead: "Dónde puede estar la raíz de lo que estás viviendo hoy.", body: "Puede aparecer información de esta vida, de tu historia familiar, memorias ancestrales u otras experiencias del alma que sigan teniendo peso en tu presente." },
  { n: "02", title: "EL CONTRATO", lead: "Lo que te mantiene atada sin que lo sepas.", body: "Lealtades, mandatos, acuerdos o reglas invisibles que pueden seguir condicionando cómo eliges, reaccionas o te relacionas." },
  { n: "03", title: "EL BLOQUEO", lead: "Lo que hoy está frenando algo en tu vida.", body: "Eso que limita, dificulta o impide que algo fluya, se exprese o se mueva como deseas." },
  { n: "04", title: "EL DON", lead: "Lo que también existe en ti y quizá todavía no estás viendo.", body: "Tus recursos, capacidades y potenciales. Aquello que puede estar esperando a ser reconocido y utilizado de otra manera." },
  { n: "05", title: "LA DIRECCIÓN", lead: "Qué haces ahora con lo que sabes.", body: "Porque entender algo puede abrirte los ojos. Pero después llega la parte importante: elegir distinto." },
] as const;

const baseIncludes = [
  ["Lectura profunda de Registros Akáshicos a distancia", "Una lectura centrada en lo que está activo en tu momento actual: patrones, memorias, cargas, aprendizajes, dones y dirección."],
  ["Tu mapa personalizado de 5 capas", "01 · El Origen\n02 · El Contrato\n03 · El Bloqueo\n04 · El Don\n05 · La Dirección"],
  ["Informe personalizado en PDF", "Toda la información de tu lectura organizada para que puedas comprender qué está apareciendo, cómo se manifiesta hoy y volver a ella cuando lo necesites."],
  ["Comprensión de lo que se repite y de lo que puede estar sosteniéndolo", "No solo qué patrón aparece, sino qué puede haber debajo, de dónde puede venir y por qué sigue teniendo peso en tu vida."],
  ["Tus dones, recursos y dirección personal", "Porque no vamos a mirar únicamente lo que te frena. También aquello que ya existe en ti, lo que puedes potenciar y lo que quizá todavía no estás viendo."],
  ["Ritual o práctica personalizada de integración", "Diseñada según lo que aparezca en tu lectura para ayudarte a empezar a mover, soltar o sostener algo de forma diferente."],
  ["Preguntas de reflexión personalizadas", "Para llevar lo que has visto a tus decisiones, límites, relaciones y vida cotidiana."],
  ["Mensaje de oráculo personalizado", "Un mensaje complementario para acompañar el momento que estás viviendo."],
] as const;

const faqs = [
  ["¿La lectura es en directo?", "No. La lectura de Registros Akáshicos se realiza a distancia.\n\nDespués recibes tu informe personalizado, tu mapa de 5 capas y las prácticas de integración correspondientes a lo que aparezca en tu lectura."],
  ["¿En qué se diferencia la opción VIP?", "Tu Código Invisible te ayuda a ver qué está activo, comprender de dónde puede venir y empezar a moverlo de una forma diferente.\n\nEl VIP añade 21 días de acompañamiento para llevar todo eso a tu vida real, trabajar lo que vaya apareciendo y sostener nuevas decisiones con apoyo."],
  ["¿Me vas a decir qué decisión tengo que tomar?", "No.\n\nEl objetivo no es sustituir tu criterio.\n\nMi trabajo es ayudarte a ver y comprender lo que puede estar influyendo en ti para que puedas elegir con más conciencia."],
  ["¿Cómo reservo?", "Rellenas el formulario, realizas el Bizum correspondiente y me envías el comprobante por WhatsApp.\n\nDespués yo misma te escribo para confirmar la reserva y enviarte los siguientes pasos."],
] as const;

const experienceSteps = [
  ["01", "ME CUENTAS DÓNDE ESTÁS", "Después de reservar, recibirás unas preguntas para que pueda conocer tu momento actual y aquello que quieres mirar."],
  ["02", "REALIZO TU LECTURA", "Abro tus Registros Akáshicos y realizo la lectura a distancia, profundizando en las 5 capas de tu Código Invisible y en aquello que aparezca para ti."],
  ["03", "RECIBES TU MAPA", "Recibes tu informe personalizado, tu práctica de integración, tus preguntas de reflexión y tu mensaje de oráculo para que puedas empezar a hacer algo con lo que ahora ves."],
] as const;

const bookingSteps = [
  ["01", "Eliges Tu Código Invisible o Tu Código Invisible VIP."],
  ["02", "Rellenas el formulario con tus datos."],
  ["03", "Realizas el Bizum correspondiente y me envías el comprobante por WhatsApp."],
  ["04", "Yo misma te escribo para confirmar tu reserva y enviarte los siguientes pasos."],
] as const;

function Index() {
  const [selected, setSelected] = useState<ProductKey>("base");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const choose = (product: ProductKey) => {
    setSelected(product);
    requestAnimationFrame(() => document.getElementById("reservar")?.scrollIntoView({ behavior: "smooth" }));
  };
  return (
    <div className="bg-background text-foreground">
      <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${scrolled || menuOpen ? "border-b border-taupe/30 bg-background/95 text-foreground backdrop-blur-sm" : "text-hero-foreground"}`}>
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
          <a href="#inicio" aria-label="Paola Sanoja, inicio" className="relative z-10 block h-14 w-28">
            <img src={(scrolled || menuOpen ? logoDark : logoLight).url} alt="Paola Sanoja" className="h-full w-full object-contain" />
          </a>
          <nav aria-label="Navegación principal" className="hidden items-center gap-8 md:flex">
            <a href="#codigo" className="text-xs font-semibold uppercase tracking-[0.12em] hover:text-dusty-rose">Tu Código</a>
            <a href="#vip" className="text-xs font-semibold uppercase tracking-[0.12em] hover:text-dusty-rose">VIP</a>
            <a href="#reservar" className="text-xs font-semibold uppercase tracking-[0.12em] hover:text-dusty-rose">Reservar</a>
            <Button asChild variant={scrolled ? "default" : "onDark"}><a href="#reservar">Reservar</a></Button>
          </nav>
          <div className="flex items-center gap-2 md:hidden">
            <Button asChild size="sm" variant={scrolled || menuOpen ? "default" : "onDark"}><a href="#reservar">Reservar</a></Button>
            <button type="button" aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)} className="grid size-11 place-items-center">
              {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </button>
          </div>
        </div>
        {menuOpen && <nav aria-label="Navegación móvil" className="border-t border-taupe/30 bg-background px-5 py-5 md:hidden">
          {[['Tu Código','#codigo'],['VIP','#vip'],['Reservar','#reservar']].map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)} className="block min-h-11 py-2 font-display text-2xl">{label}</a>)}
        </nav>}
      </header>

      <main>
        <section id="inicio" className="relative min-h-[860px] overflow-hidden bg-charcoal text-hero-foreground sm:min-h-[760px] lg:min-h-[820px]">
          <picture><source media="(max-width: 639px)" srcSet={heroMobile.url} /><img src={heroDesktop.url} alt="Mujer envuelta en un velo color burdeos" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" /></picture>
          <div className="relative mx-auto flex min-h-[860px] max-w-7xl items-start px-5 pb-10 pt-28 sm:min-h-[760px] sm:items-center sm:px-8 sm:pt-20 lg:min-h-[820px] lg:px-12">
            <div className="max-w-[42rem] pt-2 sm:pt-0">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rose-cream">Lectura profunda de Registros Akáshicos</p>
              <h1 className="mt-5 text-[2.75rem] leading-[0.94] sm:text-[3.5rem] lg:text-[4.5rem]">TU CÓDIGO<br /><em className="font-normal">INVISIBLE</em></h1>
              <p className="mt-9 max-w-xl font-display text-2xl leading-snug sm:text-3xl">Descubre qué sigue decidiendo por ti sin que te des cuenta.</p>
              <p className="mt-5 max-w-60 text-base leading-relaxed sm:max-w-xl sm:text-lg">Una lectura profunda para entender qué está sosteniendo el miedo, el control y esos patrones que sabes que repites… pero todavía no consigues cambiar.</p>
              <p className="mt-4 max-w-60 sm:max-w-xl">No para decirte quién eres.<br /><strong>Para que puedas empezar a elegir tú.</strong></p>
              <Button asChild variant="light" size="lg" className="mt-7 w-full sm:w-auto"><a href="#codigo">Quiero descubrir mi código</a></Button>
              <p className="mt-4 max-w-xl text-xs leading-relaxed text-dark-muted">Lectura a distancia · mapa de 5 capas · informe personalizado · práctica de integración</p>
            </div>
          </div>
        </section>

        <Section className="bg-background">
          <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
            <div><Eyebrow>Reconocimiento</Eyebrow><h2 className="section-title">HAY UNA VIDA QUE QUIERES.</h2><div className="mt-8 space-y-3 text-xl"><p>Quizá incluso sabes bastante bien cómo te gustaría sentirte.</p><p className="font-display text-3xl italic text-primary">Más libre.<br />Más tranquila.<br />Más tú.</p></div></div>
            <div><p className="mb-6">Pero entre quererla y vivirla aparecen cosas como:</p><div className="border-y border-taupe/50 py-7 font-display text-[1.5rem] italic leading-[1.22] text-primary sm:text-[2.125rem]"><p>“¿Y si sale mal?”</p><p className="ml-[8%]">“Mejor espero un poco.”</p><p>“Yo puedo sola.”</p><p className="ml-[12%]">“Necesito tenerlo claro antes.”</p><p>“Primero termino esto.”</p><p className="ml-[6%]">“Ahora no es el momento.”</p></div><p className="mt-8">Y mientras tú crees que estás decidiendo…</p><p className="mt-3 text-xl">el miedo, el control, lo aprendido y la necesidad de sentirte segura siguen eligiendo contigo.</p></div>
          </div>
          <blockquote className="mt-20 max-w-4xl border-l border-primary pl-6 font-display text-[1.875rem] leading-[1.18] text-primary sm:text-[2.375rem]">El problema no es que no sepas lo que quieres.<br /><em className="mt-3 block text-[1.5rem] sm:text-[2rem]">A veces es que todavía no ves todo lo que está decidiendo por ti.</em></blockquote>
        </Section>

        <Section className="bg-charcoal text-hero-foreground">
          <div className="mx-auto max-w-4xl"><Eyebrow light>El mapa</Eyebrow><h2 className="section-title">TU CÓDIGO INVISIBLE</h2><p className="mt-3 font-display text-[1.625rem] italic text-rose-cream sm:text-[2.125rem]">NO ES QUIÉN ERES.</p>
            <div className="mt-12 grid gap-10 text-lg leading-relaxed sm:grid-cols-2"><div className="space-y-6"><p>Es un mapa de memorias, aprendizajes, lealtades, patrones y recursos que pueden estar influyendo en tu vida hoy.</p><p>Parte de ese código puede haberse formado en esta vida:</p><p className="font-display text-2xl leading-relaxed">No equivocarte.<br />No necesitar demasiado.<br />No decepcionar.<br />No bajar la guardia.<br />Tenerlo todo controlado.<br />Poder sola.</p><p>Con el tiempo, esas reglas dejan de parecer reglas.</p><p>Empiezan a parecer:</p><p className="font-display text-3xl italic text-rose-cream">“Yo soy así.”</p></div><div className="space-y-6"><p>Pero no todo tiene por qué haber empezado contigo.</p><p>También pueden aparecer memorias familiares, cargas ancestrales, experiencias del alma o información de otras vidas.</p><p>Y, entre todo eso, también puede revelarse lo que ya existe en ti: tus dones, tus recursos y la dirección que quizá todavía no estás viendo.</p><p>La pregunta es:</p><p className="font-display text-[1.5rem] italic leading-snug text-rose-cream sm:text-[1.875rem]">¿Esto lo estoy eligiendo yo… o llevo años obedeciéndolo sin darme cuenta?</p></div></div>
            <div className="mt-20 border-y border-taupe/60 py-10 text-center"><p className="font-display text-[1.75rem] sm:text-[2.25rem]">Tu Código Invisible es información de tu alma.</p><p className="mt-4 text-lg text-rose-cream sm:text-xl">Y cuando la ves, puedes empezar a elegir distinto.</p></div>
          </div>
        </Section>

        <Section id="capas"><Eyebrow>Las cinco capas</Eyebrow><h2 className="section-title max-w-4xl">PARA VER TU CÓDIGO, MIRAMOS 5 CAPAS.</h2><Accordion type="single" collapsible className="mt-14 border-t border-taupe/50">{layers.map((layer, i) => <AccordionItem key={layer.n} value={`layer-${layer.n}`} className="border-taupe/50"><AccordionTrigger className="gap-5 py-7 text-left no-underline hover:no-underline"><span className="grid flex-1 gap-3 sm:grid-cols-[4rem_0.7fr_1.3fr] sm:items-baseline sm:gap-8"><span className="font-display text-xl text-dusty-rose">{layer.n}</span><span className="font-display text-2xl text-primary">{layer.title}</span><span className="text-base font-normal leading-relaxed text-foreground">{layer.lead}</span></span></AccordionTrigger><AccordionContent className="pb-7 pl-0 text-base leading-relaxed sm:pl-28"><p className="max-w-2xl">{layer.body}</p>{i === 4 && <p className="mt-4 font-display text-2xl italic text-primary">elegir distinto.</p>}</AccordionContent></AccordionItem>)}</Accordion></Section>

        <section id="imagina" className="grid bg-rose-cream lg:grid-cols-2">
          <img src={imagineImage.url} alt="Mujer caminando libre junto al mar al atardecer" loading="lazy" className="h-[64vh] min-h-[520px] w-full object-cover lg:sticky lg:top-20 lg:h-[calc(100vh-5rem)]" />
          <div className="px-5 py-20 sm:px-12 lg:px-[10%] lg:py-28"><Eyebrow>Deseo</Eyebrow><h2 className="section-title">IMAGINA ESTO.</h2><div className="mt-10 space-y-2.5 text-base leading-relaxed sm:text-lg">{["Tomar una decisión sin pedir cinco opiniones antes.","Descansar antes de estar hasta el moño.","Pedir ayuda sin sentir que ahora debes algo a cambio.","Decir NO sin justificarte durante media hora.","Accionar en eso que deseas aunque no tengas todas las garantías.","Ocupar espacio aunque todavía exista miedo.","Dejar de repetir vínculos, decisiones o formas de vivir que ya no quieres.","Entender qué estás cargando, qué se repite y qué parte de todo eso quizá ni siquiera empezó contigo.","Reconocer también tus dones, tus recursos y esa dirección que llevas tiempo sintiendo pero no terminabas de ver.","Y empezar a construir una vida que no esté organizada alrededor del miedo, el control o lo que aprendiste que debías ser."].map((item)=><p key={item} className="flex gap-3 rounded-2xl border border-taupe/40 px-4 py-3"><span aria-hidden="true" className="text-dusty-rose">✦</span><span>{item}</span></p>)}<p className="pt-5 font-display text-[1.625rem] italic text-primary sm:text-[2rem]">Una vida que se parezca más a ti.</p></div><blockquote className="mt-10 border-y border-primary/30 py-7 font-display text-[1.5rem] leading-snug sm:text-[1.875rem]">No porque el miedo haya desaparecido.<br />Sino porque ahora puedes ver qué estaba decidiendo por ti…<br /><em className="text-primary">y elegir tú.</em></blockquote><Button asChild size="lg" className="mt-10 w-full sm:w-auto"><a href="#codigo">Quiero descubrir mi código</a></Button></div>
        </section>

        <Section id="para-ti"><div className="grid gap-16 lg:grid-cols-2"><ListColumn title="ESTO ES PARA TI SI…" symbol="✓" items={["Piensas demasiado antes de decidir.","Te cuesta soltar el control aunque estés agotada.","Sueles sostener, anticipar y resolver.","Sabes que repites determinados patrones pero todavía no ves del todo de dónde vienen.","Te cuesta pedir ayuda o dejarte sostener.","Te resuena explorar lo que tus Registros pueden mostrarte, pero necesitas que esa información se aterrice en tu vida real."]} highlight="Y estás dispuesta a hacer algo con lo que descubras." /><ListColumn title="NO ES PARA TI SI…" symbol="×" items={["Buscas que alguien te diga qué decisión tomar.","Quieres una predicción cerrada de tu futuro.","Esperas que una lectura cambie tu vida sin que tú tengas que mover nada.","Buscas respuestas mágicas para evitar decisiones o conversaciones incómodas.","Quieres que otra persona sustituya tu propio criterio."]} /></div><p className="mx-auto mt-20 max-w-3xl text-center font-display text-[1.875rem] leading-snug sm:text-[2.25rem]">Yo puedo ayudarte a ver.<br /><em className="text-primary">Lo que hagas después con lo que ves sigue siendo tuyo.</em></p></Section>

        <section id="sobre-mi" className="grid bg-charcoal text-hero-foreground lg:grid-cols-[43%_57%]">
          <img src={paolaImage.url} alt="Paola Sanoja sosteniendo sus cartas durante una lectura" loading="lazy" className="h-[70vh] min-h-[580px] w-full object-cover object-center lg:h-full" />
          <div className="px-5 py-20 sm:px-12 lg:px-[10%] lg:py-28"><Eyebrow light>Paola Sanoja</Eyebrow><h2 className="section-title">No es bullshit.<br /><em className="text-rose-cream">Lo viví.</em></h2><div className="mt-10 max-w-2xl space-y-6 text-lg"><p>Durante mucho tiempo también confundí control con seguridad.</p><p>Pensaba demasiado.</p><p>Anticipaba.</p><p>Intentaba poder con todo.</p><p>Me costaba mostrarme vulnerable.</p><p>Y muchas veces esperaba a dejar de sentir miedo para atreverme a vivir.</p><p>Hasta que entendí algo:</p><p className="font-display text-[1.625rem] italic text-rose-cream sm:text-[2rem]">no necesitaba convertirme en otra mujer.</p><p>Necesitaba ver qué estaba dirigiendo mi vida sin que yo me diera cuenta.</p><p>Hoy una de las cosas que mejor sé hacer es precisamente eso:</p><p>ver lo que tú todavía no estás viendo.</p><p>Unir piezas.</p><p>Ponerle palabras a eso que llevas tiempo sintiendo pero no sabes explicar.</p><p>Y ayudarte a llegar a ese:</p><p className="font-display text-[1.75rem] italic text-rose-cream sm:text-[2.125rem]">“Hostia. Esto es lo que me pasa.”</p><p>Después viene la pregunta importante:</p><p className="font-display text-[1.625rem] italic sm:text-[2rem]">¿Qué vas a hacer tú ahora con lo que sabes?</p></div></div>
        </section>

        <Section><div className="mx-auto max-w-6xl"><Eyebrow>La experiencia</Eyebrow><h2 className="section-title">ASÍ VAS A VIVIR TU CÓDIGO INVISIBLE</h2><div className="mt-14 grid border-t border-taupe/50 md:grid-cols-3">{experienceSteps.map(([number, heading, body], index)=><article key={number} className={`relative border-b border-taupe/50 py-8 md:border-b-0 md:py-10 ${index > 0 ? "md:border-l md:pl-10" : "md:pr-10"} ${index === 1 ? "md:pr-10" : ""}`}><span className="font-display text-xl text-dusty-rose">{number}</span><h3 className="mt-5 text-2xl text-primary">{heading}</h3><p className="mt-4 text-base leading-relaxed sm:text-lg">{body}</p></article>)}</div></div></Section>

        <Section id="codigo"><div className="mx-auto max-w-5xl"><Eyebrow>La lectura</Eyebrow><h2 className="section-title">TU CÓDIGO INVISIBLE</h2><p className="mt-5 max-w-4xl font-display text-[1.75rem] italic leading-tight text-primary sm:text-[2.625rem]">UNA LECTURA PARA VER, ENTENDER Y EMPEZAR A ELEGIR DISTINTO.</p><div className="mt-10 max-w-3xl space-y-4 text-lg"><p>Realizo tu lectura de Registros Akáshicos a distancia y profundizo en aquello que está activo en tu momento actual.</p><p>No recibes cuatro frases sueltas.</p><p>Recibes un mapa para comprender qué puede haber detrás de lo que hoy estás viviendo y empezar a moverlo de otra manera.</p></div><h3 className="mt-20 border-b border-taupe/50 pb-5 text-2xl text-primary">QUÉ INCLUYE TU CÓDIGO INVISIBLE</h3><div>{baseIncludes.map(([heading, body], i) => <article key={heading} className="grid gap-3 border-b border-taupe/40 py-7 sm:grid-cols-[4rem_1fr_1.4fr] sm:gap-8"><span className="font-display text-2xl text-dusty-rose">{String(i+1).padStart(2,"0")}</span><h4 className="text-lg font-semibold">{heading}</h4><p className="whitespace-pre-line text-base sm:text-lg">{body}</p></article>)}</div><div className="mt-14 border-y border-taupe/50 py-9"><h3 className="text-xl text-primary sm:text-2xl">LO QUE TE LLEVAS</h3><p className="mt-5">No una definición cerrada sobre quién eres.</p><p className="mt-2">Sino una comprensión más clara de:</p><div className="mt-5 divide-y divide-taupe/30 border-y border-taupe/30">{["qué puede estar influyendo en lo que estás viviendo hoy","qué se está repitiendo y qué puede estar sosteniéndolo","qué dones y recursos quizá todavía no estabas viendo","qué puedes empezar a elegir diferente con lo que ahora sabes"].map((item)=><p key={item} className="flex gap-3 py-3 text-base sm:text-lg"><span aria-hidden="true" className="text-dusty-rose">✦</span><span>{item}</span></p>)}</div><p className="mt-7 font-display text-2xl italic text-primary">Tu Código Invisible no termina cuando recibes el informe.</p><p className="mt-2">Empieza cuando puedes hacer algo distinto con lo que ahora ves.</p></div><div className="mt-14 flex flex-col items-start justify-between gap-8 border-y border-primary py-8 sm:flex-row sm:items-center"><div><p className="text-xs font-semibold uppercase">INVERSIÓN · TU CÓDIGO INVISIBLE</p><p className="mt-2 font-display text-[2.875rem] text-primary sm:text-[3.5rem]">88 €</p></div><div className="w-full sm:w-auto sm:text-right"><Button size="lg" onClick={() => choose("base")} className="w-full sm:w-auto">Quiero descubrir mi código</Button><p className="mt-3 max-w-md text-xs text-muted-foreground">Lectura a distancia · mapa de 5 capas · informe personalizado · práctica de integración</p></div></div></div></Section>

        <Section id="vip" className="bg-burgundy text-hero-foreground"><div className="mx-auto max-w-5xl"><Eyebrow light>Acompañamiento</Eyebrow><p className="font-display text-[1.625rem] italic text-rose-cream sm:text-[2rem]">SI QUIERES LLEVAR LO QUE VES A TU VIDA REAL</p><h2 className="section-title mt-4">TU CÓDIGO INVISIBLE VIP</h2><div className="mt-10 max-w-3xl space-y-5 text-lg"><p>Hay momentos en los que ver y comprender ya mueve muchísimo.</p><p>Y hay otros en los que sabes lo que está pasando, pero cuando vuelves a tu vida aparecen otra vez el miedo, la duda, el control o la tendencia a volver a lo conocido.</p><p className="font-display text-[1.75rem] italic text-rose-cream sm:text-[2.25rem]">Ahí es donde entra el VIP.</p><p className="border-l border-rose-cream/50 pl-5 text-base leading-relaxed sm:text-lg">La lectura te ayuda a verlo.<br />Aquí te acompaño mientras empiezas a vivirlo.</p><p>No para decirte qué hacer.</p><p>Sino para acompañarte durante 21 días mientras empiezas a llevar lo que has visto a decisiones, límites, relaciones y situaciones reales de tu vida.</p></div><h3 className="mt-16 border-b border-rose-cream/40 pb-5 text-2xl">INCLUYE TODO LO DE TU CÓDIGO INVISIBLE</h3><p className="mt-5 font-display text-[1.625rem] italic text-rose-cream sm:text-[1.875rem]">Y además:</p><div className="mt-6 grid border-t border-rose-cream/30 md:grid-cols-2">{null}<VipItem title="21 días de acompañamiento 1:1 conmigo">Para trabajar lo que vaya apareciendo después de tu lectura y ayudarte a no quedarte solo en entenderlo.</VipItem><VipItem title="3 sesiones privadas de 60 minutos durante los 21 días"><strong>SESIÓN 1 · VER</strong><br />Integramos la lectura, vemos qué te removió y qué necesita tu atención primero.<br /><br /><strong>SESIÓN 2 · ELEGIR</strong><br />Observamos cómo aparece ese patrón en tu vida real y qué quieres empezar a hacer diferente.<br /><br /><strong>SESIÓN 3 · SOSTENER</strong><br />Trabajamos cómo mantener esas nuevas elecciones cuando vuelva el miedo, la duda o el impulso de regresar a lo conocido.</VipItem><VipItem title="WhatsApp privado durante los 21 días">Para que no tengas que llevar sola lo que vaya apareciendo. Podrás escribirme, compartir lo que te esté moviendo, hacer preguntas y aterrizar situaciones concretas mientras las estás viviendo.<br /><br />Voy contigo de la mano durante este proceso, acompañándote a mirar, elegir y sostener lo que vayas necesitando en tu vida real.</VipItem><VipItem title="Plan de acción personalizado">Una hoja de ruta diseñada para ti, con pasos concretos según lo que necesites trabajar, mover o sostener durante el proceso.</VipItem><VipItem title="Ejercicios y prácticas personalizadas">Recursos adaptados a ti y a lo que vaya emergiendo durante el proceso, para acompañar tu integración de una forma más profunda.</VipItem><VipItem title="Limpieza y armonización energética al inicio del acompañamiento">Como apoyo y preparación para el proceso que vamos a trabajar juntas.</VipItem><VipItem title="Irradiación de frecuencias de Arcanos del Tarot">Seleccionadas según tu momento y aquello que esté apareciendo durante el acompañamiento.</VipItem><VipItem title="BONUS · RETO “RECUÉRDATE”" bonus>Para que el proceso no termine cuando acaben los 21 días.<br /><br />Un reto de 21 días para seguir integrando algo esencial:<br /><br />parar, escucharte y elegirte.</VipItem></div><div className="mt-14 flex flex-col items-start justify-between gap-8 border-y border-rose-cream/60 py-8 sm:flex-row sm:items-center"><div><p className="text-xs font-semibold uppercase">INVERSIÓN · TU CÓDIGO INVISIBLE VIP</p><p className="mt-2 font-display text-[2.875rem] text-rose-cream sm:text-[3.5rem]">333 €</p></div><div className="w-full sm:w-auto sm:text-right"><Button variant="light" size="lg" onClick={() => choose("vip")} className="w-full sm:w-auto">Quiero el acompañamiento VIP</Button><p className="mt-3 max-w-md text-xs text-dark-muted">Tu Código Invisible + 21 días para ver, elegir y sostener diferente</p></div></div></div></Section>

        <Section><div className="mx-auto max-w-4xl"><Eyebrow>Antes de reservar</Eyebrow><h2 className="section-title">PREGUNTAS FRECUENTES</h2><Accordion type="single" collapsible className="mt-12 border-t border-taupe/50">{faqs.map(([q,a],i)=><AccordionItem value={`faq-${i}`} key={q} className="border-taupe/50"><AccordionTrigger className="py-6 font-display text-xl font-normal no-underline hover:no-underline sm:text-2xl">{q}</AccordionTrigger><AccordionContent className="max-w-3xl whitespace-pre-line pb-7 text-base leading-relaxed">{a}</AccordionContent></AccordionItem>)}</Accordion></div></Section>

        <Section id="reservar" className="bg-rose-cream"><div className="mx-auto max-w-5xl"><Eyebrow>Reserva</Eyebrow><h2 className="section-title max-w-4xl">¿QUIERES DESCUBRIR QUÉ ESTÁ DECIDIENDO POR TI?</h2><p className="mt-5 text-lg">Elige la opción que quieres reservar.</p><div className="mt-12"><h3 className="text-xl text-primary sm:text-2xl">RESERVAR ES ASÍ DE SIMPLE</h3><div className="mt-6 grid border-t border-taupe/50 sm:grid-cols-2 lg:grid-cols-4">{bookingSteps.map(([number, body], index)=><div key={number} className={`border-b border-taupe/50 py-5 sm:px-5 lg:border-b-0 ${index > 0 ? "lg:border-l" : "sm:pl-0"}`}><span className="font-display text-lg text-dusty-rose">{number}</span><p className="mt-3 text-sm leading-relaxed">{body}</p></div>)}</div></div><div className="mt-10 grid gap-px bg-taupe/50 sm:grid-cols-2">{(Object.keys(siteConfig.products) as ProductKey[]).map((key)=><button key={key} type="button" onClick={()=>setSelected(key)} aria-pressed={selected===key} className={`min-h-48 bg-background p-7 text-left transition-colors focus-visible:z-10 ${selected===key ? "border-2 border-primary" : "border-2 border-transparent hover:bg-card"}`}><span className="font-display text-[1.625rem] text-primary">{siteConfig.products[key].name}</span><span className="mt-3 block font-display text-[2.875rem] sm:text-[3.5rem]">{siteConfig.products[key].price}</span><span className="mt-5 block text-sm">{key === "base" ? "Lectura a distancia · mapa de 5 capas · informe personalizado · práctica de integración" : "Tu Código Invisible + 21 días para ver, elegir y sostener diferente"}</span></button>)}</div><div className="mt-14 border-t border-taupe/50 pt-12"><BookingForm selected={selected} onSelect={setSelected} /></div></div></Section>
      </main>

      <footer className="bg-charcoal px-5 py-14 text-hero-foreground sm:px-8"><div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1fr_auto] md:items-end"><div><img src={logoLight.url} alt="Paola Sanoja" className="h-24 w-40 object-contain object-left" /><p className="mt-3 text-sm text-dark-muted">Autoconocimiento · Registros Akáshicos · Acompañamiento</p></div><div className="grid gap-8 text-sm sm:grid-cols-2"><nav aria-label="Contacto" className="flex flex-col gap-2">{siteConfig.instagramUrl && <a href={siteConfig.instagramUrl}>Instagram</a>}{siteConfig.email && <a href={`mailto:${siteConfig.email}`}>Email</a>}<a href={whatsappUrl("base")} target="_blank" rel="noreferrer">WhatsApp</a></nav><nav aria-label="Legal" className="flex flex-col gap-2"><a href="/aviso-legal">Aviso legal</a><a href="/politica-de-privacidad">Política de privacidad</a><a href="/condiciones-de-contratacion">Condiciones de contratación</a><a href="/politica-de-cookies">Política de cookies</a></nav></div></div></footer>
    </div>
  );
}

function Section({ id, className="", children }: { id?: string; className?: string; children: ReactNode }) { return <section id={id} className={`scroll-mt-20 px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-36 ${className}`}><div className="mx-auto max-w-7xl">{children}</div></section>; }
function Eyebrow({ children, light=false }: { children: ReactNode; light?: boolean }) { return <p className={`mb-5 text-xs font-semibold uppercase tracking-[0.16em] ${light ? "text-rose-cream" : "text-primary"}`}>{children}</p>; }
function ListColumn({ title, symbol, items, highlight }: { title: string; symbol: "✓" | "×"; items: string[]; highlight?: string }) { return <div><h2 className="text-[2rem] text-primary sm:text-[2.5rem]">{title}</h2><ul className="mt-8 space-y-2.5">{items.map((item)=><li key={item} className="flex gap-3 rounded-2xl border border-taupe/40 px-4 py-3 text-base sm:text-lg"><span aria-hidden="true" className="text-dusty-rose">{symbol}</span><span>{item}</span></li>)}</ul>{highlight && <p className="mt-8 font-display text-[1.625rem] italic text-primary sm:text-[1.875rem]">{highlight}</p>}</div>; }
function VipItem({ title, children, bonus=false }: { title: string; children: ReactNode; bonus?: boolean }) { return <article className={`border-b border-rose-cream/30 py-8 md:px-8 md:[&:nth-child(odd)]:border-r ${bonus ? "md:col-span-2" : ""}`}><h4 className="flex gap-3 font-display text-[1.375rem] text-rose-cream sm:text-[1.625rem]"><span aria-hidden="true" className="text-taupe">✦</span><span>{title}</span></h4><p className="mt-4 text-base leading-relaxed sm:text-lg">{children}</p></article>; }