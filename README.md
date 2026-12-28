# Portfolio Arnau Ruiz Roca · 2.0

GitHub Pages sirve `docs/`. Las páginas se generan; no edites los `.html` a mano.

    pip install pillow
    python3 src/build.py

| Qué quieres cambiar | Dónde |
| --- | --- |
| Textos (ES, EN, 日本語 juntos en cada `T(...)`) | `src/pages1.py`, `src/pages2.py` |
| Correo, LinkedIn, CV | `src/data/contact.json` |
| Eventos del mapa | `src/data/learn2pf-events.json` |
| Seguidores de 5th | `docs/data/5th-public-metrics.json` |
| Colores, tipografía, diseño | `src/site.css` |
| Interacción | `src/site.js` |
| Fotos: original en `docs/img/`, nombre en `src/images.py` | `python3 src/images.py` |

**Añadir un evento:** copia un bloque dentro de su zona y cambia año, mes, tipo, nombre y enlace. Las cifras, el mapa y los filtros se recalculan. Tipos: `charla`, `aula`, `feria`, `visita`, `presentacion`, `entrega` (`aula`, `presentacion` y `entrega` cuentan como libro). Una zona nueva necesita también su punto: `src/map.mjs`.

Las URL públicas son las mismas que antes. La versión anterior está en la etiqueta `antes-portfolio-2`.

## Novedades de la 2.1

- `src/pages1.py`: `PK` define las cuatro cumbres; `ridge()` la navegación al pie.
- `src/pages2.py`: `visor()` contiene los 19 posts de las cuatro cuentas; `areels()` los reels de Antoni; `growth()` la gráfica, que lee `docs/data/5th-public-metrics.json`.
- `src/orgs.py`: las 85 organizaciones, con el texto que las relaciona con los eventos del mapa. Los logos van en `docs/img/v2/logos-2480.webp` en el mismo orden.
- `docs/video/`: vídeos sin sonido y comprimidos. Solo se cargan al llegar al visor.

## 2.2

- Portada: `index()` en `src/pages1.py`. Las montañas ocupan toda la pantalla; el sol pasa por las cuatro y sigue al cursor. La ruta con scroll se ha retirado.
- Caso del libro: `libro()` en `src/pages2.py`. Fotos y datos de las crónicas de antoniruiz.com.
