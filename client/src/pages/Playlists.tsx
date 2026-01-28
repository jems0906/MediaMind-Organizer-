import React from 'react';

function Playlists() {
  return (
    <div className="space-y-6">
      <div className="page-header">
        <div className="flex items-center justify-between">
          <div>
            <h1>Playlists</h1>
            <p className="text-secondary-600 mt-2">
              Create and manage your playlists and smart collections
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <button className="btn btn-secondary">
              Create Smart Playlist
            </button>
            <button className="btn btn-primary">
              New Playlist
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="card p-6 border-2 border-dashed border-secondary-300 hover:border-primary-400 transition-colors cursor-pointer">
          <div className="text-center">
            <svg className="mx-auto h-8 w-8 text-secondary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            <h3 className="mt-2 text-sm font-medium text-secondary-900">Create Playlist</h3>
            <p className="mt-1 text-sm text-secondary-500">Start a new playlist collection</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Playlists;