# 🎯 Ejemplos de Prompts - iTunes Music Helper

Esta guía contiene ejemplos detallados de cómo usar cada una de las 20 funciones del MCP Server en Cursor o Claude Desktop.

## 📋 Índice Rápido

- [Búsqueda](#-categoría-1-búsqueda)
- [Análisis](#-categoría-2-análisis)
- [Generadores](#-categoría-3-generadores)
- [Diversión](#-categoría-4-diversión)
- [Juegos](#-categoría-5-juegos)
- [Utilidades](#-categoría-6-utilidades)

---

## 🔍 Categoría 1: Búsqueda

### 1. search_songs

**Ejemplos de Prompts:**

```
Busca canciones de Bad Bunny
```

```
Encuentra las 15 mejores canciones de Taylor Swift
```

```
Busca "Despacito" en iTunes
```

```
Muéstrame canciones de rock en español
```

**Lo que hace:**
Busca canciones en iTunes y muestra nombre, artista, precio, género e ID.

**Cuándo usarlo:**
- Cuando quieres descubrir música nueva
- Para obtener el ID de una canción para otras funciones
- Para ver qué canciones tiene un artista en iTunes

---

### 2. search_artist

**Ejemplos de Prompts:**

```
Busca información de Coldplay
```

```
Muéstrame la discografía de Shakira
```

```
Dame información del artista Drake
```

```
¿Qué canciones tiene The Weeknd en su top 10?
```

**Lo que hace:**
Muestra información del artista, género principal y su top 10 de canciones con años de lanzamiento.

**Cuándo usarlo:**
- Para explorar la música de un artista específico
- Para obtener el ID del artista
- Para ver su evolución a través de los años

---

### 3. search_albums

**Ejemplos de Prompts:**

```
Busca álbumes de Pink Floyd
```

```
Encuentra álbumes de música clásica
```

```
Muéstrame los álbumes más recientes de pop
```

```
Busca álbumes de "Un Verano Sin Ti"
```

**Lo que hace:**
Lista álbumes con nombre, artista, año, número de canciones y precio.

**Cuándo usarlo:**
- Para explorar álbumes completos
- Para comparar precios de álbumes
- Para ver cuántas canciones tiene un álbum

---

### 4. get_song_details

**Ejemplos de Prompts:**

```
Dame los detalles de la canción ID 1440857781
```

```
Muéstrame información completa de la canción con ID 203709340
```

```
¿Cuánto cuesta y cuánto dura la canción ID 1445128496?
```

**Lo que hace:**
Muestra información completa: nombre, artista, álbum, precio, duración, género, fecha de lanzamiento.

**Cuándo usarlo:**
- Después de buscar canciones y querer más información
- Para verificar precios y duración
- Para obtener metadatos completos

---

### 5. search_by_genre

**Ejemplos de Prompts:**

```
Busca las mejores canciones de rock
```

```
Muéstrame música latina popular
```

```
Dame el top 20 de canciones de jazz
```

```
Encuentra música electrónica trending
```

**Lo que hace:**
Lista las canciones más populares de un género específico.

**Cuándo usarlo:**
- Para descubrir música por género
- Para explorar nuevos estilos musicales
- Para crear playlists temáticas

---

## 📊 Categoría 2: Análisis

### 6. battle_songs

**Ejemplos de Prompts:**

```
Compara en batalla la canción ID 1440857781 vs ID 203709340
```

```
Haz una batalla épica entre "Despacito" y "Shape of You" usando sus IDs
```

```
¿Cuál canción ganaría en una batalla: ID 1445128496 vs ID 1440857781?
```

**Nota:** Primero usa `search_songs` para obtener los IDs de las canciones que quieres comparar.

**Lo que hace:**
Compara dos canciones por precio, duración y fecha de lanzamiento, declarando ganadores en cada categoría.

**Cuándo usarlo:**
- Para debates musicales divertidos
- Para comparar canciones similares
- Para crear contenido entretenido

---

### 7. compare_artists

**Ejemplos de Prompts:**

```
Compara Bad Bunny vs Drake
```

```
¿Quién es mejor: Taylor Swift o Ariana Grande?
```

```
Haz una comparación entre The Beatles y The Rolling Stones
```

```
Compara las estadísticas de Coldplay vs Imagine Dragons
```

**Lo que hace:**
Compara número de canciones disponibles, precio promedio y géneros de dos artistas.

**Cuándo usarlo:**
- Para debates de quién es "mejor"
- Para análisis de mercado musical
- Para decisiones de compra

---

### 8. analyze_discography

**Ejemplos de Prompts:**

```
Analiza la carrera musical de Madonna
```

```
Dame un análisis completo de la discografía de David Bowie
```

```
¿Cuántos años ha estado activo Metallica?
```

```
Analiza la evolución musical de Kanye West
```

**Lo que hace:**
Analiza años activos, número de canciones, precio promedio, géneros y las canciones más caras.

**Cuándo usarlo:**
- Para estudiar la carrera de un artista
- Para análisis musical académico
- Para entender la evolución de precios

---

## 🎨 Categoría 3: Generadores

### 9. vibe_generator

**Ejemplos de Prompts:**

```
Genera una playlist para hacer ejercicio
```

```
Crea una playlist romántica de 15 canciones
```

```
Necesito música para concentrarme y estudiar
```

```
Dame vibes de fiesta con 20 canciones
```

```
Genera una playlist sad para llorar
```

```
Necesito música chill para relajarme
```

```
Crea una playlist en modo rage
```

**Moods disponibles:**
- `party` - Para fiestas y bailar
- `sad` - Para momentos melancólicos
- `workout` - Para ejercicio y gym
- `chill` - Para relajarse
- `romantic` - Para momentos románticos
- `focus` - Para concentrarse y estudiar
- `rage` - Para desahogarse con música pesada

**Lo que hace:**
Genera una playlist curada según tu estado de ánimo con emojis, descripciones y duración total.

**Cuándo usarlo:**
- Para cualquier actividad que necesite soundtrack
- Para descubrir música nueva según tu mood
- Para crear ambientes perfectos

---

### 10. time_machine

**Ejemplos de Prompts:**

```
Llévame a la música de 2010
```

```
Viaja al año 1995 y muéstrame los hits
```

```
Dame música pop de 2015
```

```
¿Qué canciones eran populares en 2008?
```

```
Muéstrame hits de rock del 2000
```

**Lo que hace:**
Viaja a un año específico y muestra los hits de ese año con contexto estadístico.

**Cuándo usarlo:**
- Nostalgia de una época específica
- Para fiestas temáticas de décadas
- Para investigación musical histórica

---

### 11. decade_throwback

**Ejemplos de Prompts:**

```
Muéstrame lo mejor de los 90s
```

```
Dame un throwback a los 80s
```

```
Viaja a la década de 2000
```

```
¿Qué música definió los 2010s?
```

```
Llévame a los clásicos de 1980
```

**Décadas disponibles:**
- 1980, 1990, 2000, 2010, 2020

**Lo que hace:**
Presenta los clásicos de toda una década con contexto cultural y descripción de la época.

**Cuándo usarlo:**
- Para explorar toda una era musical
- Para fiestas retro
- Para entender tendencias por década

---

## 🎭 Categoría 4: Diversión

### 12. roast_artist

**Ejemplos de Prompts:**

```
Roastea a Justin Bieber nivel medium
```

```
Hazle un roast savage a Nickelback
```

```
Dame un roast mild de Madonna
```

```
Destruye a [artista] con tus mejores roasts (nivel savage)
```

**Niveles disponibles:**
- `mild` - Suave y amigable
- `medium` - Equilibrado y chistoso (default)
- `savage` - Sin piedad, ultra intenso

**Lo que hace:**
Genera roasts cómicos basados en la discografía real del artista (años activos, número de canciones, precios, etc.)

**Cuándo usarlo:**
- Para entretenimiento
- Para debates musicales con humor
- Para contenido de redes sociales
- NOTA: Todo es en broma y con disclaimer al final

---

### 13. music_fortune_teller

**Ejemplos de Prompts:**

```
Dime mi fortuna musical
```

```
¿Qué me depara el destino musical hoy?
```

```
Dame una predicción musical
```

```
Consulta la bola mágica musical
```

**Lo que hace:**
Genera una "predicción" musical aleatoria y divertida sobre tu futuro con la música.

**Cuándo usarlo:**
- Para romper el hielo
- Para contenido entretenido
- Para empezar conversaciones sobre música

---

### 14. song_story_generator

**Ejemplos de Prompts:**

```
Cuéntame la historia detrás de la canción ID 1440857781
```

```
¿Cómo se creó la canción con ID 203709340?
```

```
Dame la backstory (inventada) de esta canción: ID 1445128496
```

**Lo que hace:**
Crea una historia ficticia completamente inventada pero entretenida sobre el origen de una canción.

**Cuándo usarlo:**
- Para entretenimiento puro
- Para imaginar orígenes alternativos
- Para contenido creativo
- NOTA: Totalmente inventado, incluye disclaimer

---

### 15. guilty_pleasures_finder

**Ejemplos de Prompts:**

```
Encuentra guilty pleasures del pop
```

```
Dame guilty pleasures musicales random
```

```
¿Cuáles son los guilty pleasures de música latina?
```

```
Muéstrame canciones vergonzosas pero geniales
```

**Lo que hace:**
Lista canciones con justificaciones chistosas de por qué son "guilty pleasures" y por qué las amas en secreto.

**Cuándo usarlo:**
- Para admitir tus gustos secretos
- Para descubrir música "vergonzosa" pero buena
- Para conversaciones divertidas sobre música

---

## 🎮 Categoría 5: Juegos

### 16. price_guessing_game

**Ejemplos de Prompts:**

```
Genera un juego de adivinar precios nivel difícil
```

```
Crea un price guessing game fácil
```

```
Juguemos a adivinar precios de canciones (medium)
```

**Niveles disponibles:**
- `easy` - Con 2 pistas
- `medium` - Con 1 pista (default)
- `hard` - Sin pistas

**Lo que hace:**
Presenta una canción con opciones múltiples de precios y pistas según dificultad. Revela la respuesta al final.

**Cuándo usarlo:**
- Para juegos interactivos
- Para aprender sobre precios de música
- Para entretenimiento educativo

---

### 17. music_trivia

**Ejemplos de Prompts:**

```
Dame trivia musical sobre artistas
```

```
Crea trivia de años de canciones nivel difícil
```

```
Genera preguntas de trivia de géneros musicales
```

```
Hazme una pregunta random de música
```

**Categorías disponibles:**
- `artist` - Adivina quién canta
- `year` - Adivina el año de lanzamiento
- `genre` - Adivina el género
- `random` - Categoría aleatoria (default)

**Niveles:**
- `easy`, `medium`, `hard`

**Lo que hace:**
Genera preguntas de trivia con opciones múltiples y revela la respuesta correcta con información adicional.

**Cuándo usarlo:**
- Para juegos de trivia
- Para aprender sobre música
- Para competencias amistosas

---

### 18. song_emoji_quiz

**Ejemplos de Prompts:**

```
Crea un quiz de emojis nivel medium
```

```
Dame una canción representada en emojis (difícil)
```

```
Genera un emoji quiz fácil
```

```
Juguemos a adivinar canciones por emojis
```

**Niveles disponibles:**
- `easy` - Canciones muy conocidas con pista
- `medium` - Canciones conocidas con pista (default)
- `hard` - Canciones menos conocidas sin pista

**Lo que hace:**
Muestra una canción representada con emojis para que adivines cuál es.

**Cuándo usarlo:**
- Para juegos visuales
- Para redes sociales
- Para entretenimiento rápido

---

## 🛠️ Categoría 6: Utilidades

### 19. calculate_playlist_stats

**Ejemplos de Prompts:**

```
Calcula las estadísticas de estas canciones: [1440857781, 203709340, 1445128496]
```

```
Dame el costo total de esta playlist: [ID1, ID2, ID3, ID4, ID5]
```

```
¿Cuánto dura esta lista de canciones? IDs: [...]
```

**Nota:** Primero necesitas obtener los IDs usando `search_songs`.

**Lo que hace:**
Calcula duración total, costo total, precio promedio, géneros presentes y lista todas las canciones.

**Cuándo usarlo:**
- Para planificar compras de música
- Para saber la duración de una playlist
- Para análisis de colecciones musicales

---

### 20. find_cheapest_songs

**Ejemplos de Prompts:**

```
Encuentra las canciones más baratas de Drake
```

```
¿Cuáles son las 5 canciones más económicas de Taylor Swift?
```

```
Muéstrame las 15 canciones más baratas de The Beatles
```

```
Dame las opciones más económicas de Coldplay
```

**Lo que hace:**
Lista las canciones más baratas de un artista ordenadas por precio, con año de lanzamiento y precio promedio.

**Cuándo usarlo:**
- Para comprar música con presupuesto limitado
- Para encontrar gangas
- Para análisis de precios

---

## 🎯 Combinaciones Avanzadas

### Flujo de trabajo típico:

**1. Descubrir música:**
```
Busca canciones de The Weeknd
```

**2. Obtener detalles:**
```
Dame detalles de la canción ID [obtenido en paso 1]
```

**3. Comparar:**
```
Compara en batalla esa canción vs otra que me guste
```

**4. Generar contenido:**
```
Cuéntame una historia inventada sobre esa canción
```

**5. Jugar:**
```
Crea un quiz de esa época musical
```

---

### Ejemplo de sesión completa:

```
Usuario: "Busca canciones de Bad Bunny"
[Obtiene lista con IDs]

Usuario: "Compara Bad Bunny vs Drake"
[Ve comparación de estadísticas]

Usuario: "Roastea a Justin Bieber nivel savage"
[Risas]

Usuario: "Genera una playlist para hacer ejercicio"
[Obtiene 10 canciones con mood workout]

Usuario: "Viaja a la música de 2015"
[Nostalgia hits]

Usuario: "Crea un juego de trivia difícil"
[Juega y se divierte]

Usuario: "Dime mi fortuna musical"
[Predicción random divertida]
```

---

## 💡 Tips para Mejores Resultados

### 1. Sé específico
❌ "Busca música"
✅ "Busca canciones de rock en español"

### 2. Usa límites cuando necesites
❌ "Busca canciones de Taylor Swift"
✅ "Busca las 20 mejores canciones de Taylor Swift"

### 3. Para batallas, primero busca los IDs
```
Paso 1: "Busca Despacito"
Paso 2: "Busca Shape of You"
Paso 3: "Compara en batalla ID1 vs ID2"
```

### 4. Combina funciones para workflows
```
1. Buscar artista
2. Analizar discografía
3. Encontrar canciones baratas
4. Calcular stats de tu selección
```

### 5. Experimenta con niveles de dificultad
```
"Crea trivia fácil" (para principiantes)
"Crea trivia hard" (para expertos)
```

---

## 🎉 ¡Hora de Experimentar!

Ahora que conoces todas las funciones y sus prompts, intenta:

1. **Crear tu propia playlist perfecta** usando vibe_generator
2. **Hacer un torneo de batallas** entre tus canciones favoritas
3. **Explorar décadas** con time_machine y decade_throwback
4. **Organizar una noche de trivia** con tus amigos
5. **Descubrir música barata** de tus artistas favoritos

## 🤔 ¿Necesitas Más Ideas?

Consulta los [ejercicios](exercises/) para aprender a crear tus propias funciones y modificar las existentes.

---

**¿Preguntas o sugerencias?** Abre un issue en GitHub o consulta la [documentación completa](README.md).
