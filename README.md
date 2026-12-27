# Leia · Endless Runner

Prototipo de un juego de desplazamiento lateral con Leia como protagonista. Incluye un visor para revisar y reordenar sus animaciones y un modo de prueba con obstáculos, premios y varios escenarios.

## Cómo abrirlo

Abre `index.html` en un navegador. El proyecto usa HTML, CSS, JavaScript y Canvas, sin pasos de instalación ni compilación.

Para subirlo a GitHub, usa el contenido de esta carpeta como raíz del repositorio. Si lo publicas con GitHub Pages, usa la raíz del repositorio como origen. Las imágenes se cargan con rutas relativas.

## Controles del modo de prueba

Pulsa **Probar en juego**. En el selector de fondo puedes elegir **Cerro Nevado** para recorrer el terreno procedural con cámara dinámica, pendientes y barrancos. Usa el doble salto en las brechas anchas.

Abre **Capas de Cerro Nevado** para revisar cada plano visual de forma independiente. Las casillas de ese panel no alteran las colisiones.

| Entrada | Acción |
| --- | --- |
| Espacio, ↑ o toque en el escenario | Saltar. Repite en el aire para hacer un doble salto. |
| D | Hacer dash. |
| S o ↓ | Deslizarse. |
| C y R | Probar un choque o colocar una roca, respectivamente. |
| 1 a 5 | Cambiar entre reposo, caminatas y carrera. |

## Archivos

- `index.html` contiene el visor, el modo de prueba y sus estilos.
- `snow-mountain.js` contiene las capas visuales, las láminas y el catálogo de Cerro Nevado.
- `assets/` contiene los fotogramas, fondos, efectos, obstáculos y premios que carga el juego.
- `arte/spritesheets/` contiene las 23 láminas de animación originales.
- `docs/` contiene las notas de diseño y producción, incluido el [documento maestro](docs/documento-maestro.md).
- El [registro de Cerro Nevado](docs/cerro-nevado.md) describe cada lámina y su uso en el juego.
