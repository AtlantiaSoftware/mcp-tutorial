import { iTunesTrack, iTunesArtist, iTunesAlbum, SearchResult } from '../types/index.js';

const ITUNES_API_BASE = 'https://itunes.apple.com';

export class iTunesAPI {
  private async fetch<T>(endpoint: string, params: Record<string, string>): Promise<SearchResult<T>> {
    const url = new URL(`${ITUNES_API_BASE}${endpoint}`);
    Object.entries(params).forEach(([key, value]) => {
      url.searchParams.append(key, value);
    });

    const response = await fetch(url.toString());
    if (!response.ok) {
      throw new Error(`iTunes API error: ${response.statusText}`);
    }

    return await response.json();
  }

  async searchTracks(query: string, limit: number = 10): Promise<iTunesTrack[]> {
    const data = await this.fetch<iTunesTrack>('/search', {
      term: query,
      media: 'music',
      entity: 'song',
      limit: String(limit),
    });
    return data.results;
  }

  async searchArtist(artistName: string): Promise<iTunesArtist[]> {
    const data = await this.fetch<iTunesArtist>('/search', {
      term: artistName,
      entity: 'musicArtist',
      limit: '10',
    });
    return data.results;
  }

  async searchAlbums(query: string, limit: number = 10): Promise<iTunesAlbum[]> {
    const data = await this.fetch<iTunesAlbum>('/search', {
      term: query,
      entity: 'album',
      limit: String(limit),
    });
    return data.results;
  }

  async getTrackById(trackId: string): Promise<iTunesTrack | null> {
    const data = await this.fetch<iTunesTrack>('/lookup', {
      id: trackId,
    });
    return data.results[0] || null;
  }

  async getArtistTopTracks(artistId: string, limit: number = 25): Promise<iTunesTrack[]> {
    const data = await this.fetch<iTunesTrack>('/lookup', {
      id: artistId,
      entity: 'song',
      limit: String(limit),
    });
    return data.results.filter(item => item.trackId); // Filter out the artist object
  }

  async searchByGenre(genre: string, limit: number = 20): Promise<iTunesTrack[]> {
    const data = await this.fetch<iTunesTrack>('/search', {
      term: genre,
      media: 'music',
      entity: 'song',
      attribute: 'genreIndex',
      limit: String(limit),
    });
    return data.results;
  }
}
