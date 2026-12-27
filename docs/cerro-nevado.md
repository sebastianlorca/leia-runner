# Cerro Nevado

El selector muestra **Cerro Nevado** y conserva el identificador `highlands`. El paisaje conceptual se usó como referencia. El juego carga únicamente las láminas del directorio de entrega `nuevo escenario`, el cielo, el sol y la luna ya presentes en el proyecto.

## Registro gráfico

Las diecinueve láminas originales se inspeccionaron sobre fondo oscuro para verificar sus siluetas y transparencias. Todas miden 2172 × 724. Las copias de juego en [assets/cerro-nevado](../assets/cerro-nevado/) conservan el alfa a 1086 × 362. Las coordenadas de [snow-mountain.js](../snow-mountain.js) corresponden a estas copias. Las láminas agrupadas se dibujan mediante recortes de Canvas.

| Lámina | Contenido y uso en el juego |
| --- | --- |
| CN01 | Cordillera lejana. Parallax de 0,071 y tinte atmosférico claro. |
| CN02 | Variante del plano intermedio, con parallax de 0,19. |
| CN03 | Variante de laderas rocosas para el mismo plano intermedio. |
| CN04 | Textura de papel nevado para el trazado continuo que sigue la superficie física. |
| CN05 | Cuatro pinos nevados para el bosque de fondo. |
| CN05B | Pinos, árboles desnudos, ramas, rocas, troncos y arbustos del relieve cercano. El paso bajo ramas usa un solo árbol, con el tronco apoyado en el sendero y su rama pintada delante de Leia. |
| CN06 | Rocas, plantas, arbustos, troncos y ramas. También aporta obstáculos bajos y una roca alta. |
| CN07 | Franja de nieve con vegetación conservada en el catálogo para futuras composiciones. |
| CN07-2 | Recortes interiores de roca para dar textura a la masa de montaña. |
| CN08 | Formas de terreno, arco natural y tres rocas. El apoyo lejano del arco se dibuja detrás de Leia y el dintel con el apoyo cercano delante. Varias rocas son obstáculos. |
| CN09 | Puentes, cercas, señales, banderas, muñeco de nieve y rocas para el paisaje de fondo. |
| CN10A | Campamento, hielo, tronco y otros elementos decorativos. El tronco y los cristales aportan obstáculos al catálogo. |
| CN10B | Cinco estados para caja, barril, bloque de hielo y roca nevada. Cada fila tiene su propia escala de referencia y se ancla a su base. |
| CN11 | Lámina de premios archivada. Cerro Nevado no tiene coleccionables. |
| CN12 | Seis formas de nieve ambiental. Las variantes geométricas también sirven como partículas brillantes de hielo. |
| CN13 | Textura de roca integrada en las paredes de salida y llegada. Las demás variantes se conservan en el catálogo. |
| CN14 | Franja de niebla tenue en el extremo inferior. Los barrancos usan un degradado de profundidad sin nubes. |
| EFECTOS | Nieve para carrera, aterrizaje y deslizamiento. También aporta viento, estelas blancas y azules para el Dash y acentos de hielo. |
| P02 | Seis recortes de hielo, seis de roca nevada, tres de madera y tres de nieve. Se integran en el mismo pool de partículas de destrucción que usa Valle de papel. |

## Integración

- `terrainChunk()` y `terrainHeight()` generan la superficie y sus brechas. La máscara de `highlandRoad()` usa los mismos vértices y prolonga la roca hasta la parte inferior del encuadre. Una de cada cinco secciones incluye un barranco ancho para el doble salto.
- `roadObstacles()` delega el catálogo nevado a `snowObstaclesAlong()`. `obstacleAt()` conserva el barrido de colisiones, el deslizamiento y el impacto del Dash. La cámara y la recuperación por caída pasan por las funciones del juego.
- `snowTerrainPaths()` separa roca, nieve y bordes. `paintSnowTexture()` ancla las texturas al mundo y `drawSnowCliffs()` integra los recortes de precipicios en sus extremos. Las cordilleras usan dos planos con tintes propios de día y noche. Leia conserva los colores de sus fotogramas.
- `snowGroundPose()` ajusta el apoyo visual de obstáculos y decoraciones a la pendiente. Los obstáculos entran ligeramente en la nieve y su contorno blanco de 3 px se prepara antes de separar las capas del paso.
- El panel **Capas de Cerro Nevado** permite aislar el cielo, cada cordillera, la roca, la nieve, los precipicios, la decoración, los obstáculos, Leia, la niebla, los copos, los efectos y la iluminación. Los cambios son visuales.
- Los perfiles de hielo, roca nevada y madera definen el giro, la gravedad y el rebote. El rebote usa la altura del terreno bajo cada fragmento. El destello celeste dura 150 ms y la sacudida del Canvas dura 180 ms, con 7,5 px horizontales y 4 px verticales al inicio.
