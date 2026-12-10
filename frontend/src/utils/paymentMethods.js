export const PAYMENT_METHODS = [
  { id: 'tunai', label: 'Tunai', shortLabel: 'Tunai', desc: 'Bayar dengan uang tunai' },
  { id: 'qris', label: 'QRIS', shortLabel: 'QRIS', desc: 'Scan QRIS bayar pas' },
  { id: 'transfer', label: 'Transfer Bank', shortLabel: 'Transfer', desc: 'Transfer antar bank' },
  { id: 'debit', label: 'Kartu Debit/Kredit', shortLabel: 'Kartu', desc: 'Mesin EDC Debit / Kredit' },
];

export const getPaymentMethodLabel = (method) => {
  const found = PAYMENT_METHODS.find((m) => m.id === String(method || 'tunai').toLowerCase());
  return found ? found.label : 'Tunai';
};
