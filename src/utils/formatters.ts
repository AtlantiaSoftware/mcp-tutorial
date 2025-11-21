import { iTunesTrack } from '../types/index.js';

export function formatDuration(milliseconds: number): string {
  const minutes = Math.floor(milliseconds / 60000);
  const seconds = Math.floor((milliseconds % 60000) / 1000);
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

export function formatPrice(price: number): string {
  return price > 0 ? `$${price.toFixed(2)}` : 'Gratis';
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('es-MX', { year: 'numeric', month: 'long', day: 'numeric' });
}

export function formatTrackSummary(track: iTunesTrack): string {
  return `🎵 ${track.trackName}
👤 Artista: ${track.artistName}
💿 Álbum: ${track.collectionName}
💰 Precio: ${formatPrice(track.trackPrice)}
⏱️ Duración: ${formatDuration(track.trackTimeMillis)}
🎸 Género: ${track.primaryGenreName}
📅 Lanzamiento: ${formatDate(track.releaseDate)}`;
}

export function calculateTotalCost(tracks: iTunesTrack[]): number {
  return tracks.reduce((sum, track) => sum + track.trackPrice, 0);
}

export function calculateTotalDuration(tracks: iTunesTrack[]): number {
  return tracks.reduce((sum, track) => sum + track.trackTimeMillis, 0);
}
