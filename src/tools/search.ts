import { iTunesAPI } from '../services/itunes-api.js';
import { formatTrackSummary } from '../utils/formatters.js';

const api = new iTunesAPI();

export async function searchSongs(query: string, limit: number = 10) {
  const tracks = await api.searchTracks(query, limit);

  if (tracks.length === 0) {
    return `No se encontraron canciones para "${query}"`;
  }

  let result = `🔍 Encontradas ${tracks.length} canciones para "${query}":\n\n`;
  tracks.forEach((track, index) => {
    result += `${index + 1}. ${track.trackName} - ${track.artistName}\n`;
    result += `   💰 ${track.trackPrice > 0 ? '$' + track.trackPrice : 'Gratis'} | `;
    result += `🎸 ${track.primaryGenreName} | `;
    result += `ID: ${track.trackId}\n\n`;
  });

  return result;
}

export async function searchArtist(artistName: string) {
  const artists = await api.searchArtist(artistName);

  if (artists.length === 0) {
    return `No se encontró el artista "${artistName}"`;
  }

  const artist = artists[0];
  const topTracks = await api.getArtistTopTracks(String(artist.artistId), 10);

  let result = `👤 ARTISTA: ${artist.artistName}\n`;
  result += `🎸 Género: ${artist.primaryGenreName}\n`;
  result += `🆔 ID: ${artist.artistId}\n\n`;

  result += `🔥 Top 10 Canciones:\n`;
  topTracks.forEach((track, index) => {
    result += `${index + 1}. ${track.trackName} (${track.releaseDate.split('-')[0]})\n`;
  });

  return result;
}

export async function searchAlbums(query: string, limit: number = 10) {
  const albums = await api.searchAlbums(query, limit);

  if (albums.length === 0) {
    return `No se encontraron álbumes para "${query}"`;
  }

  let result = `💿 Encontrados ${albums.length} álbumes:\n\n`;
  albums.forEach((album, index) => {
    result += `${index + 1}. ${album.collectionName}\n`;
    result += `   👤 ${album.artistName}\n`;
    result += `   📅 ${album.releaseDate.split('-')[0]} | `;
    result += `🎵 ${album.trackCount} canciones | `;
    result += `💰 $${album.collectionPrice}\n\n`;
  });

  return result;
}

export async function getSongDetails(trackId: string) {
  const track = await api.getTrackById(trackId);

  if (!track) {
    return `No se encontró la canción con ID ${trackId}`;
  }

  return formatTrackSummary(track);
}

export async function searchByGenre(genre: string, limit: number = 20) {
  const tracks = await api.searchByGenre(genre, limit);

  if (tracks.length === 0) {
    return `No se encontraron canciones del género "${genre}"`;
  }

  let result = `🎸 Top ${tracks.length} canciones de ${genre.toUpperCase()}:\n\n`;
  tracks.slice(0, 15).forEach((track, index) => {
    result += `${index + 1}. ${track.trackName} - ${track.artistName}\n`;
  });

  return result;
}

export async function getPreviewUrl(trackId: string) {
  const track = await api.getTrackById(trackId);

  if (!track) {
    return `No se encontró la canción con ID ${trackId}`;
  }

  let result = `🎵 PREVIEW DE LA CANCIÓN 🎵\n\n`;
  result += `🎧 Canción: "${track.trackName}"\n`;
  result += `👤 Artista: ${track.artistName}\n`;
  result += `💿 Álbum: ${track.collectionName}\n`;
  result += `🎸 Género: ${track.primaryGenreName}\n\n`;
  result += `━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n`;

  if (track.previewUrl) {
    result += `🔊 ESCUCHA UN PREVIEW DE 30 SEGUNDOS:\n\n`;
    result += `${track.previewUrl}\n\n`;
    result += `💡 Copia este link y ábrelo en tu navegador para escuchar el preview.\n`;
    result += `O haz click si tu cliente lo soporta.\n\n`;
  } else {
    result += `⚠️ Esta canción no tiene preview disponible.\n\n`;
  }

  result += `━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n`;
  result += `💰 Precio: ${track.trackPrice > 0 ? '$' + track.trackPrice : 'Gratis'}\n`;
  result += `🛒 Para comprar la canción completa, búscala en iTunes/Apple Music`;

  return result;
}
