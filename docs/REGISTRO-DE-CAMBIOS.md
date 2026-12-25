# Registro de cambios y guía para futuras mejoras — quillaelectric.com

> Documento interno. La carpeta `docs/` y todos los `.md` están en `.vercelignore`: **no se publican en la web y no afectan al SEO**.
> Antes de tocar contenido, leer también [CONTEXTO-NEGOCIO.md](CONTEXTO-NEGOCIO.md) (qué se puede y qué no se puede prometer) y [PLAN-PALABRAS-CLAVE.md](PLAN-PALABRAS-CLAVE.md) (qué palabra clave ataca cada página).

---

## 1. Estado actual (28-11-2026)

- **Dominio:** https://www.quillaelectric.com (Vercel, HTML estático, `cleanUrls`). El dominio antiguo `quillaelectric.site` **venció** y no redirige.
- **18 páginas indexables** (todas en `sitemap.xml`):
  - Portada `/`
  - Servicios (6): `/luces-de-emergencia-arequipa`, `/cableado-electrico-arequipa`, `/instalacion-tablero-electrico-arequipa`, `/deteccion-fugas-corriente-arequipa`, `/instalacion-extractores-arequipa`, `/electricista-obras-civiles-arequipa` (acabados para constructoras).
  - Distritos (11): `/electricista-<distrito>`.
- **Otras rutas públicas:** `/404.html` (noindex), `/descargas/quilla-electric-presentacion-constructoras.pdf`, `/llms.txt`, `/robots.txt`, `/sitemap.xml`.
- **Auditoría SEO (28-11-2026): 74/100.** Técnico 82 · Contenido 54 · On-page 78 · Schema 84 · Rendimiento 92 · IA 64 · Imágenes 85 · Local 46. La nota es **anterior** a las páginas nuevas y a la reescritura de luces de emergencia; repetir la auditoría para medir.
- **Primeros datos de Search Console (21–26 nov 2026):** 51 impresiones, 4 clics, posición media 4,9. «electricista arequipa» en el puesto ~6,7. La página más mostrada es Cercado.

---

## 2. Historial de cambios (commits en `main`)

| Fecha | Commit | Qué se hizo |
|---|---|---|
| 28-11-2026 | `0d20064` | Reenfoque de la portada y de la página de constructoras (acabados). Nuevas páginas de **cableado** y **extractores**. Schema: un único `Electrician` (`#business`) y `Service` en las demás páginas. Breadcrumb visible. Dimensiones de imagen corregidas. `og:image` en JPG. |
| 28-11-2026 | (sin commit propio) | Se quitó la animación que dejaba invisible la sección Servicios (`app.js` / `style.css`). |
| 28-11-2026 | `5f5cdf6` | Correcciones de la auditoría: comentario HTML roto que mostraba texto interno en la portada, `404.html` propia, `.vercelignore`, cabeceras de seguridad (CSP en Report-Only), sin «24h» en títulos de distrito, footer unificado, `WebSite`/`WebPage` en schema, Instagram. |
| 28-11-2026 | `854d1cb` | Datos del negocio: Equipo Quilla, RUC, correo, garantía y «precios accesibles» en footer, portada, servicios y schema. |
| 28-11-2026 | `059a25a` | Investigación de palabras clave (autocompletado de Google Perú). **Luces de emergencia reescrita** (ITSE, mantenimiento, certificado de operatividad sin prometer emitirlo). Nuevas páginas de **tableros** y **fugas de corriente**. **Pozo a tierra eliminado** de toda la web. `docs/CONTEXTO-NEGOCIO.md` y `docs/PLAN-PALABRAS-CLAVE.md`. |
| 28-11-2026 | `8ea6f3d` | Según Search Console: bloque «Más servicios en [distrito]» en los 11 distritos y 3 preguntas frecuentes nuevas en Cercado y Cayma. |
| 28-11-2026 | `ebd8cc2` | Presentaciones PDF (servicios y constructoras) con el logo de la web. PDF de constructoras descargable desde su página. |
| 28-11-2026 | `22dfebc` | Presentaciones sin fotos: tarjeta de contacto con QR y bloques de transparencia. PDF de la web actualizado (175 KB). |
| 30-11-2026 | `a2956ce` | Favicon: `favicon.ico` con 16/32/48 px y `img/favicon.svg` con fondo blanco. |
| 03-12-2026 | (este commit) | **Fotos reales de obra**: nueva foto de tablero (`tablero-distribucion-arequipa.webp`) en 15 páginas; 6 fotos nuevas en la galería de la portada; galería «Trabajos realizados en edificios» con 5 fotos en constructoras (sin videos, por decisión del dueño). |
| 06-12-2026 | (este commit) | **Videos animados en las 6 páginas de servicio**: sección «Mira este video» debajo del hero, con MP4 de 720p (~2 MB, `videos/`), portada `img/video-<servicio>.webp`, `preload="none"`, texto del video desplegable y schema `VideoObject`. CSS `.video-section`; `style.css?v=10` en todas las páginas. Los originales están en `QUILLA-ELECTRIC/marketing/videos`. |
| 07-12-2026 | (este commit) | **Instagram corregido**: el enlace apuntaba a `@quilla_electric`, que es la cuenta de otra persona. Ahora va a `instagram.com/quillaelectric` (la cuenta real, la misma de la ficha de Google) en las 19 páginas, `llms.txt` y `CONTEXTO-NEGOCIO.md`. |
| 11-12-2026 | (este commit) | **Rediseño visual (solo CSS)**: blanco, negro y amarillo suave; letra Figtree alojada en `/fuentes/` (20 KB, con precarga); foto real del tablero en la portada (solo en pantallas de 1000 px o más); tarjetas de servicio del mismo tamaño; distritos en lista compacta en celular; transiciones solo con CSS. `style.css` reescrita (`?v=11`). En el HTML solo cambió el `<head>` (precarga de la letra, versión y `theme-color`); textos, títulos, enlaces y schema siguen iguales. Las animaciones **no** ocultan contenido si el navegador no las admite: no volver a animar con JavaScript y opacidad 0. |
| 12-12-2026 | (este commit) | **Google Analytics 4** (`G-KJ3L3M12Q5`): la web nunca tuvo la etiqueta, por eso no llegaban datos. Se carga desde `app.js` (`?v=5`), solo en quillaelectric.com. CSP Report-Only actualizada. El enlace de WhatsApp que aparece tras el formulario ya no lleva los datos del cliente en su dirección, para que no lleguen a Analytics. |
| 12-12-2026 | (este commit) | **Conteo de contactos en Analytics**: eventos `clic_whatsapp` y `clic_llamar` desde `app.js` (`?v=6`), en todas las páginas y sin datos del cliente. |
| 22-12-2026 | (este commit) | **Tema de Navidad** en archivos aparte (`navidad.css` y `navidad.js?v=1`, enlazado en las 19 páginas): guirnalda de luces bajo la cabecera, gorro en el logo, nieve suave en la portada y botón «Poner música» con Jingle Bells hecho con Web Audio (sin archivo de audio, no suena solo, se detiene al cambiar de pestaña). **Se apaga solo desde el 07-01-2027**; después se pueden borrar los dos archivos y la línea `navidad.js` de cada página. Sin cambios en textos, SEO ni `style.css`. Respeta «reducir movimiento». |
| 22-12-2026 | (este commit) | **Correcciones**: el menú ya no se sale del borde entre 1000 y 1199 px (`style.css?v=12`; botón de Bustamante y Rivero más corto). **Se quitó el servicio de extractores**: página, video y portada borrados; `/instalacion-extractores-arequipa` redirige con 301 a la portada (`vercel.json`); tarjetas, pie, schema, preguntas, formularios, `sitemap.xml` y `llms.txt` ya no lo mencionan (el texto del video de constructoras sigue diciendo «extractores» porque es lo que dice la voz). **Nueva página `/picado-de-paredes-arequipa`** (picado y canaleteo para empotrar tubería de luces y tomacorrientes) con schema `Service`, `FAQPage` y migas; ocupa el lugar de extractores en la portada, distritos, 404 y constructoras. **Promo de fiestas** (10% en mano de obra hasta el 06-01-2027) dentro de `navidad.js?v=2`, así que desaparece sola con el tema. |
| 22-12-2026 | (este commit) | **Nueva paleta azul marino y amarillo** (`style.css?v=13`): el negro pasa a azul marino `#0f2a4a` (barra superior, títulos, botones, pie y bloque de contacto); la portada (`.hero`) ahora es azul marino con textos claros y el rayo amarillo; los fondos crema pasan a celeste muy claro `#eaf1f8`; el verde queda solo para WhatsApp. Igual que los videos y la portada de Facebook. `theme-color` a `#0f2a4a` en las 19 páginas; nieve blanca y botón de música en azul (`navidad.css?v=3`, `navidad.js?v=3`). Probado en 375/768/1024/1366 px: sin desbordes ni errores. |
| 23-12-2026 | (este commit) | **Impresos formales con la paleta azul marino**: nuevo PDF de constructoras en `descargas/` (servicios actualizados: picado de paredes en lugar de extractores) y tamaño del enlace a 374 KB en `electricista-obras-civiles-arequipa.html`. Tarjeta, tríptico y presentaciones viven en `marketing` (secciones 6, 6b y 6c). |
| 25-12-2026 | (este commit) | **Sin Yape ni Plin**: el dueño pidió quitarlos. Portada (ventajas, «Facilidad de Pago» y `paymentAccepted` del schema) ahora dice transferencia bancaria o efectivo. |

Commits anteriores relevantes: `51ee8e8` (15-11-2026) ya había eliminado afirmaciones falsas (pozo, INDECI, certificados) y fijado el horario lun–sáb 24 h; `54a091d` (22-11-2026) migró a quillaelectric.com.

---

## 3. Decisiones que NO se deben revertir

1. **No ofrecer pozo a tierra** (instalación, mantenimiento ni medición): el negocio no lo hace, aunque tenga mucha demanda en Google.
2. **No prometer certificados** (operatividad de luces de emergencia, pozo a tierra). Explicar que los firma un profesional habilitado (generalmente ingeniero colegiado).
3. **No publicar precios en cifras.** Mensaje: «precios accesibles, se conversan antes de empezar; cotización gratis».
4. **Garantía:** «Todo trabajo lo realizamos con garantía, porque somos técnicos especializados». No decir «garantía escrita» ni plazos.
5. **Único teléfono público:** 902 330 555. No publicar ningún otro número (ni en la web ni en documentos del repositorio, que está en GitHub).
6. **Sin reseñas, obras ni cifras inventadas.** El bloque de testimonios de la portada está comentado: activarlo solo con reseñas reales de Google.
7. **Factura:** la web dice «boleta y factura». Confirmado por el dueño el 12-12-2026: está en el Régimen MYPE Tributario (RMT), que permite emitir factura. Si cambia de régimen, revisar la web, schema, `llms.txt` y presentaciones.
8. **Sin cifras de normativa no verificadas** (por ejemplo, minutos de autonomía de luces de emergencia).
9. **Lo industrial** se menciona, pero sin página propia (el negocio lo hace solo ocasionalmente).
10. **URL `/electricista-obras-civiles-arequipa`:** se mantiene aunque el contenido sea «acabados para constructoras», porque ya está indexada. Si se cambia, añadir una redirección 301 en `vercel.json` y actualizar sitemap, schema, `llms.txt`, enlaces y presentaciones.

---

## 4. Estructura del proyecto

| Ruta | Para qué sirve | ¿Se publica? |
|---|---|---|
| `*.html`, `style.css`, `app.js`, `img/`, `favicon.ico` | La web | Sí |
| `sitemap.xml`, `robots.txt`, `llms.txt` | SEO y buscadores con IA | Sí |
| `descargas/` | PDF descargable para constructoras | Sí |
| `404.html` | Página de error (noindex) | Sí |
| `vercel.json` | Redirecciones, caché y cabeceras de seguridad | Configuración |
| `docs/` | Este registro, contexto del negocio, plan de palabras clave | **No** |
| `scripts/` | Google Apps Script del formulario y optimizador de imágenes | **No** |
| `raw_assets/` | Fotos originales (solo local, en `.gitignore`) | **No** |

**Fuera de este repositorio** (desde el 06-12-2026): presentaciones, tarjetas, videos y auditorías SEO están en `C:\PROYECTOS\QUILLA-ELECTRIC\marketing\` (ver su `LEEME.md`).

**Versionado de recursos:** al cambiar `style.css` o `app.js`, subir el número en todas las páginas (`style.css?v=11`, `app.js?v=4` al 11-12-2026). **Imágenes y letra:** `/img/` y `/fuentes/` se guardan en caché un año; para cambiar una foto, usar un **nombre de archivo nuevo**, no sobrescribir la antigua para que los navegadores no usen la copia vieja.

---

## 5. Cómo hacer cambios sin romper el SEO

Lista de comprobación antes de cada `git push`:

- [ ] Cada página mantiene **un solo `<h1>`**, `<title>` (≤ 60 car.) y `meta description` (≤ 160 car.) **únicos**.
- [ ] `canonical`, `og:url` y el `@id` del schema apuntan a la URL limpia de la página (`https://www.quillaelectric.com/<slug>`).
- [ ] Si cambian las preguntas frecuentes visibles, **actualizar también el `FAQPage` del JSON-LD** (deben coincidir).
- [ ] El JSON-LD es válido: un único `Electrician` en la portada (`#business`); las demás páginas usan `Service` con `provider` → `#business`.
- [ ] Página nueva: añadirla a `sitemap.xml`, `llms.txt`, al footer de **todas** las páginas, al bloque «Más servicios» de los distritos y, si es un servicio, a la portada.
- [ ] Ningún enlace interno roto (todas las URLs internas sin `.html`, empezando por `/`).
- [ ] Ninguna mención a pozo a tierra, certificados propios, precios en cifras ni teléfonos distintos.
- [ ] No hay comentarios HTML que contengan `<!--` o `-->` dentro (rompen el comentario y muestran texto en la página).
- [ ] Revisar en móvil (375 px): sin desbordes y con los botones de llamada y WhatsApp visibles.
- [ ] Tras publicar: en Search Console, reenviar `sitemap.xml` y pedir la indexación de las páginas cambiadas.

---

## 6. Presentaciones PDF

- **Estilo:** formal desde el 23-12-2026, igual que la tarjeta y el tríptico: azul marino `#0f2a4a` y blanco, amarillo solo en líneas finas, letra Figtree incluida en el PDF, sin emojis. Colores, logo, datos y servicios comunes en `QUILLA-ELECTRIC\marketing\_marca\marca.js`.
- **Carpeta:** `QUILLA-ELECTRIC\marketing\presentaciones\` (fuera de este repo).
- **Archivos:** `presentaciones/Quilla-Electric-presentacion-servicios.pdf` (7 pág.) y `presentaciones/Quilla-Electric-presentacion-constructoras.pdf` (6 pág.).
- **Copia pública:** `descargas/quilla-electric-presentacion-constructoras.pdf`, enlazada desde la página de constructoras. Si cambia el PDF, **copiarlo también aquí** y actualizar el tamaño en el texto del enlace.
- **Cómo regenerarlas:**
  1. `cd presentaciones/src` → `npm install` (instala `qrcode`, declarado en `package.json`).
  2. `node generar-presentaciones.js` → crea los HTML, los imprime a PDF con Edge y copia el de constructoras a `descargas/`. Luego actualizar el tamaño en el enlace de `electricista-obras-civiles-arequipa.html` (hoy 374 KB).
- Actualmente **no llevan fotos** (decisión del dueño). Cuando haya fotos reales de trabajos, se pueden volver a añadir.

---

## 6b. Tarjeta de presentación

- **Formato:** 9 × 5,5 cm horizontal (estándar en Perú). Versión formal del 23-12-2026 con la paleta azul marino de la web: frente azul marino con el logo centrado, nombre, línea amarilla fina y «Instalaciones eléctricas · Arequipa»; reverso blanco con teléfono, correo, web, RUC (boleta y factura), horario y garantía, QR a WhatsApp (mensaje «Hola, tengo su tarjeta») y franja azul con los 6 servicios actuales (con picado de paredes, sin extractores).
- **Carpeta:** `QUILLA-ELECTRIC\marketing\tarjetas\` (fuera de este repo).
- **Archivos:** `tarjetas/Quilla-Electric-tarjeta-imprenta.pdf` (2 pág. de 96 × 61 mm: 3 mm de sangrado por lado, para la imprenta) y `tarjetas/Quilla-Electric-tarjetas-hoja-A4.pdf` (8 por hoja con sangrado y marcas de corte; doble cara con volteo por borde largo).
- **Cómo regenerarla:** `cd tarjetas/src` → `npm install` → `node generar-tarjetas.js` (crea los PDF y la vista previa con Edge).
- Si cambia el teléfono, los servicios o «boleta y factura» (decisión 7), cambiarlo en `marketing/_marca/marca.js` y regenerar tarjeta, tríptico y presentaciones.

## 6c. Tríptico (brochure)

- **Formato:** A4 horizontal plegado en «C» (tipo carta), paneles de 100 / 100 / 97 mm (el de 97 mm es la solapa interior). PDF de 2 páginas de 303 × 216 mm (3 mm de sangrado): página 1 exterior (solapa «Por qué elegirnos», contacto con QR y portada), página 2 interior (quiénes somos y cómo trabajamos, los 6 servicios, constructoras y zonas).
- **Archivos:** `QUILLA-ELECTRIC\marketing\brochure\Quilla-Electric-triptico-A4.pdf` y vistas previas `triptico-vista-exterior.png` e `interior.png`.
- **Cómo regenerarlo:** `cd brochure/src` → `npm install` → `node generar-triptico.js`.

---

## 7. Pendientes (por orden de impacto)

**Del dueño (fuera del código):**
1. Reseñas reales en la ficha de Google (meta: 20–25 en 3 meses) y responderlas todas.
2. Ficha de Google: solo el 902 330 555, categoría «Electricista», servicios, zona de servicio y fotos reales.
3. ~~Confirmar con SUNAT si puede emitir factura.~~ Hecho el 12-12-2026 (RMT).
4. Directorios con datos idénticos: Páginas Amarillas Perú, Bing Places, Apple Business Connect.
5. Más fotos reales: del equipo y de extractores (ya hay 9 fotos de obra, desde el 03-12-2026).
6. Exportar Search Console → Rendimiento a **finales de diciembre de 2026** y comparar con la sección 1.

**De código (cuando haya material):**
1. Reemplazar el recuadro con emojis de «Quiénes te atienden» por una foto real del equipo.
2. Página «Proyectos» con obras reales (fotos, distrito, año, alcance).
3. Contenido único para Cayma y Cerro Colorado (los únicos distritos con búsquedas propias).
4. Blog: «¿Por qué salta la llave?», «extractor de baño sin ventana», «cómo detectar una fuga de corriente» (hay imágenes preparadas en `img/`).
5. Pasar la CSP de `Content-Security-Policy-Report-Only` a `Content-Security-Policy` cuando la consola no muestre avisos.
6. Opcional: rutas absolutas (`/style.css`, `/img/...`) en todas las páginas; IndexNow para Bing.
7. Repetir `/seo-audit https://www.quillaelectric.com` en 6–8 semanas.
