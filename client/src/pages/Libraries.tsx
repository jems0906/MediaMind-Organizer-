import React from 'react';

function Libraries() {
  return (
    <div className="space-y-6">
      <div className="page-header">
        <div className="flex items-center justify-between">
          <div>
            <h1>Media Libraries</h1>
            <p className="text-secondary-600 mt-2">
              Manage your media library sources and scan for new content
            </p>
          </div>
          <button className="btn btn-primary">
            Add Library
          </button>
        </div>
      </div>

      <div className="card">
        <div className="text-center py-12">
          <svg className="mx-auto h-12 w-12 text-secondary-400" fill="none" stroke="currentColor" viewBox="0 0 48 48">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 11H5a2 2 0 00-2 2v6a2 2 0 002 2h14m-5 10v-5a2 2 0 012-2h2a2 2 0 012 2v5m-4 0h4m-4 0a2 2 0 01-2-2 2 2 0 01-2-2h4z" />
          </svg>
          <h3 className="mt-2 text-sm font-medium text-secondary-900">No libraries</h3>
          <p className="mt-1 text-sm text-secondary-500">Get started by creating a new media library.</p>
          <div className="mt-6">
            <button className="btn btn-primary">
              Add Your First Library
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Libraries;