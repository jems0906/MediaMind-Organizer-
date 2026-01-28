import React from 'react';

function Tags() {
  return (
    <div className="space-y-6">
      <div className="page-header">
        <div className="flex items-center justify-between">
          <div>
            <h1>Tags</h1>
            <p className="text-secondary-600 mt-2">
              Organize your media with custom tags and labels
            </p>
          </div>
          <button className="btn btn-primary">
            Create Tag
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3">
          <div className="card">
            <div className="card-header">
              <h3>All Tags</h3>
            </div>
            <div className="text-center py-12">
              <svg className="mx-auto h-12 w-12 text-secondary-400" fill="none" stroke="currentColor" viewBox="0 0 48 48">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
              </svg>
              <h3 className="mt-2 text-sm font-medium text-secondary-900">No tags created</h3>
              <p className="mt-1 text-sm text-secondary-500">Create tags to organize your media collection.</p>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="card">
            <div className="card-header">
              <h3>Tag Statistics</h3>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-sm text-secondary-600">Total Tags</span>
                <span className="text-sm font-medium">0</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-secondary-600">Tagged Items</span>
                <span className="text-sm font-medium">0</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-secondary-600">Avg Tags/Item</span>
                <span className="text-sm font-medium">0</span>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <h3>Popular Tags</h3>
            </div>
            <div className="text-center py-8">
              <p className="text-sm text-secondary-500">No popular tags yet</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Tags;