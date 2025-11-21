import { iTunesAPI } from '../services/itunes-api.js';
import { Mood } from '../types/index.js';
import { getMoodEmoji } from '../utils/emojis.js';

const api = new iTunesAPI();

const MOOD_KEYWORDS: Record<Mood, string[]> = {
  party: ['party', 'dance', 'club', 'fiesta', 'reggaeton'],
  sad: ['sad', 'heartbreak', 'lonely', 'depressed', 'cry'],
  workout: ['workout', 'gym', 'pump', 'beast mode', 'motivation'],
  chill: ['chill', 'relax', 'lounge', 'ambient', 'calm'],
  romantic: ['love', 'romantic', 'romance', 'valentine', 'te amo'],
  focus: ['study', 'focus', 'concentration', 'instrumental', 'lo-fi'],
  rage: ['rage', 'angry', 'metal', 'hardcore', 'beast'],
};

export async function vibeGenerator(mood: Mood, limit: number = 10) {
  const keywords = MOOD_KEYWORDS[mood];
  const randomKeyword = keywords[Math.floor(Math.random() * keywords.length)];

  const tracks = await api.searchTracks(randomKeyword, limit * 2);
  const selected = tracks.slice(0, limit);

  const emoji = getMoodEmoji(mood);

  let result = `${emoji} PLAYLIST: ${mood.toUpperCase()} MODE ACTIVATED ${emoji}\n\n`;

  const descriptions: Record<Mood, string> = {
    party: '¡A romperla en la pista! 🕺💃',
    sad: 'Para llorar con dignidad 😭🎵',
    workout: '¡No pain, no gain! 💪🔥',
    chill: 'Modo relax activado ☁️✨',
    romantic: 'Para enamorar (o intentarlo) 💕🌹',
    focus: 'Concentración máxima 🎯📚',
    rage: '¡Modo bestia activado! 😤⚡',
  };

  result += `${descriptions[mood]}\n\n`;
  result += `━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n`;

  selected.forEach((track, index) => {
    result += `${index + 1}. 🎵 ${track.trackName}\n`;
    result += `   👤 ${track.artistName}\n`;
    result += `   🎸 ${track.primaryGenreName}\n\n`;
  });

  const totalDuration = selected.reduce((sum, t) => sum + t.trackTimeMillis, 0);
  const minutes = Math.floor(totalDuration / 60000);

  result += `━━━━━━━━━━━━━━━━━━━━━━━━━━\n`;
  result += `⏱️ Duración total: ${minutes} minutos\n`;
  result += `💿 ${selected.length} canciones perfectas para tu ${mood}`;

  return result;
}

export async function timeMachine(year: number, genre?: string) {
  const searchTerm = genre ? `${genre} ${year}` : `hits ${year}`;
  const tracks = await api.searchTracks(searchTerm, 15);

  const filtered = tracks.filter(t => {
    const trackYear = new Date(t.releaseDate).getFullYear();
    return trackYear === year;
  });

  if (filtered.length === 0) {
    return `No se encontraron suficientes canciones de ${year}${genre ? ` del género ${genre}` : ''}`;
  }

  let result = `🕰️ VIAJANDO A ${year}...\n\n`;
  result += `━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n`;

  const avgPrice = filtered.reduce((sum, t) => sum + t.trackPrice, 0) / filtered.length;
  const genres = [...new Set(filtered.map(t => t.primaryGenreName))];

  result += `📊 EL AÑO ${year} EN MÚSICA:\n\n`;
  result += `🎵 Canciones encontradas: ${filtered.length}\n`;
  result += `💰 Precio promedio: $${avgPrice.toFixed(2)}\n`;
  result += `🎸 Géneros populares: ${genres.slice(0, 3).join(', ')}\n\n`;
  result += `━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n`;
  result += `🔥 HITS DE ${year}:\n\n`;

  filtered.slice(0, 10).forEach((track, index) => {
    result += `${index + 1}. ${track.trackName} - ${track.artistName}\n`;
  });

  return result;
}

export async function decadeThrowback(decade: number) {
  if (decade % 10 !== 0) {
    return 'Por favor ingresa una década válida (1980, 1990, 2000, etc.)';
  }

  const endYear = decade + 9;
  const tracks = await api.searchTracks(`${decade}s hits`, 30);

  const filtered = tracks.filter(t => {
    const year = new Date(t.releaseDate).getFullYear();
    return year >= decade && year <= endYear;
  });

  let result = `📼 RETROCEDIENDO A LOS ${decade}s 📼\n\n`;

  const decadeVibes: Record<number, string> = {
    1980: '🎸 Synthpop, mullets y hombros gigantes',
    1990: '🎤 Grunge, boy bands y pants enormes',
    2000: '💿 iPods, ringtones y MySpace',
    2010: '📱 EDM, dubstep y el auge del streaming',
    2020: '🎧 TikTok hits y pandemia vibes',
  };

  result += `${decadeVibes[decade] || '🎵 Una época legendaria'}\n\n`;
  result += `━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n`;

  if (filtered.length === 0) {
    result += `⚠️ No se encontraron suficientes canciones de los ${decade}s\n`;
    result += `Intenta con otra década!`;
    return result;
  }

  result += `💿 LOS CLÁSICOS:\n\n`;
  filtered.slice(0, 12).forEach((track, index) => {
    const year = new Date(track.releaseDate).getFullYear();
    result += `${index + 1}. ${track.trackName} - ${track.artistName} (${year})\n`;
  });

  return result;
}
