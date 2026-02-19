import React from 'react';
import { Customer } from '@/types';

interface CustomerPreviewProps {
  customer: Customer;
  onClose: () => void;
}

export default function CustomerPreview({ customer, onClose }: CustomerPreviewProps) {
  return (
    <div className="absolute top-12 right-6 w-[500px] bg-surface-light dark:bg-surface-dark shadow-2xl rounded-lg border border-border-light dark:border-border-dark flex flex-col z-50 overflow-hidden h-[85vh]">
      <div className="flex items-center justify-between p-4 border-b border-border-light dark:border-border-dark">
        <div className="flex items-center space-x-2">
          <span className="text-sm font-semibold text-text-primary-light dark:text-text-primary-dark">Customer Preview</span>
          <div className="flex border border-gray-300 dark:border-gray-600 rounded-md">
            <button className="px-2 py-0.5 hover:bg-gray-100 dark:hover:bg-gray-800 border-r border-gray-300 dark:border-gray-600 cursor-pointer">
              <span className="material-icons-outlined text-xs">expand_more</span>
            </button>
            <button className="px-2 py-0.5 hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer">
              <span className="material-icons-outlined text-xs rotate-180">expand_more</span>
            </button>
          </div>
          <span className="text-xs text-text-secondary-light dark:text-text-secondary-dark">4 of 342</span>
        </div>
        <div className="flex items-center space-x-2">
          <button className="px-3 py-1.5 text-xs font-medium border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-800 text-text-primary-light dark:text-text-primary-dark cursor-pointer">View Full Details</button>
          <button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 cursor-pointer" onClick={onClose}>
            <span className="material-icons-outlined text-lg">close</span>
          </button>
        </div>
      </div>

      <div className="overflow-y-auto flex-1 p-6">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-start space-x-4">
            <img alt={customer.name} className="h-14 w-14 rounded-full" src={customer.avatar} />
            <div>
              <div className="flex items-center space-x-2">
                <h2 className="text-xl font-bold text-text-primary-light dark:text-text-primary-dark">{customer.name}</h2>
                <span className="text-[10px] bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 px-1.5 py-0.5 rounded-full">• {customer.assignee}</span>
                <span className="text-[10px] bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300 px-1.5 py-0.5 rounded-full">{customer.assignee} - {customer.latestUpdate}</span>
              </div>
              <div className="flex items-center mt-1 text-sm text-text-secondary-light dark:text-text-secondary-dark">
                <span className="w-3 h-3 mr-1 flex items-center justify-center">
                    <img src={customer.organizationLogo} className="max-w-full max-h-full object-contain" />
                </span>
                {customer.organization}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-4 mb-8 border-b border-border-light dark:border-border-dark pb-6">
          <div>
            <p className="text-[10px] uppercase text-text-secondary-light dark:text-text-secondary-dark tracking-wider">Tickets</p>
            <p className="text-xl font-semibold text-text-primary-light dark:text-text-primary-dark mt-1">{customer.ticketsCount}</p>
          </div>
          <div>
            <p className="text-[10px] uppercase text-text-secondary-light dark:text-text-secondary-dark tracking-wider">Overdue Ticket</p>
            <p className="text-xl font-semibold text-text-primary-light dark:text-text-primary-dark mt-1">{customer.overdueTicketsCount}</p>
          </div>
          <div>
            <p className="text-[10px] uppercase text-text-secondary-light dark:text-text-secondary-dark tracking-wider">Avg. Response Time</p>
            <div className="flex items-baseline space-x-2 mt-1">
              <p className="text-xl font-semibold text-text-primary-light dark:text-text-primary-dark">{customer.avgResponseTime}</p>
              <span className="text-[10px] text-green-600 bg-green-100 dark:bg-green-900/30 px-1 rounded">2% Faster</span>
            </div>
          </div>
          <div>
            <p className="text-[10px] uppercase text-text-secondary-light dark:text-text-secondary-dark tracking-wider">Total Response Time</p>
            <p className="text-xl font-semibold text-text-primary-light dark:text-text-primary-dark mt-1">{customer.totalResponseTime}</p>
          </div>
        </div>

        <div className="mb-8">
          <h3 className="text-sm font-semibold text-text-primary-light dark:text-text-primary-dark mb-4">Customer Details</h3>
          <div className="grid grid-cols-2 gap-y-4 gap-x-8 text-sm">
            <div className="grid grid-cols-3">
              <dt className="text-text-secondary-light dark:text-text-secondary-dark col-span-1">Source</dt>
              <dd className="text-text-primary-light dark:text-text-primary-dark col-span-2 text-right">Contact us form</dd>
            </div>
            <div className="grid grid-cols-3">
              <dt className="text-text-secondary-light dark:text-text-secondary-dark col-span-1">Respon Time</dt>
              <dd className="col-span-2 text-right">
                  <span className={`px-2 py-0.5 rounded-full text-xs border ${customer.tags[0]?.colorClass || 'bg-gray-100 text-gray-800 border-gray-200'}`}>
                      • {customer.status}
                  </span>
              </dd>
            </div>
            <div className="grid grid-cols-3">
              <dt className="text-text-secondary-light dark:text-text-secondary-dark col-span-1">Phone Number</dt>
              <dd className="text-blue-500 cursor-pointer col-span-2 text-right">{customer.phone}</dd>
            </div>
            <div className="grid grid-cols-3">
              <dt className="text-text-secondary-light dark:text-text-secondary-dark col-span-1">Location</dt>
              <dd className="text-text-primary-light dark:text-text-primary-dark col-span-2 flex items-center justify-end">
                <span className="w-3 h-3 mr-1 flex items-center justify-center">
                    <img src={customer.organizationLogo} className="max-w-full max-h-full object-contain" />
                </span>
                {customer.organization}
              </dd>
            </div>
            <div className="grid grid-cols-3">
              <dt className="text-text-secondary-light dark:text-text-secondary-dark col-span-1">Email</dt>
              <dd className="text-right col-span-2">
                <p className="text-blue-500 cursor-pointer">{customer.email}</p>
                {customer.secondaryEmail && <p className="text-blue-500 cursor-pointer mt-1">{customer.secondaryEmail}</p>}
              </dd>
            </div>
            <div className="grid grid-cols-3">
              <dt className="text-text-secondary-light dark:text-text-secondary-dark col-span-1">Description</dt>
              <dd className="text-text-secondary-light dark:text-text-secondary-dark col-span-2 text-right italic">{customer.description || 'Add Description'}</dd>
            </div>
            <div className="grid grid-cols-3">
              <dt className="text-text-secondary-light dark:text-text-secondary-dark col-span-1">Location</dt>
              <dd className="text-text-primary-light dark:text-text-primary-dark col-span-2 text-right">{customer.location}</dd>
            </div>
            <div className="grid grid-cols-3">
              <dt className="text-text-secondary-light dark:text-text-secondary-dark col-span-1">Assignee</dt>
              <dd className="text-text-primary-light dark:text-text-primary-dark col-span-2 flex items-center justify-end">
                <div className="w-5 h-5 rounded-full bg-indigo-600 flex items-center justify-center text-[8px] text-white font-bold mr-2">{customer.assigneeAvatar}</div> {customer.assignee}
              </dd>
            </div>
            <div className="grid grid-cols-3">
              <dt className="text-text-secondary-light dark:text-text-secondary-dark col-span-1">Language Spoken</dt>
              <dd className="text-text-primary-light dark:text-text-primary-dark col-span-2 text-right">{customer.languageSpoken}</dd>
            </div>
            <div className="grid grid-cols-3">
              <dt className="text-text-secondary-light dark:text-text-secondary-dark col-span-1">First Contact</dt>
              <dd className="text-text-primary-light dark:text-text-primary-dark col-span-2 text-right">{customer.firstContact}</dd>
            </div>
            <div className="grid grid-cols-3">
              <dt className="text-text-secondary-light dark:text-text-secondary-dark col-span-1">Timezone</dt>
              <dd className="text-text-primary-light dark:text-text-primary-dark col-span-2 text-right">{customer.timezone}</dd>
            </div>
          </div>
        </div>

        <div className="mb-8 pt-4 border-t border-border-light dark:border-border-dark">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-text-primary-light dark:text-text-primary-dark">Ticket Active</h3>
            <a className="text-xs font-medium text-text-primary-light dark:text-text-primary-dark hover:underline" href="#">View More Ticket</a>
          </div>
          {customer.activeTickets.length > 0 ? (
            customer.activeTickets.map(ticket => (
              <div key={ticket.id} className="bg-white dark:bg-gray-800 border border-border-light dark:border-border-dark rounded-lg p-4 shadow-sm mb-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-text-primary-light dark:text-text-primary-dark">{ticket.id}</span>
                    <span className="text-text-primary-light dark:text-text-primary-dark">{ticket.title}</span>
                  </div>
                  <span className="bg-blue-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">{ticket.status}</span>
                </div>
                <div className="grid grid-cols-4 gap-4 mt-4 text-xs">
                  <div>
                    <p className="text-text-secondary-light dark:text-text-secondary-dark mb-1">Ticket Type</p>
                    <div className="flex items-center text-text-primary-light dark:text-text-primary-dark">
                      <span className="material-icons-outlined text-xs mr-1 text-gray-400">help_outline</span> {ticket.type}
                    </div>
                  </div>
                  <div>
                    <p className="text-text-secondary-light dark:text-text-secondary-dark mb-1">Priority</p>
                    <div className="flex items-center text-text-primary-light dark:text-text-primary-dark">
                      <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${ticket.priority === 'Medium' ? 'bg-yellow-500' : 'bg-gray-400'}`}></span> {ticket.priority}
                    </div>
                  </div>
                  <div>
                    <p className="text-text-secondary-light dark:text-text-secondary-dark mb-1">Assigned to</p>
                    <div className="flex items-center text-text-primary-light dark:text-text-primary-dark">
                      <div className="w-4 h-4 rounded-full bg-blue-600 flex items-center justify-center text-[8px] text-white font-bold mr-1.5">{ticket.assignedToAvatar}</div> {ticket.assignedTo}
                    </div>
                  </div>
                  <div>
                    <p className="text-text-secondary-light dark:text-text-secondary-dark mb-1">Request Date</p>
                    <div className="text-text-primary-light dark:text-text-primary-dark">
                      {ticket.requestDate}
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-sm text-text-secondary-light dark:text-text-secondary-dark italic">No active tickets</div>
          )}
        </div>

        <div className="pt-4 border-t border-border-light dark:border-border-dark">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-text-primary-light dark:text-text-primary-dark">Activity</h3>
            <a className="text-xs font-medium text-text-primary-light dark:text-text-primary-dark hover:underline" href="#">View More Activity</a>
          </div>
          <div className="space-y-6 pl-2">
            {customer.activities.map(activity => (
              <div key={activity.id} className="relative pl-6 border-l border-gray-200 dark:border-gray-700 pb-2">
                <div className="absolute -left-[9px] top-0 bg-white dark:bg-gray-800 p-0.5">
                  <div className={`w-4 h-4 rounded-full flex items-center justify-center ${activity.iconColor}`}>
                    <span className="material-icons-outlined text-[10px]">{activity.icon}</span>
                  </div>
                </div>
                <p className="text-xs text-text-primary-light dark:text-text-primary-dark">
                  {activity.description}
                </p>
                <p className="text-[10px] text-text-secondary-light dark:text-text-secondary-dark mt-0.5">{activity.timestamp}</p>
              </div>
            ))}
            {customer.activities.length === 0 && (
                <div className="text-sm text-text-secondary-light dark:text-text-secondary-dark italic">No activity history</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
