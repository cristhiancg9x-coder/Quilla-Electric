# Plan de palabras clave — quillaelectric.com

**Fuente:** autocompletado de Google Perú (hl=es, gl=pe), 28-11-2026. Datos en bruto: `keywords-autocompletado-google.json`.
El autocompletado muestra **qué busca la gente**, no cuánto. Para volúmenes exactos hace falta el Planificador de palabras clave de Google Ads o las consultas de Search Console (ver «Próximos pasos»).

## Hallazgos clave
1. **Con «arequipa» la demanda es pequeña pero muy comercial:** «electricista a domicilio arequipa», «electricista industrial arequipa», «electricista arequipa cayma», «electricista arequipa cerro colorado».
2. **La mayoría busca sin ciudad** («electricista cerca de mi», «luces de emergencia», «tablero eléctrico»): Google muestra resultados locales por ubicación → la **ficha de Google y las reseñas** deciden.
3. **Luces de emergencia gira en torno al certificado y la ITSE:** «certificado de operatividad de luces de emergencia», «quién firma el certificado…», «mantenimiento de luces de emergencia», «normativa peruana», «altura de instalación», «costo de instalación».
4. **Pozo a tierra** tiene mucha demanda (incluye «mantenimiento / certificado de pozo a tierra arequipa»), pero **no es un servicio de Quilla** → no se ataca.
5. **Distritos:** solo **Cayma** y **Cerro Colorado** aparecen en el autocompletado; los otros 9 distritos no muestran demanda propia.

## Mapa palabra clave → página (sin canibalización)
| Grupo (intención transaccional) | Palabra clave principal | Página |
|---|---|---|
| Electricista general | electricista a domicilio arequipa | `/` (portada) |
| Luces de emergencia | luces de emergencia arequipa | `/luces-de-emergencia-arequipa` |
| ↳ secundarias | instalación / mantenimiento de luces de emergencia, certificado de operatividad, ITSE, normativa peruana, altura, costo | misma página (H2/H3 y preguntas frecuentes) |
| Cableado | cableado eléctrico arequipa | `/cableado-electrico-arequipa` |
| ↳ secundarias | cambio de cableado eléctrico en casa (precio), cableado eléctrico para casa | misma página |
| Tableros | instalación de tablero eléctrico | `/instalacion-tablero-electrico-arequipa` (**nueva**) |
| ↳ secundarias | tablero eléctrico domiciliario, con diferencial, para casa, precio, llave de cuchilla | misma página |
| Fugas de corriente | fuga de corriente en casa | `/deteccion-fugas-corriente-arequipa` (**nueva**) |
| Extractores | instalación de extractor de aire para baño | `/instalacion-extractores-arequipa` |
| ↳ secundarias | extractor de baño con / sin salida al exterior, con temporizador / interruptor, extractor de cocina | misma página |
| Constructoras | electricista para edificios / acabados eléctricos | `/electricista-obras-civiles-arequipa` |
| Distritos con demanda | electricista cayma · electricista cerro colorado | `/electricista-cayma` · `/electricista-cerro-colorado` |

## Arquitectura actual
```
/ (Electricista a domicilio en Arequipa)
├── Servicios
│   ├── /luces-de-emergencia-arequipa
│   ├── /cableado-electrico-arequipa
│   ├── /instalacion-tablero-electrico-arequipa   ← nueva
│   ├── /deteccion-fugas-corriente-arequipa      ← nueva
│   ├── /instalacion-extractores-arequipa
│   └── /electricista-obras-civiles-arequipa (constructoras)
└── Distritos (11): prioridad Cayma y Cerro Colorado
```

## Próximas oportunidades (por orden)
1. ✅ **Hecho:** página de fugas de corriente (`/deteccion-fugas-corriente-arequipa`) para «fuga de corriente en casa», «detectar fuga de corriente en casa», «recibo de luz alto».
2. **Reforzar Cayma y Cerro Colorado** con contenido único (trabajos reales, fotos, 4–5 preguntas locales). Valorar unir los distritos sin demanda en una sola página de cobertura.
3. **Artículos de blog** que enlacen a cada servicio: «¿Por qué salta la llave?», «¿Cómo saber si tengo fuga de corriente?», «Extractor de baño sin ventana: ¿qué opción elegir?» (ya hay imágenes preparadas en `img/`).

## Próximos pasos que necesitan al dueño
- Exportar de **Search Console → Rendimiento → Consultas** (CSV de los últimos 3 meses) para ver por qué palabras ya aparece la web.
- Opcional: exportar ideas del **Planificador de palabras clave de Google Ads** (gratis con cuenta) para «electricista arequipa», «luces de emergencia», «tablero eléctrico», «extractor de baño».
