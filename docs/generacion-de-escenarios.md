# GENERACIÓN DE ESCENARIOS — LEIA ENDLESS RUNNER 2D

## 1. Objetivo

Crear los recursos gráficos de un escenario para un videojuego endless runner 2D de desplazamiento lateral automático, protagonizado por Leia.

El escenario debe representar un cerro natural con senderos de tierra, vegetación, árboles, arbustos y vistas panorámicas de montañas lejanas.

El escenario estará compuesto por siete capas gráficas independientes que permitirán implementar un sistema de desplazamiento parallax.

Utilizar las fichas adjuntas de Leia como referencia artística obligatoria.

## 2. Identidad gráfica obligatoria

El escenario debe pertenecer al mismo universo visual que Leia.

- Estilo papercraft de múltiples capas de papel recortado.
- Técnica visual de layered paper art y paper cut illustration.
- Texturas de papel y cartulina ligeramente granuladas.
- Bordes de papel limpios y definidos.
- Superposición de recortes para representar profundidad.
- Sombras suaves y naturales entre las capas de papel.
- Formas orgánicas y estilizadas.
- Colores naturales, cálidos y armoniosos.
- Apariencia artesanal, acogedora y aventurera.
- Calidad gráfica de videojuego 2D profesional.

### Restricciones artísticas

- No utilizar pixel art.
- No utilizar renderizado 3D.
- No utilizar realismo fotográfico.
- No utilizar acuarela.
- No utilizar contornos negros.
- No utilizar ilustraciones vectoriales completamente planas.
- No utilizar bordes blancos tipo sticker en los elementos del escenario.
- No utilizar colores fluorescentes.
- No modificar el estilo artístico entre las distintas capas.

Los bordes blancos tipo sticker estarán reservados exclusivamente para Leia y sus efectos visuales.

## 3. Escenario 01 — El cerro de papel

Representar un cerro natural inspirado en los senderos de la precordillera de Santiago de Chile.

Debe sentirse como un lugar donde una perrita podría salir a caminar, correr y explorar la naturaleza.

### Elementos ambientales

- Senderos de tierra compactada.
- Cerros de diferentes alturas.
- Cordillera visible en la distancia.
- Colinas verdes y ocres.
- Árboles de follaje irregular.
- Vegetación de tipo mediterráneo.
- Arbustos silvestres.
- Pastos verdes y secos.
- Pequeñas flores silvestres.
- Rocas y piedras naturales.
- Raíces y hojas secas.
- Nubes blancas de papel recortado.
- Cielo azul luminoso.

El ambiente debe transmitir libertad, tranquilidad, naturaleza y aventura.

Evitar que el escenario parezca una selva tropical, un bosque europeo de fantasía o un parque urbano artificial.

## 4. Paleta cromática

Mantener una paleta coherente con las fichas de Leia.

- Azul cielo.
- Azul turquesa.
- Azul grisáceo para montañas distantes.
- Blanco crema para nubes.
- Verde salvia.
- Verde oliva.
- Verde bosque.
- Verde pasto.
- Amarillo suave.
- Ocre natural.
- Beige tierra.
- Marrón cálido.
- Gris piedra.

Las capas lejanas deben utilizar colores más claros, fríos y desaturados.

Las capas cercanas deben presentar colores ligeramente más cálidos, definidos y contrastados.

El personaje debe destacar claramente sobre el escenario.

## 5. Composición y perspectiva

- Perspectiva lateral de videojuego 2D.
- Cámara fija, perpendicular al desplazamiento del personaje.
- Desplazamiento horizontal de izquierda a derecha.
- Composición panorámica.
- Profundidad mediante superposición de planos.
- Línea de horizonte coherente entre todas las capas.
- Terreno jugable ubicado aproximadamente en el 80 % de la altura de la pantalla.
- Espacio suficiente para las animaciones de salto y doble salto.
- Zona central visualmente despejada.
- Sin elementos decorativos que dificulten identificar al personaje o los obstáculos.

El sendero jugable debe verse lateralmente, no como un camino que se pierde hacia un punto de fuga.

Aunque el escenario represente un cerro, la superficie jugable debe mantenerse horizontal y continua para ser compatible con la física actual del videojuego.

Las pendientes, desniveles y alturas de los cerros se representarán principalmente mediante las capas de fondo.

## 6. Capas independientes del escenario

### CAPA 01 — Cielo y sol

Archivo: `bg_01_sky.png`

Velocidad parallax: 0 %.

Contenido:

- Cielo azul luminoso.
- Textura de papel sutil.
- Sol cálido de papel recortado.
- Variaciones cromáticas suaves.

No incluir nubes, montañas, árboles ni terreno.

Esta será la única capa completamente opaca.

### CAPA 02 — Nubes

Archivo: `bg_02_clouds.png`

Velocidad parallax: 5 %.

Contenido:

- Nubes blancas y crema.
- Diferentes tamaños y formas.
- Capas de papel superpuestas.
- Distribución natural y horizontal.
- Espacios transparentes entre las nubes.

No incluir cielo ni otros elementos ambientales.

Fondo completamente transparente.

### CAPA 03 — Cordillera y montañas lejanas

Archivo: `bg_03_mountains.png`

Velocidad parallax: 16 %.

Contenido:

- Cordillera visible desde el cerro.
- Montañas de diferentes alturas.
- Siluetas montañosas superpuestas.
- Tonos azules, turquesas y grisáceos.
- Algunas cumbres nevadas lejanas.
- Texturas de papel discretas.

Representar la distancia atmosférica mediante colores suaves y desaturados.

No incluir cielo, nubes, árboles cercanos ni terreno jugable.

Fondo transparente sobre la silueta montañosa.

### CAPA 04 — Cerros y colinas intermedias

Archivo: `bg_04_hills.png`

Velocidad parallax: 29 %.

Contenido:

- Cerros de formas naturales y redondeadas.
- Colinas verdes y ocres.
- Vegetación distante.
- Pequeñas siluetas de árboles y arbustos.
- Diferentes niveles de profundidad.
- Formaciones de papel recortado superpuestas.

Debe transmitir la sensación de estar recorriendo un cerro rodeado de otros cerros.

No incluir cielo ni terreno jugable.

Fondo transparente.

### CAPA 05 — Vegetación cercana

Archivo: `bg_05_forest.png`

Velocidad parallax: 52 %.

Contenido:

- Árboles de vegetación mediterránea.
- Quillayes, espinos y árboles de formas irregulares estilizadas.
- Arbustos silvestres.
- Rocas decorativas.
- Pastos naturales.
- Vegetación verde y seca.
- Pequeños grupos de flores.

Distribuir los elementos de manera irregular, dejando espacios abiertos que permitan observar las montañas y los cerros del fondo.

No crear una barrera continua de árboles que oculte completamente las capas anteriores.

Fondo transparente.

### CAPA 06 — Terreno jugable

Archivo: `bg_06_ground.png`

Velocidad parallax: 100 %.

Contenido:

- Sendero horizontal de tierra compactada.
- Superficie continua y nivelada.
- Bordes con pequeñas zonas de césped.
- Piedras pequeñas integradas al terreno.
- Capas inferiores de tierra recortada.
- Raíces pequeñas.
- Variaciones de textura y tonalidad.
- Apariencia de sendero natural de cerro.

La superficie superior debe coincidir exactamente con la línea de suelo del personaje.

No incorporar obstáculos que puedan confundirse con elementos de colisión.

No generar plataformas flotantes, precipicios ni desniveles en esta capa base.

Fondo transparente sobre la superficie del terreno.

### CAPA 07 — Vegetación de primer plano

Archivo: `bg_07_foreground.png`

Velocidad parallax: 125 %.

Contenido:

- Hojas cercanas.
- Pastos de mayor tamaño.
- Pequeñas flores.
- Arbustos bajos.
- Piedras decorativas.
- Ramas y vegetación silvestre.

Los elementos deben ubicarse principalmente en el borde inferior de la pantalla.

Esta capa se renderizará por delante de Leia para reforzar la sensación de profundidad, pero no debe ocultar su rostro ni dificultar la jugabilidad.

Fondo completamente transparente.

## 7. Requisitos técnicos obligatorios

- Resolución objetivo por capa: 3072 × 1024 píxeles.
- Relación de aspecto panorámica: 3:1.
- Si la resolución exacta no está disponible, utilizar el formato panorámico más cercano sin deformar los elementos.
- Formato PNG con canal alfa.
- Todas las capas deben compartir las mismas dimensiones finales.
- Mantener una referencia vertical común.
- No cambiar la escala de los elementos entre entregas.
- No centrar ni recortar automáticamente el contenido de cada capa.
- Sin textos.
- Sin numeración.
- Sin personajes.
- Sin animales.
- Sin interfaces.
- Sin logotipos.
- Sin marcos decorativos.
- Sin cuadrículas.
- Sin fondos blancos simulando transparencia.

### Repetición horizontal continua — Seamless

Las capas desplazables deben poder repetirse horizontalmente de manera indefinida.

- El extremo derecho debe conectar naturalmente con el extremo izquierdo.
- Mantener continuidad de alturas, colores, texturas y siluetas.
- Evitar cortes verticales visibles.
- Evitar cambios abruptos de iluminación.
- Evitar elementos cortados que no tengan continuidad en el extremo opuesto.
- No utilizar viñetas ni degradados laterales hacia negro o blanco.

Este requisito es fundamental para un videojuego endless runner.

## 8. Orden de renderizado

Desde el fondo hacia el primer plano:

1. Cielo y sol.
2. Nubes.
3. Cordillera y montañas lejanas.
4. Cerros y colinas intermedias.
5. Vegetación cercana.
6. Terreno jugable.
7. Leia, obstáculos, coleccionables y efectos.
8. Vegetación de primer plano.
9. Interfaz del videojuego.

## 9. Registro de entregas

| ID | Recurso | Archivo | Estado |
|---|---|---|---|
| 00 | Composición maestra | `bg_master.png` | Pendiente |
| 01 | Cielo y sol | `bg_01_sky.png` | Pendiente |
| 02 | Nubes | `bg_02_clouds.png` | Pendiente |
| 03 | Cordillera | `bg_03_mountains.png` | Pendiente |
| 04 | Cerros y colinas | `bg_04_hills.png` | Pendiente |
| 05 | Vegetación cercana | `bg_05_forest.png` | Pendiente |
| 06 | Terreno jugable | `bg_06_ground.png` | Pendiente |
| 07 | Primer plano | `bg_07_foreground.png` | Pendiente |

## 10. Flujo de trabajo

### Primera etapa — Composición maestra

Generar una única imagen panorámica del escenario completo, mostrando cómo se verían las siete capas superpuestas.

Esta imagen servirá como referencia oficial para:

- Composición.
- Estilo artístico.
- Paleta cromática.
- Escala de los elementos.
- Iluminación.
- Distribución de la vegetación.
- Altura del terreno.
- Profundidad visual.

Esperar mi aprobación antes de continuar.

### Segunda etapa — Generación de capas

Una vez aprobada la composición maestra, generar cada capa de manera independiente.

No reinterpretar ni rediseñar el escenario aprobado.

Cada capa debe conservar la estética, colores, escala, posición vertical y diseño de la composición maestra.

Generar únicamente la capa solicitada en cada entrega.

No generar variantes adicionales sin autorización.

### Tercera etapa — Control de calidad

Antes de avanzar a la siguiente entrega, verificar:

- [ ] Estilo papercraft consistente con Leia.
- [ ] Colores iguales a la composición maestra.
- [ ] Transparencia real cuando corresponda.
- [ ] Continuidad horizontal.
- [ ] Dimensiones y escala coherentes.
- [ ] Ausencia de elementos pertenecientes a otras capas.
- [ ] Compatibilidad visual con el sistema parallax.
- [ ] Ausencia de textos, personajes y elementos no solicitados.

## 11. Instrucción inicial

Antes de generar cualquier imagen, analizar las fichas adjuntas de Leia y confirmar que se comprende la identidad artística del videojuego.

No generar todavía las siete capas.

Comenzaremos únicamente con la entrega 00: composición maestra del escenario «El cerro de papel».

Esperar mi autorización para generar.