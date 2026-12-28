# Cerro Nevado

El selector muestra **Cerro Nevado** y conserva el identificador `highlands`. El paisaje conceptual se usó como referencia. El juego carga únicamente las láminas del directorio de entrega `nuevo escenario`, el cielo, el sol y la luna ya presentes en el proyecto.

La vista actual del estudio muestra el cielo, las cordilleras CN01 y CN02, el bosque lejano CN15, las colinas CN16, las formaciones rocosas CN17, Leia, el terreno y la niebla de primer plano CN14. Cada plano visible se puede ocultar por separado desde **Capas de Cerro Nevado**. CN20 está desactivado de forma inicial y su casilla lo carga al activarlo. El respaldo de los barrancos es independiente de CN20.

## Registro gráfico

Las láminas definitivas de entrega miden 2172 × 724. Las primeras copias de juego en [assets/cerro-nevado](../assets/cerro-nevado/) conservan el alfa a 1086 × 362. CN14–CN20 se cargan como WebP sin pérdida a 2172 × 724. Los recortes de Canvas usan las dimensiones de cada copia de juego.

| Lámina | Contenido y uso en el juego |
| --- | --- |
| CN01 | Cordillera lejana con tinte atmosférico claro. |
| CN02 | Segunda cordillera nevada, situada delante de CN01. |
| CN03 | Variante de laderas rocosas para el mismo plano intermedio. |
| CN04 | Textura de papel nevado tomada del interior de las cuatro variantes del sendero. |
| CN05 | Cuatro variantes de pino nevado para acompañar ocasionalmente a los grupos de CN18. |
| CN05B | Sus arbustos nevados, matas doradas y ramas con brotes morados se usan en la capa de vegetación de fondo. La lámina también aporta recursos a otros planos y al paso interactivo bajo ramas. |
| CN06 | Las plantas de la fila central y los hongos acompañan a la vegetación de CN05B detrás de Leia. Se reparten por tramos planos y pendientes transitables, con espacio respecto a los árboles, la señalética y los precipicios. La casilla **Arbustos, plantas y hongos** está activada por defecto. La lámina también aporta recursos al catálogo de obstáculos. |
| CN07 | Recortes interiores de nieve y facetas de roca de la franja con vegetación. |
| CN07-2 | Recortes interiores de nieve y facetas de roca de la variante con pinos. |
| CN08 | Recortes interiores de roca, formas de terreno, arco natural y tres rocas. El apoyo lejano del arco se dibuja detrás de Leia y el dintel con el apoyo cercano delante. Varias rocas son obstáculos. |
| CN09 | Los puentes colgantes conectan las dos orillas del primer barranco y de otros barrancos a lo largo del recorrido. Las señales de flechas y de montaña decoran sus accesos y algunos tramos planos. Las señales se pueden ocultar desde **Capas de Cerro Nevado**. |
| CN10A | Planta dorada para la decoración de superficie. El tronco y los cristales aportan obstáculos al catálogo. El campamento permanece fuera de la distribución ambiental. |
| CN10B | Cinco estados para caja, barril, bloque de hielo y roca nevada. Cada fila tiene su propia escala de referencia y se ancla a su base. |
| CN11 | Lámina de premios archivada. Cerro Nevado no tiene coleccionables. |
| CN12 | Nevada en tres planos. Los copos lejanos son pequeños y nítidos. Los cercanos son más grandes y escasos, caen más rápido y tienen bordes más desenfocados. La casilla **Nevada · CN12** está activada por defecto. |
| CN13 | Dos bordes nevados con carámbanos para las paredes de salida y llegada de cada barranco, incluidos los accesos al puente. |
| CN14 | Tres franjas translúcidas de niebla que se repiten a una cota fija del escenario y se dibujan delante de Leia y del terreno. |
| CN15 | Franja de bosque lejano con pinos sobre lomas. |
| CN16 | Colinas nevadas del sector boscoso. |
| CN17 | Franja de formaciones rocosas por debajo de las colinas CN16. |
| CN18 | Cuatro grupos de pinos decorativos apoyados en el terreno. Se colocan solo cuando su ancho completo cabe en un tramo plano, con margen junto a los precipicios. |
| CN19 | Dos composiciones laterales de primer plano, reservadas para la parte inferior del encuadre. |
| CN20 | Franja inferior del valle nevado con un respaldo opaco detrás de los barrancos. |
| EFECTOS | Nieve para carrera, aterrizaje y deslizamiento. También aporta viento, estelas blancas y azules para el Dash y acentos de hielo. |
| P02 | Seis recortes de hielo, seis de roca nevada, tres de madera y tres de nieve. Se integran en el mismo pool de partículas de destrucción que usa Valle de papel. |

## Integración

- `terrainChunk()` y `terrainHeight()` generan la superficie y sus brechas. La máscara de `highlandRoad()` usa los mismos vértices y prolonga la roca hasta la parte inferior del encuadre. Hay un puente de CN09 al comienzo y otro en cada bloque posterior de seis secciones, en una posición que varía según la semilla del terreno. Cada puente salva 520 unidades y el perfil de apoyo sigue el tablero curvo de la lámina. Los demás barrancos conservan sus pasos por salto, incluido el barranco ancho de cada bloque de cinco secciones.
- `roadObstacles()` delega el catálogo nevado a `snowObstaclesAlong()`. `obstacleAt()` conserva el barrido de colisiones, el deslizamiento y el impacto del Dash. La cámara y la recuperación por caída pasan por las funciones del juego.
- `snowTerrainPaths()` guarda una máscara por tramo continuo entre barrancos. La cara superior coincide con el perfil físico y la roca se retrae debajo de la cornisa. Los patrones de papel y roca conservan su origen en las coordenadas del mundo. `drawSnowCliffFace()` alinea CN13 con la cresta del terreno y desvanece los recortes hacia el interior y hacia abajo. Los carámbanos pueden sobresalir de la pared de roca.
- `snowGroundPose()` ajusta el apoyo visual de obstáculos y decoraciones a la pendiente. Los obstáculos entran ligeramente en la nieve y su contorno blanco de 3 px se prepara antes de separar las capas del paso.
- [snow-environment.js](../snow-environment.js) centraliza el parallax horizontal del cielo y los astros (0,00), CN01 (0,08), CN02 (0,12), CN03 (0,20), CN15 (0,30), CN16 (0,45), CN17 (0,50), CN20 (0,40), el terreno y sus árboles CN18 (1,00), y CN19 (1,15). Las configuraciones permiten ajustar anclajes, escalas, solapamientos, densidades, opacidades y tintes de día y noche.
- Los sectores decorativos se fijan con la semilla del terreno. Las franjas se preparan a partir de ventanas solapadas de los recursos originales y las variantes intermedias se mezclan en los límites entre sectores. CN20 también aporta profundidad bajo el borde de los barrancos. La vegetación de CN19 se reserva para zonas por debajo del camino, con margen respecto de Leia y los barrancos.
- La niebla CN14 se dibuja en coordenadas del escenario después del terreno, de Leia y de la vegetación de primer plano. Se acumula en tres capas con bordes suaves, una base a cota −137 y una altura de referencia de 72 unidades. La capa inferior es la más densa. Las capas se desplazan horizontalmente a 7, 12 y 18 unidades por segundo, de arriba abajo, con cambios graduales de opacidad. Al seguir una subida, la cámara puede dejar la niebla fuera del encuadre y volver a mostrarla durante la bajada. La variante baja predomina en la mezcla de tres franjas con solapamientos suaves. **Capas de Cerro Nevado** permite seleccionar la variante y ajustar la opacidad, la escala y la altura.
- El panel **Capas de Cerro Nevado** permite aislar cada plano del paisaje y cada variante intermedia, además de la roca, la nieve, los precipicios, la decoración, los obstáculos, Leia, la niebla, los copos, los efectos y la iluminación.
- Los perfiles de hielo, roca nevada y madera definen el giro, la gravedad y el rebote. El rebote usa la altura del terreno bajo cada fragmento. El destello celeste dura 150 ms y la sacudida del Canvas dura 180 ms, con 7,5 px horizontales y 4 px verticales al inicio.
