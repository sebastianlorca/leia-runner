# Generación de spritesheets --- Endless runner

## 1. Objetivo

Crear las animaciones 2D de la perrita protagonista de un videojuego de desplazamiento lateral automático, inspirado en Robot Unicorn Attack, con identidad visual propia.

## 2. Identidad gráfica

Utilizar la última ilustración aprobada como referencia oficial, junto con las fotografías originales.

-   Estilo cómic clásico estilizado, contornos negros gruesos, colores planos y sombras angulares.
-   Pelaje beige dorado y crema, orejas triangulares caídas, nariz negra y marcas oscuras sobre los ojos.
-   Ojos pequeños y perrunos, iris oscuro y pupila, sin blanco visible (salvo pequeños reflejos de luz).
-   Sin collar, arnés ni accesorios.
-   Anatomía cuadrúpeda; conservar rostro, silueta, cola, proporciones y paleta de la referencia.

## 3. Reglas de generación

-   Una imagen independiente por animación, horizontal, resolución objetivo 1536 × 1024 px.
-   Fondo transparente, sin sombras proyectadas, texto, etiquetas ni divisiones.
-   Vista lateral orientada hacia la derecha; usar el mismo ángulo en todas las animaciones.
-   Mantener escala corporal y línea de suelo comunes; permitir desplazamiento vertical en saltos.
-   Distribuir los frames en una fila, con separación suficiente. Si los ciclos largos requieren más espacio, solicitar aprobación para cambiar la distribución o resolución.
-   No recortar patas, orejas ni cola. No modificar la anatomía para llenar el espacio.
-   Separar los efectos de velocidad y partículas del personaje.
-   Cada cuadro debe ser una fase consecutiva; evitar duplicar el primer cuadro al final de los ciclos.

## 4. Registro de entregas

  ID   Animación              Frames Archivo               Estado
  ---- -------------------- -------- --------------------- -----------
  01   Reposo de pie               4 `idle_standing.png`   Pendiente
  02   Reposo acostada             4 `idle_lying.png`      Pendiente
  03   Caminar                     6 `walk.png`            Pendiente
  04   Correr                      8 `run.png`             Pendiente
  05   Salto                       5 `jump.png`            Pendiente
  06   Doble salto                 4 `double_jump.png`     Pendiente
  07   Aceleración (Dash)          6 `dash.png`            Pendiente
  08   Aterrizaje                  4 `land.png`            Pendiente
  09   Deslizamiento               4 `slide.png`           Pendiente
  10   Recibir daño                3 `hit.png`             Pendiente
  11   Derrota                     5 `defeat.png`          Pendiente
  12   Celebración                 6 `victory.png`         Pendiente
  13   Ladrar                      4 `bark.png`            Pendiente
  14   Sentarse                    4 `sit.png`             Pendiente
       **Total**              **67** **14 spritesheets**   

## 5. Poses cuadro por cuadro

Las siguientes poses son propuestas de producción y pueden ajustarse tras revisar cada resultado.

### 01. Reposo de pie --- 4 frames

1.  Postura natural sobre cuatro patas.
2.  Inspiración suave, pecho ligeramente elevado.
3.  Parpadeo y leve movimiento de orejas.
4.  Regreso a la postura inicial.

### 02. Reposo acostada --- 4 frames

1.  Acostada con cabeza levantada.
2.  Respiración suave.
3.  Parpadeo relajado.
4.  Regreso a la postura inicial.

### 03. Caminar --- 6 frames

1.  Pata delantera izquierda adelantada.
2.  Transferencia de peso.
3.  Paso intermedio.
4.  Pata delantera derecha adelantada.
5.  Transferencia de peso opuesta.
6.  Paso intermedio hacia el inicio.

### 04. Correr --- 8 frames

1.  Extensión delantera.
2.  Contacto delantero.
3.  Compresión corporal.
4.  Recogida de patas.
5.  Impulso trasero.
6.  Extensión en el aire.
7.  Avance de patas delanteras.
8.  Preparación del siguiente contacto.

### 05. Salto --- 5 frames

1.  Flexión preparatoria.
2.  Impulso de patas traseras.
3.  Ascenso con patas recogidas.
4.  Punto máximo.
5.  Descenso con patas delanteras extendidas.

### 06. Doble salto --- 4 frames

1.  Posición aérea inicial.
2.  Recogida de patas.
3.  Nuevo impulso aéreo estilizado.
4.  Extensión y preparación del descenso.

### 07. Aceleración (Dash) --- 6 frames

1.  Preparación inclinada hacia delante.
2.  Impulso explosivo.
3.  Extensión horizontal.
4.  Máxima velocidad.
5.  Reducción de velocidad.
6.  Transición a carrera.

### 08. Aterrizaje --- 4 frames

1.  Patas delanteras próximas al suelo.
2.  Contacto delantero.
3.  Amortiguación con las cuatro patas.
4.  Recuperación de postura.

### 09. Deslizamiento --- 4 frames

1.  Descenso del cuerpo.
2.  Patas flexionadas y cuerpo bajo.
3.  Deslizamiento horizontal.
4.  Recuperación hacia carrera.

### 10. Recibir daño --- 3 frames

1.  Reacción de sorpresa.
2.  Retroceso corporal.
3.  Recuperación del equilibrio.

### 11. Derrota --- 5 frames

1.  Pérdida de equilibrio.
2.  Descenso corporal.
3.  Caída lateral suave.
4.  Cuerpo acostado.
5.  Reposo final con expresión triste.

### 12. Celebración --- 6 frames

1.  Postura alerta y alegre.
2.  Flexión de preparación.
3.  Salto de alegría.
4.  Patas levantadas en el aire.
5.  Aterrizaje.
6.  Cola levantada y expresión feliz.

### 13. Ladrar --- 4 frames

1.  Postura alerta.
2.  Apertura de boca.
3.  Ladrido con cabeza ligeramente elevada.
4.  Cierre de boca.

### 14. Sentarse --- 4 frames

1.  Postura de pie.
2.  Descenso de cadera.
3.  Flexión de patas traseras.
4.  Posición sentada final.

## 6. Control de calidad y flujo de trabajo

-   [ ] Confirmar la ilustración oficial del personaje antes de comenzar.
-   [ ] Generar únicamente la animación solicitada.
-   [ ] Verificar cantidad de cuadros, identidad, anatomía, colores y transparencia.
-   [ ] Comprobar que las patas, cola y orejas no se corten ni se superpongan con otros cuadros.
-   [ ] Revisar continuidad del movimiento y alineación de los puntos de apoyo.
-   [ ] Probar el ciclo animado cuando corresponda.
-   [ ] Esperar aprobación antes de avanzar o regenerar.
-   [ ] Actualizar el estado de la entrega.

## 7. Integración en el videojuego

Recortar los frames en celdas de dimensiones uniformes por animación, conservando un punto de anclaje común. Guardar los PNG con canal alfa. Los ciclos de reposo, caminata y carrera deben poder repetirse de forma continua. El salto, doble salto, dash, aterrizaje, daño y derrota se reproducen según el estado del personaje. La velocidad de reproducción se ajustará durante las pruebas del juego.
