import React from 'react';

export default function FilterBar() {
  return (
    <div className="bg-surface-light dark:bg-surface-dark px-6 py-3 border-b border-border-light dark:border-border-dark flex items-center justify-between flex-shrink-0 space-x-4 overflow-x-auto">
      <div className="flex items-center space-x-4 flex-1">
        <div className="relative max-w-xs w-full">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <span className="material-icons-outlined text-gray-400 text-lg">search</span>
          </span>
          <input
            className="block w-full pl-10 pr-10 py-1.5 text-sm border border-gray-300 dark:border-gray-600 rounded-md leading-5 bg-white dark:bg-gray-800 text-text-primary-light dark:text-text-primary-dark placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            placeholder="Search"
            type="text"
          />
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
            <span className="border border-gray-300 dark:border-gray-600 rounded px-1.5 text-xs text-gray-400">⌘ K</span>
          </div>
        </div>
        <div className="h-6 w-px bg-gray-300 dark:bg-gray-700 mx-2"></div>
        <button className="flex items-center px-3 py-1.5 text-sm text-text-secondary-light dark:text-text-secondary-dark hover:text-text-primary-light dark:hover:text-text-primary-dark hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md transition-colors cursor-pointer">
          <span className="material-icons-outlined text-lg mr-2">calendar_today</span>
          Date Created
        </button>
        <button className="flex items-center px-3 py-1.5 text-sm text-text-secondary-light dark:text-text-secondary-dark hover:text-text-primary-light dark:hover:text-text-primary-dark hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md transition-colors cursor-pointer">
          <span className="material-icons-outlined text-lg mr-2">business</span>
          Organization
        </button>
        <button className="flex items-center px-3 py-1.5 text-sm text-text-secondary-light dark:text-text-secondary-dark hover:text-text-primary-light dark:hover:text-text-primary-dark hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md transition-colors cursor-pointer">
          <span className="material-icons-outlined text-lg mr-2">filter_alt</span>
          All Source
        </button>
      </div>
      <div className="flex items-center space-x-2">
        <button className="flex items-center px-3 py-1.5 text-sm text-text-secondary-light dark:text-text-secondary-dark hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 cursor-pointer">
          <span className="material-icons-outlined text-lg mr-2">view_column</span>
          Manage Column
        </button>
        <div className="flex bg-gray-100 dark:bg-gray-800 rounded-md p-1 border border-gray-200 dark:border-gray-700">
          <button className="px-3 py-1 text-xs font-medium rounded shadow-sm bg-white dark:bg-gray-700 text-text-primary-light dark:text-text-primary-dark cursor-pointer">Customer List</button>
          <button className="px-3 py-1 text-xs font-medium rounded text-text-secondary-light dark:text-text-secondary-dark hover:text-text-primary-light dark:hover:text-text-primary-dark cursor-pointer">Organization</button>
        </div>
      </div>
    </div>
  );
}
