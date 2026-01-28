import React from 'react';

function Settings() {
  return (
    <div className="space-y-6">
      <div className="page-header">
        <h1>Settings</h1>
        <p className="text-secondary-600 mt-2">
          Configure your MediaMind Organizer preferences
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="card">
            <div className="card-header">
              <h3>General Settings</h3>
            </div>
            <div className="space-y-6">
              <div className="form-group">
                <label htmlFor="viewMode" className="form-label">Default View Mode</label>
                <select id="viewMode" className="input" aria-label="Default view mode">
                  <option value="grid">Grid View</option>
                  <option value="list">List View</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="itemsPerPage" className="form-label">Items Per Page</label>
                <select id="itemsPerPage" className="input" aria-label="Items per page">
                  <option value="25">25</option>
                  <option value="50">50</option>
                  <option value="100">100</option>
                </select>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <h3>Scan Settings</h3>
            </div>
            <div className="space-y-6">
              <div className="form-group">
                <label htmlFor="autoScan" className="form-label">Auto-scan Libraries</label>
                <div className="flex items-center">
                  <input id="autoScan" type="checkbox" className="rounded" aria-describedby="autoScanDesc" />
                  <span id="autoScanDesc" className="ml-2 text-sm text-secondary-600">
                    Automatically scan for new files on startup
                  </span>
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="watchChanges" className="form-label">Watch for Changes</label>
                <div className="flex items-center">
                  <input id="watchChanges" type="checkbox" className="rounded" aria-describedby="watchChangesDesc" />
                  <span id="watchChangesDesc" className="ml-2 text-sm text-secondary-600">
                    Monitor library folders for file changes
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="card">
            <div className="card-header">
              <h3>About</h3>
            </div>
            <div className="space-y-4">
              <div>
                <h4 className="font-medium">MediaMind Organizer</h4>
                <p className="text-sm text-secondary-600">Version 1.0.0</p>
              </div>
              <div>
                <p className="text-sm text-secondary-600">
                  Smart media organization with playlist generation using metadata analysis.
                </p>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <h3>System Status</h3>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-secondary-600">Server</span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                  Online
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-secondary-600">Database</span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                  Connected
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Settings;