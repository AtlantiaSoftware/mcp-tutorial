#!/usr/bin/env node

import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from '@modelcontextprotocol/sdk/types.js';

// Import all tool functions
import * as search from './tools/search.js';
import * as analysis from './tools/analysis.js';
import * as generators from './tools/generators.js';
import * as fun from './tools/fun.js';
import * as games from './tools/games.js';
import * as utils from './tools/utils.js';

const server = new Server(
  {
    name: 'itunes-music-helper',
    version: '1.0.0',
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

// Lista completa de tools
server.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: [
    // BÚSQUEDA (1-5)
    {
      name: 'search_songs',
      description: 'Busca canciones en iTunes por palabra clave',
      inputSchema: {
        type: 'object',
        properties: {
          query: { type: 'string', description: 'Término de búsqueda' },
          limit: { type: 'number', description: 'Número de resultados (default: 10)', default: 10 },
        },
        required: ['query'],
      },
    },
    {
      name: 'search_artist',
      description: 'Busca información de un artista y sus top canciones',
      inputSchema: {
        type: 'object',
        properties: {
          artist: { type: 'string', description: 'Nombre del artista' },
        },
        required: ['artist'],
      },
    },
    {
      name: 'search_albums',
      description: 'Busca álbumes en iTunes',
      inputSchema: {
        type: 'object',
        properties: {
          query: { type: 'string', description: 'Término de búsqueda' },
          limit: { type: 'number', description: 'Número de resultados (default: 10)', default: 10 },
        },
        required: ['query'],
      },
    },
    {
      name: 'get_song_details',
      description: 'Obtiene información detallada de una canción por su ID',
      inputSchema: {
        type: 'object',
        properties: {
          track_id: { type: 'string', description: 'ID de la canción en iTunes' },
        },
        required: ['track_id'],
      },
    },
    {
      name: 'search_by_genre',
      description: 'Busca canciones por género musical',
      inputSchema: {
        type: 'object',
        properties: {
          genre: { type: 'string', description: 'Género musical (rock, pop, latin, etc)' },
          limit: { type: 'number', description: 'Número de resultados (default: 20)', default: 20 },
        },
        required: ['genre'],
      },
    },
    {
      name: 'get_preview_url',
      description: 'Obtiene el URL de preview (30 segundos) de una canción para escucharla',
      inputSchema: {
        type: 'object',
        properties: {
          track_id: { type: 'string', description: 'ID de la canción en iTunes' },
        },
        required: ['track_id'],
      },
    },

    // ANÁLISIS (6-8)
    {
      name: 'battle_songs',
      description: 'Compara dos canciones en una batalla épica (precio, duración, año)',
      inputSchema: {
        type: 'object',
        properties: {
          track_id_1: { type: 'string', description: 'ID de la primera canción' },
          track_id_2: { type: 'string', description: 'ID de la segunda canción' },
        },
        required: ['track_id_1', 'track_id_2'],
      },
    },
    {
      name: 'compare_artists',
      description: 'Compara estadísticas de dos artistas',
      inputSchema: {
        type: 'object',
        properties: {
          artist_1: { type: 'string', description: 'Nombre del primer artista' },
          artist_2: { type: 'string', description: 'Nombre del segundo artista' },
        },
        required: ['artist_1', 'artist_2'],
      },
    },
    {
      name: 'analyze_discography',
      description: 'Analiza la discografía completa de un artista',
      inputSchema: {
        type: 'object',
        properties: {
          artist: { type: 'string', description: 'Nombre del artista' },
        },
        required: ['artist'],
      },
    },

    // GENERADORES (9-11)
    {
      name: 'vibe_generator',
      description: 'Genera una playlist personalizada según el mood',
      inputSchema: {
        type: 'object',
        properties: {
          mood: {
            type: 'string',
            enum: ['party', 'sad', 'workout', 'chill', 'romantic', 'focus', 'rage'],
            description: 'Estado de ánimo para la playlist'
          },
          limit: { type: 'number', description: 'Número de canciones (default: 10)', default: 10 },
        },
        required: ['mood'],
      },
    },
    {
      name: 'time_machine',
      description: 'Viaja a un año específico y descubre sus hits musicales',
      inputSchema: {
        type: 'object',
        properties: {
          year: { type: 'number', description: 'Año al que viajar (ej: 2010)' },
          genre: { type: 'string', description: 'Género opcional para filtrar' },
        },
        required: ['year'],
      },
    },
    {
      name: 'decade_throwback',
      description: 'Explora los clásicos de una década completa',
      inputSchema: {
        type: 'object',
        properties: {
          decade: { type: 'number', description: 'Década (1980, 1990, 2000, 2010, 2020)' },
        },
        required: ['decade'],
      },
    },

    // DIVERSIÓN (12-15)
    {
      name: 'roast_artist',
      description: 'Genera roasts cómicos sobre un artista basados en su discografía',
      inputSchema: {
        type: 'object',
        properties: {
          artist: { type: 'string', description: 'Nombre del artista' },
          intensity: {
            type: 'string',
            enum: ['mild', 'medium', 'savage'],
            description: 'Intensidad del roast (default: medium)',
            default: 'medium'
          },
        },
        required: ['artist'],
      },
    },
    {
      name: 'music_fortune_teller',
      description: 'Predice tu fortuna musical del día',
      inputSchema: {
        type: 'object',
        properties: {},
      },
    },
    {
      name: 'song_story_generator',
      description: 'Genera una historia ficticia dramática sobre el origen de una canción',
      inputSchema: {
        type: 'object',
        properties: {
          track_id: { type: 'string', description: 'ID de la canción' },
        },
        required: ['track_id'],
      },
    },
    {
      name: 'guilty_pleasures_finder',
      description: 'Encuentra guilty pleasures musicales con justificaciones chistosas',
      inputSchema: {
        type: 'object',
        properties: {
          genre: { type: 'string', description: 'Género opcional para buscar' },
        },
      },
    },

    // JUEGOS (16-18)
    {
      name: 'price_guessing_game',
      description: 'Juego de adivinar el precio de canciones',
      inputSchema: {
        type: 'object',
        properties: {
          difficulty: {
            type: 'string',
            enum: ['easy', 'medium', 'hard'],
            description: 'Dificultad del juego (default: medium)',
            default: 'medium'
          },
        },
      },
    },
    {
      name: 'music_trivia',
      description: 'Genera preguntas de trivia musical',
      inputSchema: {
        type: 'object',
        properties: {
          category: {
            type: 'string',
            enum: ['artist', 'year', 'genre', 'random'],
            description: 'Categoría de la trivia (default: random)',
            default: 'random'
          },
          difficulty: {
            type: 'string',
            enum: ['easy', 'medium', 'hard'],
            description: 'Dificultad (default: medium)',
            default: 'medium'
          },
        },
      },
    },
    {
      name: 'song_emoji_quiz',
      description: 'Adivina canciones representadas con emojis',
      inputSchema: {
        type: 'object',
        properties: {
          difficulty: {
            type: 'string',
            enum: ['easy', 'medium', 'hard'],
            description: 'Dificultad (default: medium)',
            default: 'medium'
          },
        },
      },
    },

    // UTILIDADES (19-20)
    {
      name: 'calculate_playlist_stats',
      description: 'Calcula estadísticas de una lista de canciones',
      inputSchema: {
        type: 'object',
        properties: {
          track_ids: {
            type: 'array',
            items: { type: 'string' },
            description: 'Array de IDs de canciones'
          },
        },
        required: ['track_ids'],
      },
    },
    {
      name: 'find_cheapest_songs',
      description: 'Encuentra las canciones más baratas de un artista',
      inputSchema: {
        type: 'object',
        properties: {
          artist: { type: 'string', description: 'Nombre del artista' },
          limit: { type: 'number', description: 'Número de resultados (default: 10)', default: 10 },
        },
        required: ['artist'],
      },
    },
  ],
}));

// Ejecutar tools
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  try {
    let result: string;

    // Cast args to any to avoid TypeScript errors
    const toolArgs = args as any;

    // BÚSQUEDA (1-6)
    if (name === 'search_songs') {
      result = await search.searchSongs(toolArgs.query, toolArgs.limit);
    } else if (name === 'search_artist') {
      result = await search.searchArtist(toolArgs.artist);
    } else if (name === 'search_albums') {
      result = await search.searchAlbums(toolArgs.query, toolArgs.limit);
    } else if (name === 'get_song_details') {
      result = await search.getSongDetails(toolArgs.track_id);
    } else if (name === 'search_by_genre') {
      result = await search.searchByGenre(toolArgs.genre, toolArgs.limit);
    } else if (name === 'get_preview_url') {
      result = await search.getPreviewUrl(toolArgs.track_id);
    }

    // ANÁLISIS (6-8)
    else if (name === 'battle_songs') {
      result = await analysis.battleSongs(toolArgs.track_id_1, toolArgs.track_id_2);
    } else if (name === 'compare_artists') {
      result = await analysis.compareArtists(toolArgs.artist_1, toolArgs.artist_2);
    } else if (name === 'analyze_discography') {
      result = await analysis.analyzeDiscography(toolArgs.artist);
    }

    // GENERADORES (9-11)
    else if (name === 'vibe_generator') {
      result = await generators.vibeGenerator(toolArgs.mood, toolArgs.limit);
    } else if (name === 'time_machine') {
      result = await generators.timeMachine(toolArgs.year, toolArgs.genre);
    } else if (name === 'decade_throwback') {
      result = await generators.decadeThrowback(toolArgs.decade);
    }

    // DIVERSIÓN (12-15)
    else if (name === 'roast_artist') {
      result = await fun.roastArtist(toolArgs.artist, toolArgs.intensity);
    } else if (name === 'music_fortune_teller') {
      result = await fun.musicFortuneTeller();
    } else if (name === 'song_story_generator') {
      result = await fun.songStoryGenerator(toolArgs.track_id);
    } else if (name === 'guilty_pleasures_finder') {
      result = await fun.guiltyPleasuresFinder(toolArgs.genre);
    }

    // JUEGOS (16-18)
    else if (name === 'price_guessing_game') {
      result = await games.priceGuessingGame(toolArgs.difficulty);
    } else if (name === 'music_trivia') {
      result = await games.musicTrivia(toolArgs.category, toolArgs.difficulty);
    } else if (name === 'song_emoji_quiz') {
      result = await games.songEmojiQuiz(toolArgs.difficulty);
    }

    // UTILIDADES (19-20)
    else if (name === 'calculate_playlist_stats') {
      result = await utils.calculatePlaylistStats(toolArgs.track_ids);
    } else if (name === 'find_cheapest_songs') {
      result = await utils.findCheapestSongs(toolArgs.artist, toolArgs.limit);
    }

    else {
      throw new Error(`Unknown tool: ${name}`);
    }

    return {
      content: [
        {
          type: 'text',
          text: result,
        },
      ],
    };
  } catch (error) {
    return {
      content: [
        {
          type: 'text',
          text: `Error: ${error instanceof Error ? error.message : 'Unknown error'}`,
        },
      ],
      isError: true,
    };
  }
});

// Iniciar servidor
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error('iTunes Music Helper MCP Server running on stdio');
}

main().catch((error) => {
  console.error('Fatal error:', error);
  process.exit(1);
});
