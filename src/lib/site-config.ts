export const siteConfig = {
  name: "Paola Sanoja",
  legalName: "Paola Andrea Sanoja Valbuena",
  bizumDisplay: "+34 696 568 158",
  whatsappNumber: "34696568158",
  email: "soypaolasanoja@gmail.com",
  instagramUrl: "https://www.instagram.com/soypaolasanoja/",
  // Datos legales obligatorios (LSSI). Se muestran en las páginas legales cuando están rellenos.
  nif: "",
  address: "",
  canonicalBaseUrl: import.meta.env["VITE_SITE_URL"]?.replace(/\/$/, "") ?? "",
  products: {
    base: {
      value: "Tu Código Invisible — 88 €",
      name: "Tu Código Invisible",
      price: "88 €",
      message:
        "Hola Paola, acabo de reservar Tu Código Invisible. Te envío mi comprobante por aquí 🤍",
    },
  },
  contactMessage:
    "Hola, Paola. He visto Tu Código Invisible y me gustaría recibir información para reservar mi experiencia",
} as const;

export type ProductKey = keyof typeof siteConfig.products;

export function whatsappUrl(product: ProductKey) {
  const message = siteConfig.products[product].message;
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function whatsappContactUrl() {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(siteConfig.contactMessage)}`;
}

export function canonicalUrl(pathname: string) {
  return siteConfig.canonicalBaseUrl ? `${siteConfig.canonicalBaseUrl}${pathname}` : pathname;
}

export function legalIdentity() {
  return [
    `Titular: ${siteConfig.legalName}`,
    siteConfig.nif && `NIF/NIE: ${siteConfig.nif}`,
    siteConfig.address && `Domicilio: ${siteConfig.address}`,
    `Email: ${siteConfig.email}`,
  ]
    .filter(Boolean)
    .join("\n");
}
