"use client";
import { format } from 'date-fns';
import type { Transaction } from '../types/transaction';
import { useTransactionStore } from '../lib/store';

export function TransactionList({ transactions }: { transactions: Transaction[] }) {
  const { filters } = useTransactionStore();

  const filtered = transactions.filter((t) => {
    if (filters.q && !t.description?.toLowerCase().includes(filters.q.toLowerCase())) return false;
    if (filters.app !== 'all' && (t.app || 'Unknown') !== filters.app) return false;
    if (filters.type !== 'all' && t.type !== filters.type) return false;
    if (filters.from && t.dateISO < filters.from) return false;
    if (filters.to && t.dateISO > filters.to) return false;
    return true;
  }).sort((a, b) => b.dateISO.localeCompare(a.dateISO));

  const totalDebit = filtered.filter((t) => t.type === 'debit').reduce((s, t) => s + t.amount, 0);
  const totalCredit = filtered.filter((t) => t.type === 'credit').reduce((s, t) => s + t.amount, 0);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between rounded-lg border border-gray-200 dark:border-gray-700 p-3 bg-white dark:bg-gray-800">
        <div>
          <div className="text-xs text-gray-500">Transactions</div>
          <div className="text-lg font-semibold">{filtered.length}</div>
        </div>
        <div className="text-right">
          <div className="text-xs text-gray-500">Out / In</div>
          <div className="text-lg font-semibold text-amber-600">₹{totalDebit.toFixed(2)} <span className="text-gray-400">/</span> <span className="text-emerald-600">₹{totalCredit.toFixed(2)}</span></div>
        </div>
      </div>
      <ul className="divide-y divide-gray-200 dark:divide-gray-700 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 overflow-hidden">
        {filtered.map((t) => (
          <li key={t.id} className="p-3 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center text-sm font-semibold">
              {t.app?.slice(0,2) || '??'}
            </div>
            <div className="flex-1">
              <div className="text-sm font-medium line-clamp-1">{t.description || '—'}</div>
              <div className="text-xs text-gray-500">{t.app} • {format(new Date(t.dateISO), 'PPp')}</div>
            </div>
            <div className={`text-sm font-semibold ${t.type === 'debit' ? 'text-amber-600' : 'text-emerald-600'}`}> {t.type === 'debit' ? '-' : '+'}₹{t.amount.toFixed(2)}</div>
          </li>
        ))}
        {filtered.length === 0 && (
          <li className="p-6 text-center text-sm text-gray-500">No transactions yet. Import CSV/JSON above.</li>
        )}
      </ul>
    </div>
  );
}
