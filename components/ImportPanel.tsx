"use client";
import { useRef, useState } from 'react';
import { parseCsv, parseJson } from '../lib/importers';
import { saveTransactions } from '../lib/db';
import { generateDemoTransactions } from '../lib/demo';
import { useTransactionStore } from '../lib/store';

export function ImportPanel() {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { addTransactions } = useTransactionStore();

  async function onFilesSelected(files: FileList | null) {
    if (!files || files.length === 0) return;
    setError(null);
    setLoading(true);
    try {
      const all = [] as any[];
      for (const file of Array.from(files)) {
        const text = await file.text();
        const lower = file.name.toLowerCase();
        let txs;
        if (lower.endsWith('.csv')) {
          txs = await parseCsv(text);
        } else if (lower.endsWith('.json')) {
          txs = parseJson(text);
        } else {
          continue;
        }
        all.push(...txs);
      }
      if (all.length === 0) {
        setError('No transactions recognized.');
        return;
      }
      await saveTransactions(all);
      addTransactions(all);
    } catch (e: any) {
      setError(e?.message ?? 'Failed to import');
    } finally {
      setLoading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  }

  return (
    <div className="rounded-xl border border-gray-200 dark:border-gray-700 p-4 bg-white dark:bg-gray-800">
      <div className="flex items-center gap-3">
        <button
          className="px-4 py-2 rounded-md bg-brand text-white hover:bg-brand-dark disabled:opacity-60"
          disabled={loading}
          onClick={() => inputRef.current?.click()}
        >
          {loading ? 'Importing…' : 'Import CSV/JSON'}
        </button>
        <button
          className="px-3 py-2 rounded-md border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm"
          disabled={loading}
          onClick={async () => {
            setLoading(true);
            setError(null);
            try {
              const demo = generateDemoTransactions(60);
              await saveTransactions(demo);
              addTransactions(demo);
            } catch (e: any) {
              setError(e?.message ?? 'Failed to add demo data');
            } finally {
              setLoading(false);
            }
          }}
        >
          Load demo data
        </button>
        <input
          ref={inputRef}
          type="file"
          accept=".csv,.json"
          multiple
          className="hidden"
          onChange={(e) => onFilesSelected(e.target.files)}
        />
        {error && <span className="text-sm text-red-600">{error}</span>}
      </div>
      <p className="text-xs text-gray-500 mt-2">Supports exports from common payment apps (CSV/JSON). Data stays on your device.</p>
    </div>
  );
}
