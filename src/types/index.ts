export interface iTunesTrack {
  trackId: number;
  trackName: string;
  artistName: string;
  collectionName: string;
  trackPrice: number;
  releaseDate: string;
  primaryGenreName: string;
  trackTimeMillis: number;
  artworkUrl100: string;
  previewUrl: string;
  country: string;
}

export interface iTunesArtist {
  artistId: number;
  artistName: string;
  primaryGenreName: string;
  artistLinkUrl: string;
}

export interface iTunesAlbum {
  collectionId: number;
  collectionName: string;
  artistName: string;
  trackCount: number;
  releaseDate: string;
  primaryGenreName: string;
  artworkUrl100: string;
  collectionPrice: number;
}

export interface SearchResult<T> {
  resultCount: number;
  results: T[];
}

export type Mood = 'party' | 'sad' | 'workout' | 'chill' | 'romantic' | 'focus' | 'rage';
export type Difficulty = 'easy' | 'medium' | 'hard';
export type RoastIntensity = 'mild' | 'medium' | 'savage';
