import { iTunesAPI } from '../services/itunes-api.js';
import { calculateTotalCost, calculateTotalDuration, formatDuration, formatPrice } from '../utils/formatters.js';

const api = new iTunesAPI();

export async function calculatePlaylistStats(trackIds: string[]) {
  if (trackIds.length === 0) {
    return 'No se proporcionaron IDs de canciones';
  }

  const tracks = await Promise.all(
    trackIds.map(id => api.getTrackById(id))
  );

  const validTracks = tracks.filter(t => t !== null);

  if (validTracks.length === 0) {
    return 'No se encontraron canciones válidas';
  }

  const totalCost = calculateTotalCost(validTracks);
  const totalDuration = calculateTotalDuration(validTracks);
  const genres = [...new Set(validTracks.map(t => t.primaryGenreName))];
  const avgPrice = totalCost / validTracks.length;

  let result = `📊 ESTADÍSTICAS DE PLAYLIST 📊\n\n`;
  result += `━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n`;
  result += `🎵 Total de canciones: ${validTracks.length}\n`;
  result += `⏱️ Duración total: ${formatDuration(totalDuration)}\n`;
  result += `💰 Costo total: ${formatPrice(totalCost)}\n`;
  result += `💵 Precio promedio: ${formatPrice(avgPrice)}\n`;
  result += `🎸 Géneros: ${genres.join(', ')}\n\n`;

  result += `━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n`;
  result += `🎧 CANCIONES:\n\n`;

  validTracks.forEach((track, index) => {
    result += `${index + 1}. ${track.trackName} - ${track.artistName}\n`;
  });

  return result;
}

export async function findCheapestSongs(artistName: string, limit: number = 10) {
  const artists = await api.searchArtist(artistName);

  if (artists.length === 0) {
    return `No se encontró el artista "${artistName}"`;
  }

  const tracks = await api.getArtistTopTracks(String(artists[0].artistId), 50);

  const sorted = tracks
    .filter(t => t.trackPrice > 0)
    .sort((a, b) => a.trackPrice - b.trackPrice)
    .slice(0, limit);

  if (sorted.length === 0) {
    return `No se encontraron canciones con precio para ${artistName}`;
  }

  let result = `💰 LAS MÁS BARATAS DE ${artistName} 💰\n\n`;
  result += `━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n`;

  sorted.forEach((track, index) => {
    result += `${index + 1}. ${track.trackName}\n`;
    result += `   💵 ${formatPrice(track.trackPrice)}\n`;
    result += `   📅 ${new Date(track.releaseDate).getFullYear()}\n\n`;
  });

  const avgPrice = sorted.reduce((sum, t) => sum + t.trackPrice, 0) / sorted.length;
  result += `━━━━━━━━━━━━━━━━━━━━━━━━━━\n`;
  result += `💵 Precio promedio: ${formatPrice(avgPrice)}`;

  return result;
}
