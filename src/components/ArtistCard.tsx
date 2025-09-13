// ArtistCard.tsx
// Componente visual para exibir artista fictício
import React from 'react';

export type Artist = {
  name: string;
  genre: string;
  bio: string;
  image: string;
};

interface ArtistCardProps {
  artist: Artist;
}

const ArtistCard: React.FC<ArtistCardProps> = ({ artist }) => (
  <div className="artist-card">
    <img src={artist.image} alt={artist.name} className="artist-card__image" />
    <div className="artist-card__info">
      <h3 className="artist-card__name">{artist.name}</h3>
      <p className="artist-card__genre">{artist.genre}</p>
      <p className="artist-card__bio">{artist.bio}</p>
      {/* Player visual (não funcional) */}
      <div className="artist-card__player">
        <div className="player-bar">
          <div className="player-bar__progress" />
        </div>
        <button className="player-btn" disabled>Play</button>
      </div>
      <div className="artist-card__actions">
        <button className="btn">Seguir</button>
        <button className="btn">Compartilhar</button>
      </div>
    </div>
  </div>
);

export default ArtistCard;
