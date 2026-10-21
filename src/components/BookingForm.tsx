import { useState, type FormEvent, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { siteConfig, whatsappUrl } from "@/lib/site-config";

type FormErrors = Partial<
  Record<"nombre" | "email" | "whatsapp" | "mirada" | "privacidad", string>
>;

const fieldClass =
  "min-h-12 rounded-none border-t-0 border-x-0 border-b border-input bg-transparent px-0 text-base shadow-none focus-visible:ring-0 focus-visible:border-primary";

export function BookingForm() {
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  function validate(form: HTMLFormElement) {
    const data = new FormData(form);
    const next: FormErrors = {};
    const nombre = String(data.get("nombre-y-apellidos") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const whatsapp = String(data.get("whatsapp") ?? "").trim();
    const mirada = String(data.get("que-quieres-mirar") ?? "").trim();
    if (nombre.length < 3 || nombre.length > 100) next.nombre = "Escribe tu nombre y apellidos.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 255)
      next.email = "Escribe un email válido.";
    if (!/^[+\d][\d\s()-]{7,24}$/.test(whatsapp))
      next.whatsapp = "Escribe un número de WhatsApp válido.";
    if (mirada.length < 10 || mirada.length > 1500)
      next.mirada = "Cuéntame un poco más, entre 10 y 1.500 caracteres.";
    if (data.get("privacidad") !== "aceptada")
      next.privacidad = "Necesitas aceptar la Política de Privacidad para continuar.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    const form = event.currentTarget;
    if (!validate(form)) {
      event.preventDefault();
      setStatus("idle");
      return;
    }

    event.preventDefault();
    setStatus("sending");
    const netlifyFormsEnabled = import.meta.env["VITE_NETLIFY_FORMS_ENABLED"] === "true";
    if (!netlifyFormsEnabled) {
      setStatus("error");
      return;
    }

    try {
      const formData = new FormData(form);
      formData.set("fecha", new Date().toISOString());
      const encoded = new URLSearchParams();
      formData.forEach((value, key) => encoded.append(key, String(value)));
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encoded.toString(),
      });
      if (!response.ok) throw new Error("Netlify rechazó el envío");
      setStatus("success");
      document
        .getElementById("confirmacion")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch {
      setStatus("error");
    }
  }

  const product = siteConfig.products.base;

  if (status === "success") {
    return (
      <section
        id="confirmacion"
        tabIndex={-1}
        className="border-y border-taupe/50 py-12"
        aria-live="polite"
      >
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-primary">
          Reserva recibida
        </p>
        <h3 className="text-4xl text-primary sm:text-5xl">YA ESTÁS UN PASO MÁS CERCA.</h3>
        <div className="mt-10 grid gap-8 border-y border-taupe/40 py-8 sm:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase text-muted-foreground">Has elegido:</p>
            <p className="mt-2 font-display text-2xl">{product.name}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase text-muted-foreground">
              Importe a enviar por Bizum:
            </p>
            <p className="mt-2 font-display text-4xl text-primary">{product.price}</p>
          </div>
        </div>
        <div className="mt-8 max-w-2xl space-y-4">
          <p>Ahora solo falta confirmar tu reserva.</p>
          <p>Haz un Bizum por el importe indicado a:</p>
          <p className="font-display text-3xl text-primary">{siteConfig.bizumDisplay}</p>
          <p>Después envíame por WhatsApp:</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>el comprobante;</li>
            <li>tu nombre completo;</li>
            <li>tu fecha de nacimiento.</li>
          </ul>
          <p>Necesito tu fecha de nacimiento para preparar tu lectura.</p>
        </div>
        <Button asChild size="lg" className="mt-8 w-full sm:w-auto">
          <a href={whatsappUrl("base")} target="_blank" rel="noreferrer">
            Enviar comprobante por WhatsApp
          </a>
        </Button>
      </section>
    );
  }

  return (
    <form
      name="reservas-codigo-invisible"
      method="POST"
      action="/gracias"
      data-netlify="true"
      netlify-honeypot="bot-field"
      noValidate
      onSubmit={handleSubmit}
      className="space-y-8"
    >
      <input type="hidden" name="form-name" value="reservas-codigo-invisible" />
      <input type="hidden" name="fecha" value="" />
      <input type="hidden" name="opcion" value={product.value} />
      <p className="hidden" aria-hidden="true">
        <label>
          No rellenes este campo: <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>
      <div className="grid gap-8 sm:grid-cols-2">
        <Field label="Nombre y apellidos" id="nombre-y-apellidos" error={errors.nombre}>
          <Input
            className={fieldClass}
            id="nombre-y-apellidos"
            name="nombre-y-apellidos"
            autoComplete="name"
            maxLength={100}
            required
            aria-invalid={Boolean(errors.nombre)}
          />
        </Field>
        <Field label="Email" id="email" error={errors.email}>
          <Input
            className={fieldClass}
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={255}
            required
            aria-invalid={Boolean(errors.email)}
          />
        </Field>
        <Field label="WhatsApp" id="whatsapp" error={errors.whatsapp}>
          <Input
            className={fieldClass}
            id="whatsapp"
            name="whatsapp"
            type="tel"
            autoComplete="tel"
            maxLength={25}
            required
            aria-invalid={Boolean(errors.whatsapp)}
          />
        </Field>
      </div>
      <Field
        label="¿Qué quieres entender, cambiar o mirar en este momento?"
        id="que-quieres-mirar"
        error={errors.mirada}
      >
        <Textarea
          className={`${fieldClass} min-h-32 resize-y`}
          id="que-quieres-mirar"
          name="que-quieres-mirar"
          minLength={10}
          maxLength={1500}
          required
          aria-invalid={Boolean(errors.mirada)}
        />
      </Field>
      <Field label="¿Cómo me conociste? (opcional)" id="como-me-conociste">
        <Input
          className={fieldClass}
          id="como-me-conociste"
          name="como-me-conociste"
          maxLength={200}
        />
      </Field>
      <div>
        <label className="flex cursor-pointer items-start gap-3 text-sm">
          <input
            type="checkbox"
            name="privacidad"
            value="aceptada"
            required
            className="mt-1 size-5 accent-primary"
            aria-invalid={Boolean(errors.privacidad)}
          />
          <span>
            He leído y acepto la{" "}
            <a
              href="/politica-de-privacidad"
              className="underline decoration-taupe underline-offset-4"
            >
              Política de Privacidad
            </a>
            .
          </span>
        </label>
        {errors.privacidad && (
          <p className="mt-2 text-sm text-destructive" role="alert">
            {errors.privacidad}
          </p>
        )}
      </div>
      {status === "error" && (
        <p className="border-l-2 border-primary pl-4 text-sm" role="alert">
          No hemos podido enviar tu reserva. Tus datos siguen aquí para que puedas volver a
          intentarlo. Si el problema continúa, escríbeme por WhatsApp.
        </p>
      )}
      <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={status === "sending"}>
        {status === "sending" ? "Enviando…" : "Continuar con mi reserva"}
      </Button>
    </form>
  );
}

function Field({
  label,
  id,
  error,
  children,
}: {
  label: string;
  id: string;
  error?: string | undefined;
  children: ReactNode;
}) {
  return (
    <div>
      <Label htmlFor={id} className="mb-2 block uppercase leading-snug">
        {label}
      </Label>
      {children}
      {error && (
        <p className="mt-2 text-sm text-destructive" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
