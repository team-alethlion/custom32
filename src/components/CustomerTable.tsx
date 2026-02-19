import React from 'react';
import { Customer } from '@/types';

interface CustomerTableProps {
  customers: Customer[];
  selectedCustomerId?: string;
  onSelectCustomer: (customer: Customer) => void;
}

export default function CustomerTable({ customers, selectedCustomerId, onSelectCustomer }: CustomerTableProps) {
  const headers = [
    { name: '', w: 'w-8' },
    { name: 'Name', sortable: true },
    { name: 'Email', sortable: true },
    { name: 'Phone number', sortable: true },
    { name: 'Date created', sortable: true },
    { name: 'Organization', sortable: true },
    { name: 'Tags', sortable: true },
    { name: 'Lastest update', sortable: true },
    { name: '', srOnly: true },
  ];

  return (
    <div className="flex-1 overflow-auto bg-surface-light dark:bg-surface-dark relative">
      <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
        <thead className="bg-gray-50 dark:bg-gray-800 sticky top-0 z-10">
          <tr>
            {headers.map((header, idx) => (
              <th
                key={idx}
                scope="col"
                className={`px-6 py-3 text-left text-xs font-medium text-text-secondary-light dark:text-text-secondary-dark uppercase tracking-wider ${header.w || ''} ${header.sortable ? 'cursor-pointer group' : ''}`}
              >
                {header.name && (
                  <>
                    {header.name}
                    {header.sortable && (
                      <span className="material-icons-outlined text-[10px] align-middle opacity-0 group-hover:opacity-100 ml-1">
                        unfold_more
                      </span>
                    )}
                  </>
                )}
                {idx === 0 && (
                  <input
                    type="checkbox"
                    className="rounded border-gray-300 text-indigo-600 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50 dark:bg-gray-700 dark:border-gray-600"
                  />
                )}
                {header.srOnly && <span className="sr-only">Actions</span>}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-surface-light dark:bg-surface-dark divide-y divide-gray-200 dark:divide-gray-700">
          {customers.map((customer) => (
            <tr
              key={customer.id}
              className={`hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer ${
                selectedCustomerId === customer.id
                  ? 'bg-blue-50 dark:bg-gray-800/50 border-l-2 border-indigo-500'
                  : 'border-l-2 border-transparent'
              }`}
              onClick={() => onSelectCustomer(customer)}
            >
              <td className="px-6 py-4 whitespace-nowrap w-8" onClick={(e) => e.stopPropagation()}>
                <input
                  type="checkbox"
                  checked={selectedCustomerId === customer.id}
                  readOnly
                  className="rounded border-gray-300 text-indigo-600 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50 dark:bg-gray-700 dark:border-gray-600"
                />
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center">
                  <div className="flex-shrink-0 h-8 w-8">
                    <img className="h-8 w-8 rounded-full" src={customer.avatar} alt={customer.name} />
                  </div>
                  <div className="ml-3">
                    <div className="text-sm font-medium text-text-primary-light dark:text-text-primary-dark">
                      {customer.name}
                    </div>
                  </div>
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-500 hover:text-blue-700 cursor-pointer">
                {customer.email}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-500 hover:text-blue-700 cursor-pointer">
                {customer.phone}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-text-primary-light dark:text-text-primary-dark">
                {customer.dateCreated}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-text-primary-light dark:text-text-primary-dark flex items-center">
                <span className="w-4 h-4 mr-2 flex items-center justify-center">
                    <img src={customer.organizationLogo} alt={customer.organization} className="max-w-full max-h-full object-contain" />
                </span>
                {customer.organization}
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                {customer.tags.map((tag, i) => (
                  <span
                    key={i}
                    className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full border ${tag.colorClass.includes('border') ? '' : 'border-transparent'} ${tag.colorClass}`}
                  >
                    • {tag.label}
                  </span>
                ))}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-text-primary-light dark:text-text-primary-dark">
                {customer.latestUpdate}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                <div className="flex items-center justify-end space-x-2 text-gray-400">
                  <span className="material-icons-outlined text-lg hover:text-yellow-500 cursor-pointer">star_border</span>
                  <span className="material-icons-outlined text-lg hover:text-gray-600 dark:hover:text-gray-200 cursor-pointer">more_horiz</span>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
