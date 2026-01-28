import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Layout components
import Layout from './components/layout/Layout';

// Page components
import Dashboard from './pages/Dashboard';
import Libraries from './pages/Libraries';
import MediaBrowser from './pages/MediaBrowser';
import Playlists from './pages/Playlists';
import PlaylistDetail from './pages/PlaylistDetail';
import Tags from './pages/Tags';
import Settings from './pages/Settings';

function App() {
  return (
    <div className="App h-screen bg-secondary-50">
      <Layout>
        <Routes>
          {/* Redirect root to dashboard */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          
          {/* Main routes */}
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/libraries" element={<Libraries />} />
          <Route path="/media" element={<MediaBrowser />} />
          <Route path="/media/library/:libraryId" element={<MediaBrowser />} />
          <Route path="/playlists" element={<Playlists />} />
          <Route path="/playlists/:playlistId" element={<PlaylistDetail />} />
          <Route path="/tags" element={<Tags />} />
          <Route path="/settings" element={<Settings />} />
          
          {/* Fallback route */}
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </Layout>
    </div>
  );
}

export default App;