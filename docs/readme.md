# Colorfly Studio

Aplicación web interactiva desarrollada con **HTML5**, **CSS3** y **JavaScript vainilla** como Proyecto Integrador del Módulo 1. Permite generar paletas de colores según tamaño, formato y regla cromática, visualizar los colores acromáticos de soporte (blanco y negro) y copiar los códigos al portapapeles.

## Demo en vivo

- **GitHub Pages:** [Ver demo de Colorfly Studio](https://shellsyfranco.github.io/ProyectoM1_ShellsyFranco/)

### Capturas del flujo principal

![Vista principal de la aplicación](docs/capturas/vista-principal.MPEG-4)
![Paleta generada](docs/capturas/paleta-generada.png)
![Copiado de color y guardado de paleta](docs/capturas/copiado-guardar.mov)

---

## Funcionalidades

- **Tamaño de paleta:** permite seleccionar entre `3`, `6`, `8` o `9` colores.
- **Formato de color:** permite alternar entre `HEX`, `RGB` y `HSL`.
- **Reglas cromáticas:** incluye `Monocromática`, `Random`, `Complementaria` y `Análoga`.
- **Botón `Generar`:** crea la paleta de forma dinámica al hacer clic y oculta la guía inicial.
- **Colores de soporte o acromáticos:** muestra blanco y negro esenciales para contraste y lectura, adaptados al formato elegido.
- **Copiar y `Guardar paleta`:** al hacer clic sobre cualquier color se copia su código; con **Guardar paleta** se copian en orden todos los códigos generados junto con los colores base.
- **Microfeedback y accesibilidad:** muestra un aviso sutil en la esquina inferior derecha al copiar, vincula cada `<label>` con su `<select>` mediante `for` e `id` y mantiene visible el foco `:focus-visible`.

---

## Tecnologías utilizadas

- **HTML5:** estructura de la página y formularios/controles.
- **CSS3:** variables en `:root`, Flexbox, foco visible y adaptación *responsive* en pantallas pequeñas.
- **JavaScript:** generación de valores y combinaciones cromáticas, manipulación del DOM, eventos de clic y copiado al portapapeles.
- **Git, GitHub y GitHub Pages:** control de versiones, historial de commits y publicación del sitio estático.

---

## Estructura del proyecto

```text
ProyectoM1_ShellsyFranco/
├── index.html
├── app.js
├── css/
│   └── styles.css
├── docs/
│   ├── uso-de-ia.md
│   └── capturas/
│       ├── vista-principal.png
│       ├── paleta-generada.png
│       └── copiado-guardar.png
└── README.md
```

---

## Cómo usarla

1. Elige el **tamaño de paleta** (`3`, `6`, `8` o `9` colores).
2. Selecciona el **formato de color** (`HEX`, `RGB` o `HSL`).
3. Escoge la **regla cromática** (`Monocromática`, `Random`, `Complementaria` o `Análoga`).
4. Haz clic en **Generar**.
5. Haz clic sobre cualquier barra de color para copiar su código, o pulsa **Guardar paleta** para copiar todos los códigos en orden (incluidos blanco y negro).

---

## Cómo ejecutarla en local

1. Clona el repositorio en tu computadora:
   ```bash
   git clone https://github.com/ShellsyFranco/ProyectoM1_ShellsyFranco.git
   ```
2. Abre la carpeta del proyecto en **Visual Studio Code**.
3. Ejecuta `index.html` con **Live Server** (clic derecho > *Open with Live Server*).

---

## Cómo se desplegó en GitHub Pages

1. Se subió el proyecto a la rama `main` del repositorio en GitHub.
2. En **Settings → Pages**, se seleccionó **Branch: main** y **Folder: / (root)**.
3. Se guardaron los cambios para obtener la URL pública de la demo.

---

## Decisiones técnicas y desarrollo

- **Separación de archivos:** se organizó el proyecto en `index.html`, `css/styles.css` y `app.js` para mantener la estructura, los estilos y la lógica bien diferenciados.
- **Variedad visual entre colores:** en `app.js` se ajustaron los rangos de tono y luminosidad según la regla cromática elegida para que los colores de una misma paleta se distingan bien a simple vista.
- **Conversión entre formatos:** cada color generado y cada color base se puede mostrar y copiar en `HEX`, `RGB` o `HSL` de forma coherente.
- **Aviso sutil y foco visible:** se incorporó un aviso discreto abajo a la derecha al copiar y estilos de `:focus-visible` para mejorar la usabilidad.

---

## Uso de inteligencia artificial

El detalle de los apoyos y revisiones realizadas con IA se encuentra en [docs/uso-de-ia.md](docs/uso-de-ia.md).

---

## Posibles mejoras futuras

- Agregar bloqueo individual de colores al regenerar una paleta.
- Incorporar guardado persistente de paletas favoritas en `localStorage`.

---

## Autora

**Shellsy Franco** · [Perfil de GitHub](https://github.com/ShellsyFranco) · Proyecto Integrador – Módulo 1