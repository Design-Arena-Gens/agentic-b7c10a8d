export type TransactionType = 'debit' | 'credit';

export interface Transaction {
  id: string;
  app: string; // source app, e.g., Paytm, PhonePe, GPay
  dateISO: string; // ISO-8601
  description: string;
  amount: number; // positive number
  type: TransactionType;
  category?: string;
}
