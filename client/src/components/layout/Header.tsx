import React from 'react';

interface HeaderProps {
  currentPath: string;
  isLoading?: boolean;
}

const pathTitles: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/libraries': 'Media Libraries',
  '/media': 'Media Browser',
  '/playlists': 'Playlists',
  '/tags': 'Tags',
  '/settings': 'Settings',
};

function Header({ currentPath, isLoading = false }: HeaderProps) {
  const title = pathTitles[currentPath] || 'MediaMind Organizer';

  return (
    <header className="bg-white border-b border-secondary-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <h1 className="text-xl font-semibold text-secondary-900">
            {title}
          </h1>
          {isLoading && (
            <div className="flex items-center space-x-2 text-sm text-secondary-500">
              <div className="loading-spinner" />
              <span>Loading...</span>
            </div>
          )}
        </div>

        <div className="flex items-center space-x-4">
          {/* Search Bar */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg className="h-5 w-5 text-secondary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              className="input pl-10 pr-4 py-2 w-64"
              placeholder="Search media..."
            />
          </div>

          {/* Quick Actions */}
          <div className="flex items-center space-x-2">
            <button 
              className="p-2 text-secondary-500 hover:text-secondary-700 hover:bg-secondary-100 rounded-lg transition-colors"
              title="Import media"
              aria-label="Import media"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5-5-5h5v-5a7.5 7.5 0 00-15 0v5h5l-5 5-5-5h5V9a9.5 9.5 0 0119 0v8z" />
              </svg>
            </button>
            <button 
              className="p-2 text-secondary-500 hover:text-secondary-700 hover:bg-secondary-100 rounded-lg transition-colors"
              title="Settings"
              aria-label="Open settings"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5-5-5h5v-5a7.5 7.5 0 00-15 0v5h5l-5 5-5-5h5V9a9.5 9.5 0 0119 0v8z" />
              </svg>
            </button>
          </div>

          {/* User Menu */}
          <div className="relative">
            <button className="flex items-center space-x-2 p-2 text-sm rounded-lg hover:bg-secondary-100 transition-colors">
              <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-medium">U</span>
              </div>
              <span className="text-secondary-700 font-medium">User</span>
              <svg className="w-4 h-4 text-secondary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;