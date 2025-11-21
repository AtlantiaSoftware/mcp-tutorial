import { iTunesAPI } from '../services/itunes-api.js';
import { formatDuration, formatPrice } from '../utils/formatters.js';

const api = new iTunesAPI();

export async function battleSongs(trackId1: string, trackId2: string) {
  const [track1, track2] = await Promise.all([
    api.getTrackById(trackId1),
    api.getTrackById(trackId2),
  ]);

  if (!track1 || !track2) {
    return 'No se pudieron encontrar una o ambas canciones';
  }

  let result = `🥊 BATALLA MUSICAL 🥊\n\n`;
  result += `🔵 ${track1.trackName} - ${track1.artistName}\n`;
  result += `       VS\n`;
  result += `🔴 ${track2.trackName} - ${track2.artistName}\n\n`;

  result += `━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n`;

  // Precio
  result += `💰 PRECIO:\n`;
  result += `🔵 ${formatPrice(track1.trackPrice)} vs 🔴 ${formatPrice(track2.trackPrice)}\n`;
  if (track1.trackPrice < track2.trackPrice) {
    result += `✅ GANA: ${track1.trackName} (más barato)\n\n`;
  } else if (track2.trackPrice < track1.trackPrice) {
    result += `✅ GANA: ${track2.trackName} (más barato)\n\n`;
  } else {
    result += `🤝 EMPATE\n\n`;
  }

  // Duración
  result += `⏱️ DURACIÓN:\n`;
  result += `🔵 ${formatDuration(track1.trackTimeMillis)} vs 🔴 ${formatDuration(track2.trackTimeMillis)}\n`;
  if (track1.trackTimeMillis > track2.trackTimeMillis) {
    result += `✅ GANA: ${track1.trackName} (más larga)\n\n`;
  } else {
    result += `✅ GANA: ${track2.trackName} (más larga)\n\n`;
  }

  // Año
  const year1 = new Date(track1.releaseDate).getFullYear();
  const year2 = new Date(track2.releaseDate).getFullYear();
  result += `📅 MÁS RECIENTE:\n`;
  result += `🔵 ${year1} vs 🔴 ${year2}\n`;
  if (year1 > year2) {
    result += `✅ GANA: ${track1.trackName}\n\n`;
  } else {
    result += `✅ GANA: ${track2.trackName}\n\n`;
  }

  result += `━━━━━━━━━━━━━━━━━━━━━━━━━━\n`;
  result += `🏆 ¡Que gane el mejor tema!`;

  return result;
}

export async function compareArtists(artist1Name: string, artist2Name: string) {
  const [artists1, artists2] = await Promise.all([
    api.searchArtist(artist1Name),
    api.searchArtist(artist2Name),
  ]);

  if (artists1.length === 0 || artists2.length === 0) {
    return 'No se encontraron uno o ambos artistas';
  }

  const [tracks1, tracks2] = await Promise.all([
    api.getArtistTopTracks(String(artists1[0].artistId)),
    api.getArtistTopTracks(String(artists2[0].artistId)),
  ]);

  const avgPrice1 = tracks1.reduce((sum, t) => sum + t.trackPrice, 0) / tracks1.length;
  const avgPrice2 = tracks2.reduce((sum, t) => sum + t.trackPrice, 0) / tracks2.length;

  let result = `👥 COMPARACIÓN DE ARTISTAS\n\n`;
  result += `🔵 ${artists1[0].artistName} vs 🔴 ${artists2[0].artistName}\n\n`;
  result += `━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n`;

  result += `🎵 Canciones disponibles:\n`;
  result += `🔵 ${tracks1.length} vs 🔴 ${tracks2.length}\n\n`;

  result += `💰 Precio promedio:\n`;
  result += `🔵 $${avgPrice1.toFixed(2)} vs 🔴 $${avgPrice2.toFixed(2)}\n\n`;

  result += `🎸 Género principal:\n`;
  result += `🔵 ${artists1[0].primaryGenreName} vs 🔴 ${artists2[0].primaryGenreName}\n\n`;

  return result;
}

export async function analyzeDiscography(artistName: string) {
  const artists = await api.searchArtist(artistName);

  if (artists.length === 0) {
    return `No se encontró el artista "${artistName}"`;
  }

  const tracks = await api.getArtistTopTracks(String(artists[0].artistId));

  const years = tracks.map(t => new Date(t.releaseDate).getFullYear());
  const minYear = Math.min(...years);
  const maxYear = Math.max(...years);

  const avgPrice = tracks.reduce((sum, t) => sum + t.trackPrice, 0) / tracks.length;

  const genres = [...new Set(tracks.map(t => t.primaryGenreName))];

  let result = `📊 ANÁLISIS DE DISCOGRAFÍA\n\n`;
  result += `👤 Artista: ${artists[0].artistName}\n\n`;
  result += `📅 Años activos: ${minYear} - ${maxYear} (${maxYear - minYear} años)\n`;
  result += `🎵 Canciones analizadas: ${tracks.length}\n`;
  result += `💰 Precio promedio: $${avgPrice.toFixed(2)}\n`;
  result += `🎸 Géneros: ${genres.join(', ')}\n\n`;

  result += `🔥 Canciones más caras:\n`;
  const expensive = [...tracks].sort((a, b) => b.trackPrice - a.trackPrice).slice(0, 3);
  expensive.forEach((track, i) => {
    result += `${i + 1}. ${track.trackName} - $${track.trackPrice}\n`;
  });

  return result;
}
