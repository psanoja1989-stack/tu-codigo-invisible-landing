# Landing “Tu Código Invisible”

## Objetivo
Construir una landing editorial, responsive y orientada a reservas para las opciones de 88 € y 333 €, respetando literalmente el copy, la identidad visual y los seis assets entregados.

## Implementación
1. **Sistema visual y assets**
   - Definir la paleta exacta, Playfair Display y Raleway como sistema global.
   - Subir los seis assets al almacenamiento de medios del proyecto y usar explícitamente cada versión del hero según breakpoint.
   - Crear el favicon desde el logo de marca.

2. **Landing completa**
   - Construir header sticky, hero, tensión, explicación, cinco capas, “Imagina esto”, destinataria, Paola, oferta base, VIP, FAQ, reserva y footer.
   - Mantener el copy literal, con jerarquía editorial, fondos alternos, líneas finas, números grandes y movimiento mínimo.
   - Implementar navegación interna, menú móvil accesible y CTAs con la selección correcta de producto.

3. **Reserva y Netlify Forms**
   - Crear formulario accesible con validación en español, conservación de datos, privacidad obligatoria y honeypot.
   - Incluir un formulario estático detectable por Netlify y enviar el formulario visible con los mismos nombres de campo.
   - Solo mostrar la confirmación de Bizum tras una respuesta correcta; si falla, mantener datos y permitir reintento.
   - Centralizar Bizum, WhatsApp, precios, mensajes y datos de contacto editables.
   - Añadir fallback funcional sin JavaScript mediante envío HTML tradicional.

4. **Confirmación y WhatsApp**
   - Mostrar producto e importe elegidos dinámicamente.
   - Generar el enlace de WhatsApp codificado con el mensaje específico para base o VIP.

5. **Legal, SEO y despliegue**
   - Añadir páginas legales visibles con placeholders claramente marcados donde faltan datos reales, sin inventarlos.
   - Configurar metadatos propios por página, canonical configurable, Open Graph, Twitter y semántica correcta.
   - Preparar la configuración de Netlify y documentar exactamente qué conectar o subir.

6. **Verificación**
   - Revisar 1440 px, tablet y móvil 375–430 px con capturas.
   - Probar anchors, FAQ, teclado, validaciones, selección por CTA, error de envío, confirmación dinámica y enlaces de WhatsApp.
   - Comprobar ausencia de overflow, placeholders de plantilla, imágenes rotas, referencias a Stripe/Supabase y copy alterado.
   - Confirmar qué puede verificarse localmente y dejar explícita la comprobación pendiente de Netlify Forms tras desplegar.

## Decisiones técnicas
- La landing permanecerá en TanStack Start/React, sin backend, base de datos ni pagos integrados.
- El formulario POST será compatible con Netlify Forms y tendrá comportamiento progresivo: HTML funcional sin JavaScript y mejora en la misma página cuando JavaScript esté disponible.
- No se incorporarán analytics ni cookies no esenciales, por lo que no se añadirá banner de consentimiento.
- Los enlaces legales existirán, pero sus textos indicarán claramente los datos pendientes hasta que Paola facilite la información legal real.
