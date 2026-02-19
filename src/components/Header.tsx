import React from 'react';

export default function Header() {
  return (
    <header className="bg-surface-light dark:bg-surface-dark border-b border-border-light dark:border-border-dark py-4 px-6 flex items-center justify-between flex-shrink-0">
      <div>
        <h1 className="text-2xl font-bold text-text-primary-light dark:text-text-primary-dark">Customer</h1>
        <p className="text-xs text-text-secondary-light dark:text-text-secondary-dark mt-1">324 Customer</p>
      </div>
      <div className="flex items-center space-x-4">
        <div className="flex space-x-2">
          <button className="bg-primary hover:bg-green-600 text-white px-4 py-2 rounded-l-md text-sm font-medium transition-colors duration-200 cursor-pointer">
            Add customer
          </button>
          <button className="bg-primary hover:bg-green-600 text-white px-2 py-2 rounded-r-md border-l border-green-600 transition-colors duration-200 cursor-pointer">
            <span className="material-icons-outlined text-sm">expand_more</span>
          </button>
        </div>
      </div>
    </header>
  );
}
