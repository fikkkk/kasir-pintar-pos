import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Calendar, Eye, Printer, FileText } from 'lucide-react';
import Receipt from '../components/pos/Receipt';
import { PAYMENT_METHODS, getPaymentMethodLabel } from '../utils/paymentMethods';
import api from '../utils/api';
import toast from 'react-hot-toast';

const TransactionPage = () => {
  const { isAdmin } = useAuth();
  const [transactions, setTransactions] = useState([]);
  const [filterDate, setFilterDate] = useState('');
  const [filterMethod, setFilterMethod] = useState('');
  const [selectedReceipt, setSelectedReceipt] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchTransactions = async () => {
    setLoading(true);
    try {
      const params = {};
      if (isAdmin && filterDate) {
        params.date = filterDate;
      }
      if (filterMethod) {
        params.payment_method = filterMethod;
      }
      const res = await api.get('/transactions', { params });
      setTransactions(res.data.data || []);
    } catch {
      toast.error('Gagal memuat riwayat transaksi.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, [filterDate, filterMethod, isAdmin]);

  const handleViewDetail = async (id) => {
    try {
      const res = await api.get(`/transactions/${id}`);
      const tx = res.data.data;
      setSelectedReceipt({
        ...tx,
        cashier: tx.cashier_name,
      });
    } catch {
      toast.error('Gagal memuat detail transaksi.');
    }
  };

  const totalRevenue = transactions.reduce((sum, tx) => sum + Number(tx.total_amount), 0);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 no-print">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900">Riwayat Transaksi &amp; Laporan</h1>
          <p className="text-sm text-gray-500 mt-1">
            {isAdmin
              ? 'Lihat semua transaksi penjualan dan filter berdasarkan tanggal'
              : 'Menampilkan riwayat transaksi hari ini (Role Kasir)'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={filterMethod}
            onChange={(e) => setFilterMethod(e.target.value)}
            className="input-field w-40 !py-2 text-sm"
          >
            <option value="">Semua Metode</option>
            {PAYMENT_METHODS.map((m) => (
              <option key={m.id} value={m.id}>{m.label}</option>
            ))}
          </select>

          {isAdmin && (
            <>
              <div className="relative">
                <Calendar size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="date"
                  value={filterDate}
                  onChange={(e) => setFilterDate(e.target.value)}
                  className="input-field pl-9 w-44 !py-2 text-sm"
                />
              </div>
              {(filterDate || filterMethod) && (
                <button
                  onClick={() => { setFilterDate(''); setFilterMethod(''); }}
                  className="btn-secondary text-sm !py-2"
                >
                  Reset
                </button>
              )}
            </>
          )}
        </div>
      </div>

      {/* Ringkasan */}
      <div className="grid sm:grid-cols-2 gap-4 mb-6 no-print">
        <div className="card flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500">Total Transaksi Ditampilkan</p>
            <p className="text-2xl font-extrabold text-gray-900">{transactions.length}</p>
          </div>
          <FileText size={32} className="text-slate-700" />
        </div>
        <div className="card flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-500">Total Nilai Penjualan</p>
            <p className="text-2xl font-extrabold text-emerald-700">
              Rp {totalRevenue.toLocaleString('id-ID')}
            </p>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="card overflow-hidden no-print">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-50 text-gray-600 uppercase text-xs border-b border-gray-200">
              <tr>
                <th className="py-3 px-4">No. Invoice</th>
                <th className="py-3 px-4">Tanggal &amp; Waktu</th>
                <th className="py-3 px-4">Kasir</th>
                <th className="py-3 px-4">Metode</th>
                <th className="py-3 px-4 text-right">Total</th>
                <th className="py-3 px-4 text-right">Bayar</th>
                <th className="py-3 px-4 text-right">Kembalian</th>
                <th className="py-3 px-4 text-center">Detail / Struk</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan="8" className="py-8 text-center text-slate-400">Memuat data...</td>
                </tr>
              ) : transactions.length === 0 ? (
                <tr>
                  <td colSpan="8" className="py-8 text-center text-slate-400">Tidak ada transaksi ditemukan.</td>
                </tr>
              ) : (
                transactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-slate-50">
                    <td className="py-3 px-4 font-mono font-bold text-slate-800">{tx.invoice_number}</td>
                    <td className="py-3 px-4 text-slate-600">
                      {new Date(tx.transaction_date).toLocaleString('id-ID')}
                    </td>
                    <td className="py-3 px-4 font-medium text-slate-700">{tx.cashier_name}</td>
                    <td className="py-3 px-4">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200">
                        {getPaymentMethodLabel(tx.payment_method)}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right font-bold text-slate-900">
                      Rp {Number(tx.total_amount).toLocaleString('id-ID')}
                    </td>
                    <td className="py-3 px-4 text-right text-slate-600">
                      Rp {Number(tx.paid_amount).toLocaleString('id-ID')}
                    </td>
                    <td className="py-3 px-4 text-right text-emerald-700 font-semibold">
                      Rp {Number(tx.change_amount).toLocaleString('id-ID')}
                    </td>
                    <td className="py-3 px-4 text-center">
                      <button
                        onClick={() => handleViewDetail(tx.id)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200 text-xs font-semibold transition-colors"
                      >
                        <Eye size={14} />
                        <Printer size={14} />
                        Struk
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Receipt Modal */}
      {selectedReceipt && (
        <Receipt
          transaction={selectedReceipt}
          onClose={() => setSelectedReceipt(null)}
          onPrint={() => window.print()}
        />
      )}
    </div>
  );
};

export default TransactionPage;
