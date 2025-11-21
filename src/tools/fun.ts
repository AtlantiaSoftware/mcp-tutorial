import { iTunesAPI } from '../services/itunes-api.js';
import { RoastIntensity } from '../types/index.js';

const api = new iTunesAPI();

export async function roastArtist(artistName: string, intensity: RoastIntensity = 'medium') {
  const artists = await api.searchArtist(artistName);

  if (artists.length === 0) {
    return `Ni siquiera puedo roastear a "${artistName}" porque no existe... o es tan irrelevante que iTunes no lo tiene 💀`;
  }

  const tracks = await api.getArtistTopTracks(String(artists[0].artistId));
  const avgPrice = tracks.reduce((sum, t) => sum + t.trackPrice, 0) / tracks.length;
  const years = tracks.map(t => new Date(t.releaseDate).getFullYear());
  const yearRange = Math.max(...years) - Math.min(...years);

  let result = `🔥 ROAST SESSION: ${artistName} 🔥\n\n`;
  result += `━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n`;

  const roasts = {
    mild: [
      `${artistName} tiene ${tracks.length} canciones en iTunes, pero solo 3 que la gente conoce 😅`,
      `Precio promedio de $${avgPrice.toFixed(2)}... ni tan caro ni tan bueno 🤷`,
      `${yearRange} años de carrera y todavía buscando su sonido 🎵`,
    ],
    medium: [
      `${artistName} tiene ${tracks.length} canciones pero solo 2 acordes en total 🎸💀`,
      `Ha estado activo ${yearRange} años y sigue sin ganar un Grammy importante 🏆❌`,
      `Precio promedio $${avgPrice.toFixed(2)} - más barato que su último outfit pero igual de cuestionable 👗`,
      `${artists[0].primaryGenreName}? Más bien "género crisis" 🎭`,
    ],
    savage: [
      `${artistName}? Más bien ${artistName.split(' ')[0]}-Has-Been 💀`,
      `${tracks.length} canciones y todas suenan igual... impresionante consistencia en la mediocridad 🗑️`,
      `${yearRange} años de carrera = ${yearRange} años de decepciones consecutivas 📉`,
      `Precio promedio $${avgPrice.toFixed(2)} - deberían PAGARNOS por escucharlas 💸`,
      `${artists[0].primaryGenreName}? El género ya pidió que lo remuevan de su discografía 🚫`,
      `iTunes tiene más canciones de ${artistName} que gente que realmente las escucha 👻`,
    ],
  };

  const selectedRoasts = roasts[intensity];
  selectedRoasts.forEach(roast => {
    result += `• ${roast}\n\n`;
  });

  result += `━━━━━━━━━━━━━━━━━━━━━━━━━━\n`;
  result += `\n⚠️ DISCLAIMER: Todo es broma, ${artistName} probablemente es cool 😎`;
  result += `\n(Pero igual estas canciones... 👀)`;

  return result;
}

export async function musicFortuneTeller() {
  const fortunes = [
    '🔮 Hoy conocerás una canción que te cambiará la vida... o al menos el humor',
    '🔮 Tu próximo crush compartirá tu gusto musical (o fingirá que le gusta)',
    '🔮 Esa canción que no te quitas de la cabeza? Se quedará 3 días más mínimo',
    '🔮 Descubrirás que has estado cantando mal la letra por años... vergüenza incoming',
    '🔮 Tu Spotify Wrapped del próximo año será... interesante de explicar',
    '🔮 Pondrás una canción para impresionar y nadie la conocerá. Awkward.',
    '🔮 Redescubrirás una canción vieja y te preguntarás por qué la olvidaste',
    '🔮 Tu guilty pleasure musical saldrá a la luz en el momento menos esperado',
    '🔮 Crearás una playlist perfecta que solo escucharás una vez',
    '🔮 Alguien arruinará tu canción favorita usándola de ringtone',
  ];

  const fortune = fortunes[Math.floor(Math.random() * fortunes.length)];

  let result = `🎱 BOLA MÁGICA MUSICAL 🎱\n\n`;
  result += `━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n`;
  result += `${fortune}\n\n`;
  result += `━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n`;
  result += `✨ La música nunca miente... pero yo tal vez sí ✨`;

  return result;
}

export async function songStoryGenerator(trackId: string) {
  const track = await api.getTrackById(trackId);

  if (!track) {
    return `No se encontró la canción. Tal vez su historia era tan aburrida que desapareció 🤷`;
  }

  const stories = [
    `cuenta la leyenda que ${track.artistName} escribió "${track.trackName}" en una servilleta durante un vuelo turbulento. El ritmo? Lo inventó tamborileando nerviosamente porque el avión se sacudía. La aerolínea después le cobró extra por daños a la servilleta.`,

    `"${track.trackName}" nació cuando ${track.artistName} escuchó a su vecino discutir a las 3am. En lugar de quejarse, sacó su teléfono y grabó la melodía. El vecino ahora exige regalías.`,

    `esta canción fue escrita originalmente para un comercial de detergente, pero ${track.artistName} la encontró tan pegajosa que decidió hacerla suya. El ejecutivo de marketing todavía llora en las noches.`,

    `${track.artistName} creó "${track.trackName}" después de perder una apuesta. Tenían 24 horas para escribir un hit o pagar $10,000. La canción se hizo viral... pero igual tuvieron que pagar porque apostaron contra su abuela.`,

    `dicen que "${track.trackName}" fue inspirada por un sueño donde ${track.artistName} era perseguido por un pato gigante. El coro representa el momento en que el pato casi lo alcanza. Nunca volvió a comer pan.`,
  ];

  const story = stories[Math.floor(Math.random() * stories.length)];

  let result = `📖 LA VERDADERA HISTORIA 📖\n\n`;
  result += `🎵 Canción: "${track.trackName}"\n`;
  result += `👤 Artista: ${track.artistName}\n\n`;
  result += `━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n`;
  result += `${story}\n\n`;
  result += `━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n`;
  result += `⚠️ NOTA: Esto es 100% inventado pero suena convincente ¿verdad? 😏`;

  return result;
}

export async function guiltyPleasuresFinder(genre?: string) {
  const searchTerm = genre || 'pop hits';
  const tracks = await api.searchTracks(searchTerm, 20);

  const guiltyPicks = tracks.slice(0, 8);

  let result = `😳 GUILTY PLEASURES MUSICALES 😳\n\n`;
  result += `Esas canciones que AMAS pero nunca admitirías...\n\n`;
  result += `━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n`;

  const reasons = [
    'Es demasiado pegajosa para tu propio bien',
    'Arruina tu street cred pero vale la pena',
    'La cantas en la regadera cuando nadie te escucha',
    'Es objetivamente mala pero subjetivamente PERFECTA',
    'Tu reputación musical no sobreviviría si alguien se entera',
    'Es tu pecado musical más oscuro',
  ];

  guiltyPicks.forEach((track, index) => {
    const reason = reasons[index % reasons.length];
    result += `${index + 1}. 🎵 ${track.trackName} - ${track.artistName}\n`;
    result += `   😳 Por qué es guilty: ${reason}\n`;
    result += `   💕 Por qué lo amas: PORQUE ES ARTE PURO\n\n`;
  });

  result += `━━━━━━━━━━━━━━━━━━━━━━━━━━\n`;
  result += `No juzgamos... bueno, tal vez un poquito 👀`;

  return result;
}
