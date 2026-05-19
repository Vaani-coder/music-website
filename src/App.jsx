import { useState } from 'react';
import { Home, Search, Library, Compass, Play, Pause, SkipForward, SkipBack, Volume2, Heart, MoreHorizontal, Shuffle, Repeat } from 'lucide-react';
import './App.css';

function App() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeTab, setActiveTab] = useState('home');

  const featuredPlaylists = [
    { id: 1, title: 'Cyberpunk Vibes', subtitle: 'Neon nights', cover: '/cover1.png' },
    { id: 2, title: 'Lofi Chill', subtitle: 'Relaxing beats', cover: '/cover2.png' },
    { id: 3, title: 'Synthwave 80s', subtitle: 'Retro wave', cover: '/cover3.png' },
    { id: 4, title: 'Midnight Drive', subtitle: 'Late night cruising', cover: '/cover1.png' }
  ];

  const togglePlay = () => setIsPlaying(!isPlaying);

  return (
    <div className="app-container">
      <div className="main-wrapper">
        
        {/* Sidebar */}
        <aside className="sidebar">
          <div className="logo-area">
            <div className="logo-icon">
              <Play size={28} fill="currentColor" />
            </div>
            <span className="gradient-text">AuraMusic</span>
          </div>

          <div className="nav-section">
            <div className="nav-section-title">Menu</div>
            <button className={`nav-item ${activeTab === 'home' ? 'active' : ''}`} onClick={() => setActiveTab('home')}>
              <Home size={20} /> Home
            </button>
            <button className={`nav-item ${activeTab === 'discover' ? 'active' : ''}`} onClick={() => setActiveTab('discover')}>
              <Compass size={20} /> Discover
            </button>
            <button className={`nav-item ${activeTab === 'search' ? 'active' : ''}`} onClick={() => setActiveTab('search')}>
              <Search size={20} /> Search
            </button>
            <button className={`nav-item ${activeTab === 'library' ? 'active' : ''}`} onClick={() => setActiveTab('library')}>
              <Library size={20} /> Library
            </button>
          </div>

          <div className="nav-section">
            <div className="nav-section-title">Playlists</div>
            <button className="nav-item">Liked Songs</button>
            <button className="nav-item">Daily Mix 1</button>
            <button className="nav-item">Coding Focus</button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="main-content">
          <div className="hero-section">
            <div className="hero-content">
              <div className="hero-tag">Featured Playlist</div>
              <h1 className="hero-title text-shadow">Cyberpunk<br/>Cityscapes</h1>
              <p className="hero-subtitle">Immerse yourself in the glowing neon nights.</p>
              <div style={{display: 'flex', gap: '1rem', alignItems: 'center'}}>
                <button className="play-btn-large">
                  <Play size={24} fill="currentColor" style={{ marginLeft: '4px' }} />
                </button>
                <button style={{ 
                  background: 'rgba(255,255,255,0.1)', 
                  border: '1px solid rgba(255,255,255,0.2)', 
                  padding: '0.75rem 1.5rem', 
                  borderRadius: '2rem',
                  fontWeight: '600',
                  backdropFilter: 'blur(10px)'
                }}>
                  Follow
                </button>
              </div>
            </div>
          </div>

          <div style={{ marginBottom: '3rem' }}>
            <div className="section-header">
              <h2 className="section-title">Made For You</h2>
              <button className="see-all">See all</button>
            </div>
            <div className="cards-grid">
              {featuredPlaylists.map(playlist => (
                <div key={playlist.id} className="card">
                  <div className="card-img-wrapper">
                    <img src={playlist.cover} alt={playlist.title} className="card-img" />
                    <button className="card-play-btn">
                      <Play fill="currentColor" size={20} style={{ marginLeft: '2px' }} />
                    </button>
                  </div>
                  <h3 className="card-title">{playlist.title}</h3>
                  <p className="card-subtitle">{playlist.subtitle}</p>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>

      {/* Player Bar */}
      <div className="player-bar">
        <div className="player-track-info">
          <img src="/cover2.png" alt="Current Track" className="player-cover" />
          <div className="player-track-details">
            <span className="player-track-name">Rainy Night in Tokyo</span>
            <span className="player-track-artist">Lofi Boy</span>
          </div>
          <Heart size={18} color="var(--text-secondary)" style={{ marginLeft: '1rem', cursor: 'pointer' }} />
        </div>

        <div className="player-controls-wrapper">
          <div className="player-controls">
            <button className="control-btn"><Shuffle size={18} /></button>
            <button className="control-btn"><SkipBack size={20} fill="currentColor" /></button>
            <button className="play-btn" onClick={togglePlay}>
              {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" style={{ marginLeft: '2px' }} />}
            </button>
            <button className="control-btn"><SkipForward size={20} fill="currentColor" /></button>
            <button className="control-btn"><Repeat size={18} /></button>
          </div>
          <div className="progress-container">
            <span>1:24</span>
            <div className="progress-bar-bg">
              <div className="progress-bar-fill"></div>
            </div>
            <span>3:45</span>
          </div>
        </div>

        <div className="player-volume">
          <Volume2 size={20} color="var(--text-secondary)" />
          <div className="volume-bar">
            <div className="volume-fill"></div>
          </div>
          <MoreHorizontal size={20} color="var(--text-secondary)" style={{ marginLeft: '1rem', cursor: 'pointer' }} />
        </div>
      </div>
    </div>
  );
}

export default App;
