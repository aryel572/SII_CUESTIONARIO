# CUESTIONARIO_SII

Proyecto estático de cuestionarios interactivos para Sistemas de Información Integrados. Está construido únicamente con HTML, CSS y JavaScript puro, sin dependencias ni paso de compilación.

## Contenido

- `index.html` — índice general con acceso a los cinco cuestionarios y resumen de progreso.
- `cuestionarios/` — una página HTML por cuestionario completo.
- `datos/` — archivos JavaScript con las preguntas, alternativas, respuesta correcta y retroalimentación.
- `estilos.css` — estilos compartidos.
- `index.js` — lectura del progreso y reinicio desde el índice.
- `quiz.js` — navegación, selección, retroalimentación, guardado y reinicio dentro de cada cuestionario.

Cuestionarios incluidos:

1. Sesión 09 — Gestión de datos en sistemas integrados.
2. Sesión 10 — Arquitectura de nube, flujos inteligentes y minería de datos.
3. Sesión 11 — Sostenibilidad y responsabilidad social.
4. Sesión 12 — Procesos de negocios integrados.
5. Sesión 13 — Inteligencia artificial aplicada a los SII.

Cada cuestionario contiene 30 preguntas de respuesta única, con cuatro alternativas y retroalimentación específica para cada opción.

## Uso local

Abre `index.html` directamente en el navegador o sirve la carpeta con cualquier servidor estático:

```bash
python3 -m http.server 8000
```

Después visita `http://localhost:8000/`.

## Funcionamiento

- Puedes avanzar o retroceder libremente, hayas respondido o no la pregunta actual.
- También puedes saltar a cualquier pregunta desde el navegador numerado.
- Al elegir una alternativa se muestra si es correcta o incorrecta y su explicación específica.
- Puedes cambiar una respuesta; el marcador se actualiza.
- El progreso se guarda en `localStorage`, con una clave independiente por cuestionario.
- El botón **Reiniciar** borra exclusivamente el cuestionario abierto o seleccionado en el índice.
- Al completar las 30 respuestas aparece un resumen con el puntaje obtenido.

El progreso no sale del navegador: si cambias de dispositivo o navegador, deberás comenzar nuevamente.

## Publicación en GitHub Pages

1. Sube todo el contenido de esta carpeta a la raíz de un repositorio de GitHub.
2. En el repositorio, entra a **Settings → Pages**.
3. En **Build and deployment**, selecciona **Deploy from a branch**.
4. Elige la rama `main` y la carpeta `/ (root)`.
5. Guarda y abre la dirección generada por GitHub Pages.

No se requiere Node, npm ni ningún sistema de construcción.

## Estructura después de clonar

```text
CUESTIONARIO_SII/
├── index.html
├── estilos.css
├── index.js
├── quiz.js
├── datos/
│   ├── s09.js
│   ├── s10.js
│   ├── s11-sii.js
│   ├── s11-si2.js
│   └── s11-si3.js
├── cuestionarios/
│   ├── s09.html
│   ├── s10.html
│   ├── s11-sii.html
│   ├── s11-si2.html
│   └── s11-si3.html
├── README.md
└── LICENSE
```
