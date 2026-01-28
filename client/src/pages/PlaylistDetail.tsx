import React from 'react';
import { useParams, Link } from 'react-router-dom';

function PlaylistDetail() {
  const { playlistId } = useParams();

  return (
    <div className="space-y-6">
      <div className="page-header">
        <div className="flex items-center space-x-4">
          <Link to="/playlists" className="btn btn-ghost btn-sm">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back
          </Link>
          <div>
            <h1>Playlist Details</h1>
            <p className="text-secondary-600 mt-1">
              Playlist ID: {playlistId}
            </p>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="text-center py-12">
          <svg className="mx-auto h-12 w-12 text-secondary-400" fill="none" stroke="currentColor" viewBox="0 0 48 48">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4.871 4A17.926 17.926 0 003 12c0 2.874.673 5.59 1.871 8m14.13 0a17.926 17.926 0 001.87-8c0-2.874-.673-5.59-1.87-8M9 9h1.246a1 1 0 01.961.725l1.586 5.55a1 1 0 00.961.725H15" />
          </svg>
          <h3 className="mt-2 text-sm font-medium text-secondary-900">Playlist not found</h3>
          <p className="mt-1 text-sm text-secondary-500">The requested playlist could not be loaded.</p>
        </div>
      </div>
    </div>
  );
}

export default PlaylistDetail;