import React from 'react';
import './SongList.css';

const SongList = ({ songs, onPlaySong, onAdd, onRemove }) => {
  return (
    <div className="song-list">
      <ul>
        {songs.map((song, index) => (
          <li key={index} onDoubleClick={() => onPlaySong(song)}>
            <img src={song.cover} alt="cover" className="song-cover" />
            <div className="song-info">
              <h4>{song.title}</h4>
              <p>{song.artist} • {song.album}</p>
            </div>
            <div className="song-actions">
              {onAdd && <button onClick={() => onAdd(song)}>+</button>}
              {onRemove && <button onClick={() => onRemove(song)}>-</button>}
              <span>{song.duration}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SongList;
