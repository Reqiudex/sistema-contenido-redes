# Sistema de Contenido para Redes y SEO

Herramienta web para que **una sola persona** pueda planificar, escribir y diseñar el contenido de una marca en **Facebook, Instagram, TikTok y LinkedIn**, y redactar **artículos SEO**, sin depender de una agencia y con la misma línea gráfica en todas las piezas.

Viene configurada con el caso de **CERICE 360** (sistemas a la medida, IA privada y servidores) y su línea **Cherry Tech** (alquiler de PCs gamer y servicio técnico), de Santa Cruz, Bolivia. Todo se puede reemplazar con los datos de cualquier otra marca.

## ¿Para qué sirve?

- **Ordenar qué publicar:** del diagnóstico del negocio salen de 4 a 6 pilares de contenido, cada uno con su porcentaje, público y meta de 10 ideas.
- **Escribir más rápido:** genera prompts listos para pegar en un asistente de redacción (artículo SEO, LinkedIn, Facebook, Instagram y TikTok). Cada uno lleva la marca, el pilar, el formato de la red y reglas para que el texto suene natural.
- **Revisar el SEO:** pegas el artículo y la hoja valida título, descripción, enlace, imagen y densidad de la palabra clave (meta 1,5 %).
- **Mantener la marca:** un JSON maestro guarda colores, tipografía, tono, logo y prohibiciones. Se valida y se usa en todas las piezas.
- **Crear imágenes:** una idea en cinco formatos de red, dibujada en el navegador con los colores de la marca.
- **Seguir el trabajo:** tablero de piezas (Ideas, Borrador, Aprobado, Publicado), calendario mensual, brief para quien edita los videos y estructura de carpetas.

## Secciones

| Sección | Qué hace |
|---|---|
| Inicio | Flujo de trabajo, manual de uso, lista de revisión y respaldo de datos |
| Diagnóstico | 8 preguntas sobre el negocio y matriz de competencia |
| Pilares | Pilares de contenido con porcentaje real frente a la meta |
| Tablero | Piezas por estado, filtros por red y pilar, nombre de archivo automático |
| Imágenes | Plantillas (titular, testimonio, dato) en 5 tamaños de red |
| Superprompts | Generador por red y para artículos SEO |
| Validador SEO | Revisión automática del artículo y banco de palabras clave |
| JSON de marca | Editor y validador de la línea gráfica (varias marcas) |
| Calendario | Piezas por mes y peso de cada pilar |
| Sitio web | Mapa del sitio y bocetos ligados a los campos SEO |
| Carpetas | Árbol de carpetas generado con los pilares |

## Cómo usarlo

1. Abre `app/index.html` en Chrome, Edge o Firefox. No necesita instalar nada ni servidor.
2. En **Diagnóstico**, pulsa «Cargar el diagnóstico de ejemplo» o responde las preguntas de tu negocio.
3. En **Pilares**, usa los de ejemplo o crea los tuyos.
4. En **JSON de marca**, carga los ejemplos o pega tu propia marca.
5. En **Superprompts**, escribe el tema, copia el resultado y pégalo en tu asistente de redacción.
6. Pega la respuesta en el **Tablero**; si es un artículo, revísalo en el **Validador SEO**.
7. Copia el **respaldo** de vez en cuando: los datos se guardan solo en tu navegador.

## Técnica

- HTML, CSS y JavaScript puro, sin dependencias ni servidor.
- Estado guardado en `localStorage`, con respaldo y restauración en JSON.
- Imágenes dibujadas con `<canvas>`.
- Modo claro y oscuro, pensado primero para celular.

```
app/
  index.html    estructura de la página
  styles.css    estilos (claro y oscuro)
  data.js       redes, formatos, reglas y marcas de ejemplo
  negocio.js    diagnóstico y pilares de ejemplo (CERICE 360)
  core.js       validador SEO, lector de respuestas y generadores de prompts
  views.js      vistas de cada sección
  imagenes.js   creación de imágenes en 5 formatos
  app.js        estado, navegación y eventos
```

## Notas

- Las medidas de cada red cambian seguido: confírmalas en el centro de ayuda oficial antes de publicar (la app trae los enlaces).
- Los datos de ejemplo no incluyen información de clientes.

---

Desarrollado por **Luciano Ortubé** · [cerice360.com](https://cerice360.com)
