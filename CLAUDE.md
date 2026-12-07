# jonathanlegal.do — convenciones

Sitio estático en GitHub Pages (rama `main`). Portada: `index.html`; artículos en `articulos/<slug>.html`; imágenes en `img/`.

## Cada artículo nuevo debe llevar SIEMPRE
- Botones para compartir: `<div class="share"></div>` solo al final del texto, después del aviso y antes de "Volver a los artículos" (no debajo de la firma), más `<script src="/js/share.js" defer></script>` antes de `</body>`.
- Vista previa en redes: `link rel="canonical"`, `og:type=article`, `og:site_name`, `og:locale=es_DO`, `og:title`, `og:description`, `og:url`, `og:image` (PNG 1200×630, URL absoluta), `og:image:alt`, `twitter:card=summary_large_image`.
- Una imagen original del tema en `img/<slug>.png` (1200×630), usada en el artículo, en `og:image` y como `img` de la tarjeta en la portada.
- El aviso de que las opiniones son personales y no institucionales.
- Estadísticas de visitas (GoatCounter, cuenta "jonathanlegal"): `<script data-goatcounter="https://jonathanlegal.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>` antes de `</body>`. Toda página nueva del sitio lo lleva.
- Una entrada en el arreglo `posts` de `index.html` (t, d, m, title, ex, url, img).

## Otras reglas
- Información personal: solo la que aparece en el CV del autor.
- No pronunciarse sobre casos en curso.
