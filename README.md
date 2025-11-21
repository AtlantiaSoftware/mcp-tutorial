# 🎵 iTunes Music Helper - MCP Server

Servidor MCP que combina funcionalidad práctica con diversión para interactuar con la iTunes/Apple Music API. Perfecto para aprender a crear y usar MCP Servers con Cursor o Claude Desktop.

## 🚀 Inicio Rápido

### Requisitos
- Node.js 18+
- npm o yarn
- Cursor o Claude Desktop App

### Instalación

1. **Clona el repositorio:**
```bash
git clone https://github.com/tu-usuario/mcp-itunes-music-helper.git
cd mcp-itunes-music-helper
```

2. **Instala dependencias:**
```bash
npm install
```

3. **Compila el proyecto:**
```bash
npm run build
```

## 🔧 Configuración en Cursor/Claude

### Para Cursor

Agrega al archivo de configuración de MCP en Cursor (`~/.cursor/mcp_config.json`):

```json
{
  "mcpServers": {
    "itunes-music-helper": {
      "command": "node",
      "args": ["/ruta/completa/al/proyecto/build/index.js"]
    }
  }
}
```

### Para Claude Desktop

Agrega a `~/Library/Application Support/Claude/claude_desktop_config.json` (macOS):

```json
{
  "mcpServers": {
    "itunes-music-helper": {
      "command": "node",
      "args": ["/ruta/completa/al/proyecto/build/index.js"]
    }
  }
}
```

Después de configurar, reinicia Cursor o Claude Desktop.

## 📖 Funcionalidades (21 Tools)

### 🔍 Búsqueda (6 tools)
1. **search_songs** - Buscar canciones por palabra clave
2. **search_artist** - Información y top canciones de artistas
3. **search_albums** - Buscar álbumes
4. **get_song_details** - Detalles completos de una canción por ID
5. **search_by_genre** - Buscar canciones por género
6. **get_preview_url** - 🆕 Obtener URL de preview de audio (30 seg) para escuchar

### 📊 Análisis (3 tools)
7. **battle_songs** - Comparar dos canciones en batalla épica
8. **compare_artists** - Comparar estadísticas de artistas
9. **analyze_discography** - Análisis completo de discografía

### 🎨 Generadores (3 tools)
10. **vibe_generator** - Playlists personalizadas por mood
11. **time_machine** - Hits de un año específico
12. **decade_throwback** - Música de una década completa

### 🎭 Diversión (4 tools)
13. **roast_artist** - Roasts cómicos de artistas
14. **music_fortune_teller** - Predicciones musicales aleatorias
15. **song_story_generator** - Historias ficticias de canciones
16. **guilty_pleasures_finder** - Encuentra guilty pleasures

### 🎮 Juegos (3 tools)
17. **price_guessing_game** - Adivina precios de canciones
18. **music_trivia** - Trivia musical interactiva
19. **song_emoji_quiz** - Adivina canciones por emojis

### 🛠️ Utilidades (2 tools)
20. **calculate_playlist_stats** - Estadísticas de playlists
21. **find_cheapest_songs** - Canciones más baratas de un artista

## 💡 Ejemplos de Uso

En Cursor o Claude Desktop, puedes usar comandos naturales como:

```
"Busca canciones de Bad Bunny"
"Dame el preview de la canción ID 1445128496" 🆕
"Compara Taylor Swift vs Ariana Grande"
"Genera una playlist para hacer ejercicio"
"Roastea a Justin Bieber nivel savage"
"Crea un juego de trivia musical difícil"
"Viaja en el tiempo a la música de 1990"
"Dame mi fortuna musical del día"
"Busca Shape of You y déjame escucharlo" 🆕
```

Para más ejemplos detallados, consulta el archivo [PROMPT_EXAMPLES.md](PROMPT_EXAMPLES.md).

## 🎓 Aprendiendo con Este Proyecto

Este proyecto incluye ejercicios progresivos para aprender a:
1. Modificar tools existentes
2. Agregar nuevas funcionalidades
3. Crear tools desde cero
4. Entender la arquitectura MCP

Ve a la carpeta [exercises/](exercises/) para empezar.

## 📚 Documentación

- [SETUP.md](docs/SETUP.md) - Guía completa de instalación
- [PROMPT_EXAMPLES.md](PROMPT_EXAMPLES.md) - Ejemplos de prompts para cada función
- [AUDIO_PREVIEW_GUIDE.md](AUDIO_PREVIEW_GUIDE.md) - 🆕 Cómo escuchar previews de canciones
- [Ejercicios](exercises/) - Tutoriales paso a paso

## 🏗️ Estructura del Proyecto

```
mcp-itunes-music-helper/
├── src/
│   ├── index.ts              # MCP server principal
│   ├── tools/                # 20 funciones organizadas
│   │   ├── search.ts
│   │   ├── analysis.ts
│   │   ├── generators.ts
│   │   ├── fun.ts
│   │   ├── games.ts
│   │   └── utils.ts
│   ├── services/
│   │   └── itunes-api.ts     # Cliente iTunes API
│   ├── types/
│   │   └── index.ts          # TypeScript types
│   └── utils/
│       ├── formatters.ts
│       └── emojis.ts
├── exercises/                 # Ejercicios para el curso
├── docs/                      # Documentación adicional
└── build/                     # Archivos compilados
```

## 🧪 Testing

Para probar el servidor manualmente:

```bash
npm run build
node build/index.js
```

Deberías ver: `iTunes Music Helper MCP Server running on stdio`

## 🐛 Troubleshooting

### "Cannot find module"
```bash
npm run build
```

### "command not found: node"
Instala Node.js desde https://nodejs.org/

### El servidor no aparece en Cursor
1. Verifica que la ruta en el config sea absoluta
2. Reinicia Cursor completamente
3. Revisa que el JSON no tenga errores de sintaxis

## 🤝 Contribuir

¡Pull requests son bienvenidos! Para cambios importantes:
1. Abre un issue primero para discutir los cambios
2. Fork el repositorio
3. Crea una branch para tu feature
4. Haz commit de tus cambios
5. Abre un Pull Request

## 📄 Licencia

MIT License - siéntete libre de usar este proyecto para aprender y enseñar.

## 🎉 Créditos

- iTunes Search API: https://developer.apple.com/library/archive/documentation/AudioVideo/Conceptual/iTuneSearchAPI/
- Model Context Protocol: https://modelcontextprotocol.io/
- Anthropic Claude: https://www.anthropic.com/

---

**¿Preguntas?** Abre un issue en GitHub o consulta la documentación completa en [docs/](docs/).
