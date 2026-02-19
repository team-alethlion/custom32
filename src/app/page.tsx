'use client';

import React, { useState } from 'react';
import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';
import FilterBar from '@/components/FilterBar';
import CustomerTable from '@/components/CustomerTable';
import CustomerPreview from '@/components/CustomerPreview';
import { customers } from '@/services/data';
import { Customer } from '@/types';

export default function Home() {
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | undefined>(customers[0]);

  return (
    <>
      <Sidebar />
      <main className="flex-1 flex flex-col min-w-0 bg-surface-light dark:bg-surface-dark overflow-hidden relative">
        <Header />
        <FilterBar />
        <CustomerTable
            customers={customers}
            selectedCustomerId={selectedCustomer?.id}
            onSelectCustomer={setSelectedCustomer}
        />
        {selectedCustomer && (
            <div className="hidden lg:flex">
                <CustomerPreview
                    customer={selectedCustomer}
                    onClose={() => setSelectedCustomer(undefined)}
                />
            </div>
        )}
      </main>
    </>
  );
}
