# Documento maestro — Endless runner papercraft

## 1. Objetivo y contexto
Crear un videojuego 2D de desplazamiento lateral automático inspirado en las mecánicas de Robot Unicorn Attack, con identidad artística propia. La protagonista es Leia, una perrita mestiza de aspecto similar a un labrador. El juego debe transmitir ternura, energía y aventura mediante una estética de papel recortado. No copiar recursos gráficos del juego de referencia.

## 2. Diseño oficial del personaje
El diseño definitivo todavía está pendiente de aprobación. Adjuntar fotografías originales de Leia y la ilustración papercraft elegida al retomar este proyecto.

- Cuerpo adulto, macizo, ancho, musculoso y ligeramente regordete; pecho amplio y patas robustas.
- Pelaje corto, pegado al cuerpo, beige claro y crema; evitar mechones, melena o aspecto esponjoso.
- Cola delgada, natural, sin volumen exagerado.
- Orejas triangulares caídas, con interior oscuro.
- Marcas oscuras pequeñas y distintivas sobre los ojos, como en las fotografías; no sustituirlas por cejas humanas arqueadas.
- Ojos cafés, expresivos pero de tamaño natural, iris oscuro y pupila, sin blanco visible salvo pequeños reflejos.
- Nariz negra, hocico de longitud natural y sombreado oscuro alrededor de la nariz y boca.
- Sin collar, arnés, ropa ni accesorios en el diseño base.
- Expresión tierna, animada y amigable, sin proporciones chibi, cabeza sobredimensionada ni anatomía de cachorro.

### Dirección artística
Papercraft cartoon: capas de papel recortado, textura fina de papel, bordes limpios, formas suaves y expresivas, sombras de contacto entre capas y paleta cálida. Evitar realismo fotográfico, pixel art, exceso de facetas, contornos blancos tipo sticker (salvo aprobación) y sombras proyectadas externas en sprites.

### Entregas previas a las animaciones
- [ ] Refinar propuestas papercraft y aprobar una variante.
- [ ] Crear ficha maestra (Character Turnaround Sheet): frente, perfil, tres cuartos y posterior, pose neutra.
- [ ] Crear ficha de expresiones: neutral, feliz, alerta, triste, sorprendida, parpadeo y ladrido.
- [ ] Fijar paleta oficial, proporciones y escala de referencia.

## 3. Mecánicas del juego
Carrera automática hacia la derecha, salto, doble salto y dash para destruir obstáculos. La velocidad aumenta progresivamente. Recoger premios suma puntos. Las plataformas y obstáculos aparecen de forma procedural o mediante segmentos predefinidos. El deslizamiento, las vidas y los multiplicadores son mecánicas opcionales pendientes de validación.

## 4. Registro de spritesheets del personaje

| ID | Animación | Frames | Archivo | Prioridad | Estado |
|---|---|---:|---|---|---|
| 01 | Reposo de pie | 4 | idle_standing.png | Media | Pendiente |
| 02 | Reposo acostada | 4 | idle_lying.png | Baja | Pendiente |
| 03 | Caminar | 6 | walk.png | Baja | Pendiente |
| 04 | Correr | 8 | run.png | Alta | Pendiente |
| 05 | Salto | 5 | jump.png | Alta | Pendiente |
| 06 | Doble salto | 4 | double_jump.png | Alta | Pendiente |
| 07 | Dash | 6 | dash.png | Alta | Pendiente |
| 08 | Aterrizaje | 4 | land.png | Alta | Pendiente |
| 09 | Deslizamiento | 4 | slide.png | Media | Pendiente |
| 10 | Recibir daño | 3 | hit.png | Media | Pendiente |
| 11 | Derrota | 5 | defeat.png | Alta | Pendiente |
| 12 | Celebración | 6 | victory.png | Media | Pendiente |
| 13 | Ladrar | 4 | bark.png | Baja | Pendiente |
| 14 | Sentarse | 4 | sit.png | Baja | Pendiente |
| 15 | Carrera máxima velocidad | 8 | sprint.png | Media | Pendiente |
| 16 | Caída al vacío | 4 | fall.png | Alta | Pendiente |
| 17 | Comer premio | 4 | eat.png | Baja | Pendiente |
| 18 | Sacudirse | 6 | shake.png | Baja | Pendiente |
| | Total | 89 | 18 spritesheets | | |

Las animaciones anteriores de estilo cómic no se consideran aprobadas para esta nueva dirección artística.

## 5. Poses cuadro por cuadro
Cada secuencia se lee de izquierda a derecha. Los ciclos deben cerrar sin duplicar exactamente el primer cuadro.

| ID | Secuencia de poses |
|---|---|
| 01 | 1. Postura natural; 2. inspiración; 3. parpadeo y leve movimiento de orejas; 4. transición a postura inicial. |
| 02 | 1. Acostada con cabeza levantada; 2. respiración; 3. parpadeo; 4. transición a reposo. |
| 03 | 1. Delantera izquierda adelantada; 2. transferencia de peso; 3. paso intermedio; 4. delantera derecha adelantada; 5. transferencia opuesta; 6. paso intermedio. |
| 04 | 1. Extensión delantera; 2. contacto delantero; 3. compresión; 4. recogida de patas; 5. impulso trasero; 6. extensión aérea; 7. avance delantero; 8. preparación del contacto. |
| 05 | 1. Flexión; 2. impulso trasero; 3. ascenso con patas recogidas; 4. punto máximo; 5. descenso con delanteras extendidas. |
| 06 | 1. Posición aérea; 2. recogida; 3. nuevo impulso estilizado; 4. extensión. |
| 07 | 1. Inclinación; 2. impulso explosivo; 3. extensión horizontal; 4. máxima velocidad; 5. desaceleración; 6. transición a carrera. |
| 08 | 1. Aproximación al suelo; 2. contacto delantero; 3. amortiguación; 4. recuperación. |
| 09 | 1. Descenso corporal; 2. flexión; 3. deslizamiento bajo; 4. recuperación. |
| 10 | 1. Sorpresa; 2. retroceso; 3. equilibrio. |
| 11 | 1. Desequilibrio; 2. descenso; 3. caída lateral suave; 4. acostada; 5. reposo triste. |
| 12 | 1. Alerta alegre; 2. flexión; 3. salto; 4. patas levantadas; 5. aterrizaje; 6. cola levantada y expresión feliz. |
| 13 | 1. Alerta; 2. apertura de boca; 3. ladrido con cabeza elevada; 4. cierre. |
| 14 | 1. De pie; 2. descenso de cadera; 3. flexión trasera; 4. sentada. |
| 15 | 8 fases de galope rápido con mayor extensión y frecuencia, sin deformar la anatomía. |
| 16 | 1. Pérdida de apoyo; 2. sorpresa; 3. patas extendidas; 4. descenso. |
| 17 | 1. Atención al premio; 2. acercamiento del hocico; 3. mordida; 4. satisfacción. |
| 18 | 1. Preparación; 2. giro de cabeza; 3. torsión de hombros; 4. movimiento opuesto; 5. movimiento de cola; 6. recuperación. |

## 6. Coleccionables
Galletas para perros (puntos), hueso dorado (premio especial), pelota de tenis (bonificación), corazones (vidas opcionales), huellas (multiplicador opcional). Cada objeto: 1–4 frames y efecto independiente de recolección.

## 7. Obstáculos
| Elemento | Acción |
|---|---|
| Rocas pequeñas, troncos y charcos | Saltar |
| Cajas de cartón y cristales mágicos | Destruir con dash |
| Acantilados | Salto o doble salto |
| Ramas bajas | Deslizamiento opcional |
| Muros de piedra | Evitar |

Cada obstáculo destructible necesita estado intacto y 4–6 cuadros de destrucción. Separar partículas del objeto.

## 8. Efectos visuales independientes
| Efecto | Frames |
|---|---:|
| Polvo al correr | 4 |
| Impulso de salto | 4 |
| Destello de doble salto | 5 |
| Estela de dash | 6 |
| Ondas de velocidad | 4 |
| Polvo de aterrizaje | 4 |
| Destrucción de obstáculos | 6 |
| Recolección | 4 |
| Impacto | 4 |
| Confeti de celebración | 6 |
| Total | 47 |

Usar recortes de papel, confeti y partículas estilizadas. No incorporar los efectos a los sprites corporales.

## 9. Escenarios y parallax
Crear capas independientes, repetibles horizontalmente y sin costuras visibles. Velocidades iniciales relativas al terreno:

| Capa | Velocidad |
|---|---:|
| Cielo, sol y nubes | 5% |
| Montañas lejanas | 15% |
| Colinas | 30% |
| Árboles y vegetación | 60% |
| Plataformas jugables | 100% |
| Vegetación en primer plano | 120% |

Temáticas propuestas: bosque encantado de papel, cerro y senderos, mundo de juguetes, ciudad de cartón, montañas flotantes, mundo de sueños y bosque nocturno con luciérnagas.

### Tiles modulares
Inicio, centro repetible y final de plataforma; plataforma flotante; pendiente ascendente y descendente; plataforma pequeña; muro; puente. Separar decoración de superficies de colisión. Mantener altura y conexiones compatibles.

## 10. Interfaz
Logo principal y reducido; retratos normal, feliz y triste; botones normal, hover y presionado; vidas llenas y vacías; contador de puntos; pantalla de inicio, pausa, Game Over, récord superado, tutorial de salto/dash y pantalla de carga con carrera. Mantener estética papercraft.

## 11. Especificaciones técnicas
- PNG con canal alfa como formato maestro; WebP con transparencia opcional para distribución.
- Una imagen independiente por animación; objetivo inicial horizontal 1536 × 1024 para generación, sujeto a cantidad de frames y espacio disponible.
- Distribuir en una fila cuando sea viable. Para ciclos largos, solicitar aprobación antes de cambiar a dos filas o ampliar resolución.
- Celdas uniformes de 512 × 512 px como propuesta de integración, no como resolución obligatoria de generación. Una fila de 8 celdas de ese tamaño requiere 4096 × 512 px; no deformar imágenes para encajarlas.
- Vista lateral hacia la derecha y mismo ángulo en todas las animaciones. Mantener escala corporal y línea de suelo; permitir desplazamiento vertical en saltos.
- Sin fondo, texto, etiquetas, separadores, sombras proyectadas ni recortes de extremidades.
- Mantener separación suficiente entre cuadros y anclaje común (por ejemplo, centro inferior de la celda). No recentrar cada pose de manera que provoque saltos visuales.
- Carrera: 12–16 FPS de animación como punto de partida; render del juego: 60 FPS.
- Reposo, caminata y carrera en bucle. Salto, doble salto, dash, aterrizaje, daño y derrota según estados del personaje. Separar física y colisiones de la animación.
- Posible implementación web: HTML5 Canvas y JavaScript; motor y arquitectura pendientes de decisión.

## 12. Orden de producción
1. Aprobar diseño definitivo, turnaround, expresiones y paleta.
2. Generar idle, carrera, salto, doble salto, dash, aterrizaje, derrota y caída.
3. Crear plataformas, obstáculos, coleccionables y VFX esenciales.
4. Probar un prototipo jugable con un escenario por capas.
5. Diseñar interfaz, logo y pantallas.
6. Completar animaciones secundarias, nuevos escenarios y skins opcionales.

## 13. Control de calidad por entrega
- [ ] Generar únicamente la animación o recurso solicitado.
- [ ] Verificar número exacto de cuadros y orden de poses.
- [ ] Comparar con ficha maestra: rostro, ojos, marcas sobre los ojos, cuerpo ancho, cola delgada, pelo corto y colores.
- [ ] Comprobar anatomía cuadrúpeda, ausencia de chibi y proporciones constantes.
- [ ] Comprobar transparencia real, bordes, separación y ausencia de recortes.
- [ ] Revisar escala, anclaje y continuidad; probar el ciclo cuando corresponda.
- [ ] Esperar aprobación antes de avanzar; actualizar estado del registro.

## 14. Instrucción para retomar en otro chat
Usa este documento como contexto maestro de producción. Adjuntaré fotografías de Leia y la ficha papercraft aprobada (si existe). No rediseñes el personaje ni cambies su estilo entre entregas. Si aún no existe ficha aprobada, ayúdame primero a refinarla. Cuando solicite una entrega por ID, genera exclusivamente esa animación, en una sola imagen estática con la cantidad exacta de frames indicada, fondo transparente y sin efectos externos. No avances a la siguiente entrega hasta que apruebe la actual. Si detectas limitaciones de resolución, distribución o consistencia, indícalas antes de cambiar el formato acordado.
