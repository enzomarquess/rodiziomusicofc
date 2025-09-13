// Home com seção hero e grid de cards de artistas fictícios
import ArtistCard, { Artist } from '../components/ArtistCard';

const artists: Artist[] = [
  {
    name: 'Rede de pop',
    genre: 'Indie Pop',
    bio: 'Voz suave e letras profundas, Luna encanta com melodias etéreas.',
    image: '/globe.svg',
  },
  {
    name: 'Echo Drive',
    genre: 'Synthwave',
    bio: 'Batidas retrô e energia futurista, Echo Drive é pura nostalgia.',
    image: '/next.svg',
  },
  {
    name: 'Rock and Roll',
    genre: 'Rock',
    bio: 'Guitarras marcantes e presença de palco, é intensidade.',
    image: '/vercel.svg',
  },
  {
    name: 'Marshmello',
    genre: 'Electronica',
    bio: 'Mistura de sons eletrônicos e experimentais, Marshmello surpreende.',
    image: '/window.svg',
  },
];

const HomePage = () => (
  <main className="main-content">
    <section className="hero">
      <h1>Descubra Música Independente do RodizosMusic</h1>
      <p>Explore artistas inovadores e estilos únicos. Siga, compartilhe e apoie talentos independentes!</p>
    </section>

    {/* Player estético visual */}
    <section className="main-player">
      <div className="player-container">
        <img src="/globe.svg" alt="Artista em reprodução" className="player-image" />
        <div className="player-info">
          <span className="player-title">Rede de pop - Indie Pop</span>
          <span className="player-time">01:12 / 03:45</span>
        </div>
        <div className="player-controls">
          <button className="player-btn" disabled aria-label="Anterior">⏮️</button>
          <button className="player-btn" disabled aria-label="Play/Pause">▶️</button>
          <button className="player-btn" disabled aria-label="Próxima">⏭️</button>
        </div>
        <div className="player-bar">
          <div className="player-bar__progress" style={{ width: '35%' }} />
        </div>
      </div>
    </section>

    <section className="artists-grid">
      {artists.map((artist) => (
        <ArtistCard key={artist.name} artist={artist} />
      ))}
    </section>
  </main>
);

export default HomePage;
