"use client";
import { useEffect } from 'react';
import { useTransactionStore } from '../lib/store';
import { ImportPanel } from '../components/ImportPanel';
import { Filters } from '../components/Filters';
import { TransactionList } from '../components/TransactionList';
import { hydrateFromIndexedDb } from '../lib/db';

export default function Page() {
  const { transactions, initialized, setInitialized, setTransactions } = useTransactionStore();

  useEffect(() => {
    if (!initialized) {
      hydrateFromIndexedDb().then((all) => {
        setTransactions(all);
        setInitialized(true);
      });
    }
  }, [initialized, setInitialized, setTransactions]);

  return (
    <div className="space-y-4">
      <section id="import">
        <ImportPanel />
      </section>
      <Filters />
      <TransactionList transactions={transactions} />
    </div>
  );
}
