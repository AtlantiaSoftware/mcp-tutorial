import { iTunesAPI } from '../services/itunes-api.js';
import { Difficulty } from '../types/index.js';

const api = new iTunesAPI();

export async function priceGuessingGame(difficulty: Difficulty = 'medium') {
  const difficulties = {
    easy: { search: 'pop hits', hint: 2 },
    medium: { search: 'top songs', hint: 1 },
    hard: { search: 'indie music', hint: 0 },
  };

  const config = difficulties[difficulty];
  const tracks = await api.searchTracks(config.search, 20);
  const track = tracks[Math.floor(Math.random() * tracks.length)];

  const priceOptions = [
    track.trackPrice,
    track.trackPrice + 0.30,
    track.trackPrice - 0.30,
    track.trackPrice + 0.50,
  ].sort(() => Math.random() - 0.5);

  let result = `🎮 ADIVINA EL PRECIO! 🎮\n\n`;
  result += `Dificultad: ${difficulty.toUpperCase()}\n\n`;
  result += `━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n`;
  result += `🎵 Canción: "${track.trackName}"\n`;
  result += `👤 Artista: ${track.artistName}\n`;
  result += `📅 Año: ${new Date(track.releaseDate).getFullYear()}\n\n`;

  result += `¿Cuánto cuesta en iTunes?\n\n`;
  priceOptions.forEach((price, index) => {
    const letter = String.fromCharCode(65 + index);
    result += `${letter}) $${price.toFixed(2)}\n`;
  });

  if (config.hint > 0) {
    result += `\n💡 Pista: Es del género ${track.primaryGenreName}`;
  }
  if (config.hint > 1) {
    result += `\n💡 Pista extra: ${track.trackPrice < 1.29 ? 'Es más barata que el promedio' : 'Es más cara que el promedio'}`;
  }

  result += `\n\n━━━━━━━━━━━━━━━━━━━━━━━━━━\n`;
  result += `\n✅ Respuesta correcta: $${track.trackPrice.toFixed(2)}`;
  result += `\n🎯 ID de la canción: ${track.trackId}`;

  return result;
}

export async function musicTrivia(category: 'artist' | 'year' | 'genre' | 'random' = 'random', difficulty: Difficulty = 'medium') {
  const tracks = await api.searchTracks('popular music', 30);
  const track = tracks[Math.floor(Math.random() * tracks.length)];

  let question = '';
  let correctAnswer = '';
  let options: string[] = [];

  const year = new Date(track.releaseDate).getFullYear();

  if (category === 'year' || category === 'random') {
    question = `¿En qué año salió "${track.trackName}" de ${track.artistName}?`;
    correctAnswer = String(year);
    options = [
      String(year),
      String(year - 1),
      String(year + 1),
      String(year - 2),
    ];
  } else if (category === 'artist') {
    question = `¿Quién canta "${track.trackName}"?`;
    correctAnswer = track.artistName;
    const otherTracks = tracks.filter(t => t.artistName !== track.artistName).slice(0, 3);
    options = [track.artistName, ...otherTracks.map(t => t.artistName)];
  } else if (category === 'genre') {
    question = `¿De qué género es "${track.trackName}"?`;
    correctAnswer = track.primaryGenreName;
    const genres = [...new Set(tracks.map(t => t.primaryGenreName))].slice(0, 4);
    options = genres.includes(correctAnswer) ? genres : [correctAnswer, ...genres.slice(0, 3)];
  }

  options = options.sort(() => Math.random() - 0.5);

  let result = `🧠 TRIVIA MUSICAL 🧠\n\n`;
  result += `Categoría: ${category.toUpperCase()}\n`;
  result += `Dificultad: ${difficulty}\n\n`;
  result += `━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n`;
  result += `❓ ${question}\n\n`;

  options.forEach((option, index) => {
    const letter = String.fromCharCode(65 + index);
    result += `${letter}) ${option}\n`;
  });

  result += `\n━━━━━━━━━━━━━━━━━━━━━━━━━━\n`;
  result += `\n✅ Respuesta correcta: ${correctAnswer}`;
  result += `\n💿 Álbum: ${track.collectionName}`;

  return result;
}

export async function songEmojiQuiz(difficulty: Difficulty = 'medium') {
  const emojiSongs = [
    { emojis: '👸🏼💎🎵', song: 'Diamonds', artist: 'Rihanna', hint: 'Brilla como...' },
    { emojis: '🌧️💜', song: 'Purple Rain', artist: 'Prince', hint: 'Color + clima' },
    { emojis: '🕺🏻👑', song: 'Billie Jean', artist: 'Michael Jackson', hint: 'El Rey del Pop' },
    { emojis: '🏨🌑', song: 'Hotel California', artist: 'Eagles', hint: 'Puedes salir pero...' },
    { emojis: '🔥💃', song: 'Hips Don\'t Lie', artist: 'Shakira', hint: 'Las caderas no mienten' },
    { emojis: '👻💔', song: 'Someone Like You', artist: 'Adele', hint: 'Como un fantasma del pasado' },
    { emojis: '⚡🔨', song: 'Thunderstruck', artist: 'AC/DC', hint: 'Rock pesado' },
    { emojis: '🌊🏄', song: 'Surfin\' USA', artist: 'Beach Boys', hint: 'Playa y olas' },
  ];

  const difficultyLevels = {
    easy: emojiSongs.slice(0, 3),
    medium: emojiSongs.slice(3, 6),
    hard: emojiSongs.slice(6, 8),
  };

  const selectedSongs = difficultyLevels[difficulty];
  const song = selectedSongs[Math.floor(Math.random() * selectedSongs.length)];

  let result = `🎵 ADIVINA LA CANCIÓN POR EMOJIS 🎵\n\n`;
  result += `Dificultad: ${difficulty.toUpperCase()}\n\n`;
  result += `━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n`;
  result += `${song.emojis}\n\n`;

  if (difficulty !== 'hard') {
    result += `💡 Pista: ${song.hint}\n\n`;
  }

  result += `━━━━━━━━━━━━━━━━━━━━━━━━━━\n`;
  result += `\n✅ Respuesta: "${song.song}" - ${song.artist}`;

  return result;
}
