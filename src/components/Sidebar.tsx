import React from 'react';
import Link from 'next/link';

export default function Sidebar() {
  const navItems = [
    { name: 'Dashboard', icon: 'dashboard', href: '#' },
    { name: 'Inbox', icon: 'inbox', href: '#' },
    { name: 'Notification', icon: 'notifications', href: '#' },
    { name: 'Ticket', icon: 'confirmation_number', href: '#' },
    { name: 'Knowledge Base', icon: 'lightbulb', href: '#' },
    { name: 'Customer', icon: 'people', href: '#', active: true },
    { name: 'Forum', icon: 'forum', href: '#' },
    { name: 'Report', icon: 'bar_chart', href: '#' },
  ];

  return (
    <aside className="w-64 flex-shrink-0 bg-gray-50 dark:bg-gray-900 border-r border-border-light dark:border-border-dark flex flex-col h-full overflow-y-auto">
      <div className="p-4 flex items-center space-x-3 border-b border-gray-200 dark:border-gray-800">
        <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold text-xs">
          FS
        </div>
        <div className="flex-1">
          <h2 className="text-sm font-semibold text-text-primary-light dark:text-text-primary-dark">Fikri Studio</h2>
          <p className="text-xs text-text-secondary-light dark:text-text-secondary-dark">Agent Admin</p>
        </div>
        <span className="material-icons-outlined text-text-secondary-light dark:text-text-secondary-dark cursor-pointer text-sm">unfold_more</span>
      </div>

      <nav className="flex-1 px-2 py-4 space-y-1">
        {navItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className={`group flex items-center px-2 py-2 text-sm font-medium rounded-md ${
              item.active
                ? 'bg-gray-200 dark:bg-gray-800 text-text-primary-light dark:text-text-primary-dark'
                : 'text-text-secondary-light dark:text-text-secondary-dark hover:bg-gray-200 dark:hover:bg-gray-800 hover:text-text-primary-light dark:hover:text-text-primary-dark'
            }`}
          >
            <span className="material-icons-outlined mr-3 text-lg">{item.icon}</span>
            {item.name}
          </Link>
        ))}

        <div className="pt-4 pb-2">
          <p className="px-2 text-xs font-semibold text-text-secondary-light dark:text-text-secondary-dark uppercase tracking-wider">
            Conversation
          </p>
          <a className="mt-2 group flex items-center justify-between px-2 py-2 text-sm font-medium rounded-md text-text-secondary-light dark:text-text-secondary-dark hover:bg-gray-200 dark:hover:bg-gray-800" href="#">
            <div className="flex items-center">
              <span className="material-icons-outlined mr-3 text-lg">call</span>
              <div className="flex flex-col">
                <span>Call</span>
                <span className="text-[10px] text-gray-400">(123) 45678...</span>
              </div>
            </div>
            <span className="bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">1</span>
          </a>
          <a className="group flex items-center justify-between px-2 py-2 text-sm font-medium rounded-md text-text-secondary-light dark:text-text-secondary-dark hover:bg-gray-200 dark:hover:bg-gray-800" href="#">
            <div className="flex items-center">
              <span className="material-icons-outlined mr-3 text-lg">chat</span>
              Side Conversa...
            </div>
            <span className="text-xs text-gray-400">0</span>
          </a>
        </div>

        <div className="pt-4 pb-2">
          <div className="px-2 flex justify-between items-center">
            <p className="text-xs font-semibold text-text-secondary-light dark:text-text-secondary-dark uppercase tracking-wider">
              Pinned Tickets
            </p>
            <button className="text-[10px] text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">Unpin All</button>
          </div>
          <div className="mt-2 space-y-1">
            <a className="group flex items-center justify-between px-2 py-1.5 text-xs font-medium rounded-md text-text-secondary-light dark:text-text-secondary-dark hover:bg-gray-200 dark:hover:bg-gray-800" href="#">
              <div className="flex items-center">
                <span className="w-2 h-2 rounded-full bg-green-500 mr-2"></span>
                #TC-192 produc...
              </div>
              <span className="material-icons-outlined text-sm text-gray-400 opacity-0 group-hover:opacity-100">close</span>
            </a>
            <a className="group flex items-center justify-between px-2 py-1.5 text-xs font-medium rounded-md text-text-secondary-light dark:text-text-secondary-dark hover:bg-gray-200 dark:hover:bg-gray-800" href="#">
              <div className="flex items-center">
                <span className="w-2 h-2 rounded-full bg-green-500 mr-2"></span>
                #TC-191 paymen...
              </div>
              <span className="material-icons-outlined text-sm text-gray-400 opacity-0 group-hover:opacity-100">close</span>
            </a>
            <a className="group flex items-center justify-between px-2 py-1.5 text-xs font-medium rounded-md text-text-secondary-light dark:text-text-secondary-dark hover:bg-gray-200 dark:hover:bg-gray-800" href="#">
              <div className="flex items-center">
                <span className="material-icons-outlined text-sm mr-2">call</span>
                +1 678-908-78...
              </div>
              <span className="material-icons-outlined text-sm text-gray-400 opacity-0 group-hover:opacity-100">close</span>
            </a>
            <button className="w-full text-left px-2 py-2 text-xs font-medium text-text-primary-light dark:text-text-primary-dark hover:text-indigo-600 flex items-center">
              <span className="material-icons-outlined text-sm mr-2">add</span>
              Add new
            </button>
          </div>
        </div>
      </nav>

      <div className="p-4 border-t border-gray-200 dark:border-gray-800">
        <a className="flex items-center text-sm font-medium text-text-secondary-light dark:text-text-secondary-dark hover:text-text-primary-light dark:hover:text-text-primary-dark mb-4" href="#">
          <span className="material-icons-outlined mr-3 text-lg">help_outline</span>
          Help & Support
        </a>
        <div className="flex items-center space-x-2">
          <span className="material-icons-outlined text-xl">token</span>
          <div>
            <p className="text-[10px] text-text-secondary-light dark:text-text-secondary-dark uppercase">Powered by</p>
            <p className="text-sm font-bold">kirridesk</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
