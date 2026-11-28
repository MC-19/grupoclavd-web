# ClavD Personaliza — borrador de submarca

> Estado: propuesta interna, no publicada. El nombre es provisional hasta verificar distintividad y disponibilidad.

## Arquitectura de marca

- Marca principal: GrupoClavD (rotulación, impresión digital, instalación y grandes proyectos B2B).
- Línea propuesta: **ClavD Personaliza — una línea de GrupoClavD**.
- Públicos: particulares (B2C), escuelas, asociaciones, clubes, eventos y pequeños negocios.
- URL inicial: `/personalizados/`. Sin segundo dominio, sociedad o tienda online al lanzar.
- La marca principal sigue identificando a la empresa que factura. Acordar internamente responsable comercial, coste de producción y reparto de margen.

## Alcance de la primera versión web

- Landing diferenciada con cuatro familias de productos **a validar**: bolsas/accesorios, textil, pegatinas/vinilos y regalos/detalles.
- CTA a formulario existente, con origen `area=personalizados`.
- Sin precios, descuentos ni promesas de fabricación sin fichas de coste verificadas.
- Sin pasarela de pago ni catálogo inventado.
- Revisar logo y nombre después de una búsqueda de marcas (OEPM / EUIPO) y redes sociales.

## Checklist antes de publicar

- [ ] Acordar con GrupoClavD identidad, permiso de marca y responsable del negocio.
- [ ] Confirmar artículo y técnica realmente producibles; preparar 3–5 muestras reales.
- [ ] Obtener coste de compra, material, merma, mano de obra, packaging, envío y comisiones por SKU.
- [ ] Definir PVP con IVA aplicable y margen objetivo, pedido mínimo y plazo.
- [ ] Definir quién responde las consultas y cómo llega cada lead al responsable.
- [ ] Confirmar textos legales, facturación y política de pedidos/devoluciones para productos personalizados.
- [ ] Verificar que el formulario Web3Forms está configurado y recibe consultas.
- [ ] Añadir fotos reales propias con autorización, alt descriptivo y formatos optimizados.
- [ ] Revisar móvil, accesibilidad, enlaces, meta title, canonical, sitemap, lint y build.
- [ ] Probar contacto y medición `generate_lead` / fuente `personalizados` antes de fusionar.

## Proceso operativo sugerido

1. Consulta: artículo, cantidad, archivo/nombre, fecha, entrega.
2. Revisión: disponibilidad, proveedor, técnica y coste integral.
3. Presupuesto: precio final con condiciones y plazos.
4. Aprobación: arte final y señal, si corresponde.
5. Producción / control de calidad / envío o recogida.
6. Registro de ingreso, coste real, tiempo empleado y beneficio por pedido.

### Cálculo de rentabilidad (sin precios supuestos)

`coste total = producto + personalización + preparación + merma + embalaje + transporte a cargo del negocio + comisiones + mano de obra`

`margen bruto = precio de venta sin impuestos - coste total`

`margen % = margen bruto / precio de venta sin impuestos × 100`

Comparar siempre margen en euros y tiempo invertido antes de ampliar catálogo.

## Auditoría técnica y decisiones de la primera versión

La PR #4 está abierta como borrador sobre `master`. Su revisión remota `d579bd2` añade la landing, el enlace de navegación, la atribución del formulario y esta guía. Partía del mismo `master` local, con cuatro commits propios. La propuesta inicial sustituyó Blog en el menú principal. La revisión local recupera ese enlace y amplía el rango del menú móvil para alojar ambas entradas. La prueba de navegador detectó que el filtro de eventos de GA4 convertía el origen de personalizados en contacto general. El filtro ya admite el valor específico.

- **Arquitectura.** Astro genera rutas estáticas desde `src/pages`. Tailwind y los componentes compartidos aportan estilos y estructura. Vercel sirve el resultado con barra final y conserva los redireccionamientos existentes. Inicio, servicios, proyectos, soluciones, blog, presupuesto, contacto y páginas legales comparten la estructura de GrupoClavD. La landing reutiliza cabecera, pie, contenedor y formulario.
- **Nombre.** ClavD Personaliza es la primera opción para revisión interna. “ClavD” aporta reconocimiento y “Personaliza” comunica la acción, aunque por sí solo describe poco el tipo de producto. **ClavD a Medida** suena cercano y admite nuevas familias, pero se solapa más con la oferta profesional de rotulación. **Personalizados GrupoClavD** explica de inmediato la procedencia, aunque diferencia menos la línea. La web usa “Productos personalizados” mientras se elige la denominación y se comprueba su disponibilidad. La URL puede conservarse al elegir nombre.
- **Dirección visual.** Crema y verde de baja saturación, titulares con serifa y una composición centrada en encargos. La cabecera y el pie mantienen visible la relación con GrupoClavD. Cuando haya material propio, incorporar fotos de muestra y detalles de acabado con proporciones consistentes, dimensiones declaradas, variantes responsive y texto alternativo. Reservar el tratamiento de logotipo, tipografía de marca y color definitivo para la revisión de identidad.
- **Navegación.** Menú interno por anclas para categorías, proceso y preguntas. El CTA llega al formulario dentro de la propia landing. El formulario conserva el acceso previo desde `/contacto/?area=personalizados`, incluye un campo de área en el correo y genera `generate_lead` con `lead_source=personalizados` tras el envío confirmado y con consentimiento. El canal inicial es el formulario. Evaluar WhatsApp cuando se acuerden el responsable de respuesta y el registro de conversaciones.
- **SEO.** Título y descripción orientados a Elche y Alicante, un encabezado principal, enlaces internos desde la navegación y el pie, canonical y sitemap heredados, y datos estructurados de organización y ruta de navegación. Revisar indexación y consultas de búsqueda tras la salida. Añadir datos de producto solo en fichas reales que tengan información suficiente.
- **Catálogo.** Las familias viven en `src/data/personalizedCategories.ts` con identificadores estables. Para la fase 3, añadir una fuente de fichas aprobadas con slug, familia, descripción, técnica, opciones, fotos propias y disponibilidad comprobada. Un generador de rutas de Astro puede producir `/personalizados/<producto>/` desde esas fichas cuando existan. Mantener el coste, el proveedor y el margen en el registro privado. Revisar la ficha completa antes de incorporarla a navegación y sitemap.

## Operación del piloto

Aprovechar Web3Forms y el buzón de GrupoClavD. Usar el campo «Área comercial» para clasificar y asignar consultas al responsable. Una hoja privada de cálculo es suficiente para iniciar el seguimiento. Puede usarse el servicio de hojas que ya gestione el equipo, con acceso limitado a las personas responsables.

| Pestaña | Campos mínimos |
| --- | --- |
| Solicitudes | ID, fecha, canal, contacto, familia, cantidad, fecha requerida, responsable y siguiente acción |
| Productos | SKU, familia, técnica, variantes, muestra aprobada, fecha de verificación y SKU del proveedor |
| Proveedores | Contacto comercial, referencias, coste, pedido mínimo, condiciones y fecha de revisión |
| Pedidos | ID de solicitud, SKU, precio sin IVA, costes previstos y reales, margen, aprobación del diseño, estado de producción y entrega |

Registrar los estados recibido, en valoración, presupuestado, aceptado, en producción, listo, entregado y cerrado. Vincular cada pedido al ID de su consulta y conservar la fecha de la última actualización. Revisar el piloto con solicitudes por categoría, presupuestos aceptados, unidades, margen real y tiempo por encargo. Usar `lead_source` en GA4 para separar conversiones con consentimiento. El registro operativo recoge también solicitudes sin consentimiento analítico y sigue siendo la referencia para ventas.

## Decisiones para avanzar por fases

1. **Identidad.** Revisar nombre, aval de GrupoClavD y responsabilidad comercial.
2. **Landing.** Validar diseño y destinatario del buzón. Hacer una prueba real de entrega cuando se acuerde con el responsable.
3. **Catálogo.** Verificar muestras, costes, márgenes, fotos y condiciones antes de publicar fichas.
4. **Captación y ventas.** Preparar el registro privado y el informe de origen en GA4, verificar atribución y comenzar a medir la conversión de presupuesto a pedido.
5. **Ampliación.** Valorar tienda, automatización y nuevas familias a partir del volumen, rentabilidad y carga de gestión observados.
