import React, { useState, useEffect } from 'react';
import './App.css';
import AudioPlayer from './components/AudioPlayer';
import SongList from './components/SongList';
import songs from './data';

function App() {
  const [currentSong, setCurrentSong] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [myPlaylist, setMyPlaylist] = useState(JSON.parse(localStorage.getItem('myPlaylist')) || []);
  const [currentView, setCurrentView] = useState('library');

  const filteredSongs = songs.filter(song =>
    song.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    song.artist.toLowerCase().includes(searchTerm.toLowerCase()) ||
    song.album.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const currentQueue = currentView === 'library' ? filteredSongs : myPlaylist;

  const [currentIndex, setCurrentIndex] = useState(-1);

  const handlePlaySong = (song, index = -1) => {
    setCurrentSong(song);
    setCurrentIndex(index >= 0 ? index : currentQueue.findIndex(s => s.id === song.id));
  };

  const handleNext = () => {
    if (currentQueue.length > 0) {
      const nextIndex = (currentIndex + 1) % currentQueue.length;
      handlePlaySong(currentQueue[nextIndex], nextIndex);
    }
  };

  const handlePrev = () => {
    if (currentQueue.length > 0) {
      const prevIndex = (currentIndex - 1 + currentQueue.length) % currentQueue.length;
      handlePlaySong(currentQueue[prevIndex], prevIndex);
    }
  };

  const addToPlaylist = (song) => {
    if (!myPlaylist.find(s => s.id === song.id)) {
      setMyPlaylist([...myPlaylist, song]);
    }
  };

  const removeFromPlaylist = (song) => {
    setMyPlaylist(myPlaylist.filter(s => s.id !== song.id));
  };

  useEffect(() => {
    localStorage.setItem('myPlaylist', JSON.stringify(myPlaylist));
  }, [myPlaylist]);

  return (
    <div className="App">
      <div className="sidebar">
        <h2>Spotify Clone</h2>
        <ul>
          <li onClick={() => setCurrentView('library')}>Your Library</li>
          <li onClick={() => setCurrentView('playlist')}>My Playlist</li>
        </ul>
      </div>
      <div className="main">
        <h1>{currentView === 'library' ? 'Your Library' : 'My Playlist'}</h1>
        {currentView === 'library' && (
          <>
            <input
              type="text"
              placeholder="Search for songs, artists, albums"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            <SongList songs={filteredSongs} onPlaySong={handlePlaySong} onAdd={addToPlaylist} />
          </>
        )}
        {currentView === 'playlist' && (
          <SongList songs={myPlaylist} onPlaySong={handlePlaySong} onRemove={removeFromPlaylist} />
        )}
      </div>
      <div className="footer">
        {currentSong && <AudioPlayer song={currentSong} onNext={handleNext} onPrev={handlePrev} />}
      </div>
    </div>
  );
}

export default App;
