"use client";
import { useMemo } from 'react';
import { useTransactionStore } from '../lib/store';

export function Filters() {
  const { filters, setFilters, transactions } = useTransactionStore();

  const apps = useMemo(() => {
    const set = new Set<string>();
    for (const t of transactions) set.add(t.app || 'Unknown');
    return ['all', ...Array.from(set)];
  }, [transactions]);

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      <input
        value={filters.q}
        onChange={(e) => setFilters({ q: e.target.value })}
        placeholder="Search description"
        className="col-span-2 sm:col-span-2 px-3 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800"
      />
      <select
        value={filters.app}
        onChange={(e) => setFilters({ app: e.target.value as any })}
        className="px-3 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800"
      >
        {apps.map((a) => (
          <option key={a} value={a}>{a}</option>
        ))}
      </select>
      <select
        value={filters.type}
        onChange={(e) => setFilters({ type: e.target.value as any })}
        className="px-3 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800"
      >
        <option value="all">all</option>
        <option value="debit">debit</option>
        <option value="credit">credit</option>
      </select>
    </div>
  );
}
