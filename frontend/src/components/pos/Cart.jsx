import { Minus, Plus, Trash2, ShoppingCart, CreditCard, Banknote, QrCode, Landmark } from 'lucide-react';
import { PAYMENT_METHODS } from '../../utils/paymentMethods';

const methodIcons = {
  tunai: Banknote,
  qris: QrCode,
  transfer: Landmark,
  debit: CreditCard,
};

const Cart = ({
  cartItems,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  paidAmount,
  setPaidAmount,
  paymentMethod = 'tunai',
  setPaymentMethod,
  paymentNote = '',
  setPaymentNote,
  onProcessTransaction,
  processing,
}) => {
  const totalAmount = cartItems.reduce((sum, item) => sum + item.sell_price * item.qty, 0);
  const isCash = paymentMethod === 'tunai';
  const changeAmount = isCash && paidAmount ? Math.max(0, Number(paidAmount) - totalAmount) : 0;
  const isPaymentEnough = isCash ? Number(paidAmount) >= totalAmount : totalAmount > 0;

  return (
    <div className="flex flex-col h-full bg-white rounded-xl border border-slate-200 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200 bg-slate-50 rounded-t-xl">
        <h2 className="font-bold text-slate-800 flex items-center gap-2">
          <ShoppingCart size={20} className="text-slate-700" />
          Keranjang
          {cartItems.length > 0 && (
            <span className="bg-slate-900 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
              {cartItems.length}
            </span>
          )}
        </h2>
        {cartItems.length > 0 && (
          <button onClick={onClearCart} className="text-xs text-red-600 hover:text-red-700 font-medium">
            Kosongkan
          </button>
        )}
      </div>

      {/* Cart Items */}
      <div className="flex-1 overflow-y-auto px-4 py-2">
        {cartItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-slate-400 py-10">
            <ShoppingCart size={40} className="mb-2" />
            <p className="text-sm font-medium">Keranjang kosong</p>
            <p className="text-xs">Klik produk untuk menambahkan</p>
          </div>
        ) : (
          <div className="space-y-2">
            {cartItems.map((item) => (
              <div key={item.id} className="flex items-center gap-3 p-2.5 bg-slate-50 border border-slate-100 rounded-xl animate-fade-in">
                <img
                  src={item.image_url || `https://placehold.co/48x48/E2E8F0/64748B?text=P`}
                  alt={item.name}
                  className="w-12 h-12 rounded-lg object-cover bg-slate-200 flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-800 truncate">{item.name}</p>
                  <p className="text-xs text-slate-500">
                    Rp {Number(item.sell_price).toLocaleString('id-ID')} × {item.qty}
                  </p>
                  <p className="text-sm font-bold text-slate-900">
                    Rp {(item.sell_price * item.qty).toLocaleString('id-ID')}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <button
                    onClick={() => onUpdateQty(item.id, item.qty - 1)}
                    className="w-7 h-7 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-700 flex items-center justify-center transition-colors"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="w-8 text-center text-sm font-bold text-slate-800">{item.qty}</span>
                  <button
                    onClick={() => onUpdateQty(item.id, item.qty + 1)}
                    disabled={item.qty >= item.stock}
                    className="w-7 h-7 rounded-lg bg-slate-800 hover:bg-slate-900 text-white flex items-center justify-center transition-colors disabled:opacity-40"
                  >
                    <Plus size={14} />
                  </button>
                  <button
                    onClick={() => onRemoveItem(item.id)}
                    className="w-7 h-7 rounded-lg hover:bg-red-50 text-red-600 flex items-center justify-center transition-colors ml-1"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer — Total, Metode Pembayaran, Bayar, Kembalian */}
      {cartItems.length > 0 && (
        <div className="border-t border-slate-200 px-4 py-3.5 space-y-3 bg-slate-50 rounded-b-xl">
          {/* Total */}
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium text-slate-600">
              Total ({cartItems.reduce((s, i) => s + i.qty, 0)} item)
            </span>
            <span className="text-xl font-extrabold text-slate-900">
              Rp {totalAmount.toLocaleString('id-ID')}
            </span>
          </div>

          {/* Metode Pembayaran */}
          <div>
            <label className="text-xs font-semibold text-slate-600 mb-1.5 block">Metode Pembayaran</label>
            <div className="grid grid-cols-4 gap-1.5">
              {PAYMENT_METHODS.map((method) => {
                const Icon = methodIcons[method.id] || Banknote;
                const active = paymentMethod === method.id;
                return (
                  <button
                    key={method.id}
                    type="button"
                    onClick={() => setPaymentMethod?.(method.id)}
                    className={`flex flex-col items-center justify-center gap-1 py-2 px-1.5 rounded-lg border text-xs font-semibold transition-colors ${
                      active
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                    title={method.desc}
                  >
                    <Icon size={15} />
                    <span>{method.shortLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Input Bayar Tunai vs Non-Tunai */}
          {isCash ? (
            <div>
              <label className="text-xs font-medium text-slate-600 mb-1 block">Uang Bayar (Tunai)</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-slate-500 font-medium">Rp</span>
                <input
                  type="number"
                  placeholder="0"
                  value={paidAmount}
                  onChange={(e) => setPaidAmount(e.target.value)}
                  className="input-field pl-10 text-lg font-bold !py-2"
                  min="0"
                />
              </div>
              <div className="flex gap-1.5 mt-2">
                {[totalAmount, Math.ceil(totalAmount / 10000) * 10000, Math.ceil(totalAmount / 50000) * 50000, 100000]
                  .filter((v, i, a) => a.indexOf(v) === i && v >= totalAmount)
                  .slice(0, 4)
                  .map((amount, idx) => (
                    <button
                      key={amount}
                      type="button"
                      onClick={() => setPaidAmount(String(amount))}
                      className="flex-1 text-xs py-1.5 bg-white border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-100 font-medium transition-colors"
                    >
                      {idx === 0 ? 'Pas' : `${(amount / 1000).toFixed(0)}K`}
                    </button>
                  ))}
              </div>
              {paidAmount && (
                <div className={`flex justify-between items-center p-2.5 rounded-xl mt-2.5 ${isPaymentEnough ? 'bg-emerald-50 border border-emerald-200' : 'bg-red-50 border border-red-200'}`}>
                  <span className={`text-sm font-medium ${isPaymentEnough ? 'text-emerald-800' : 'text-red-700'}`}>
                    {isPaymentEnough ? 'Kembalian' : 'Kurang'}
                  </span>
                  <span className={`text-lg font-extrabold ${isPaymentEnough ? 'text-emerald-800' : 'text-red-700'}`}>
                    Rp {isPaymentEnough ? changeAmount.toLocaleString('id-ID') : (totalAmount - Number(paidAmount)).toLocaleString('id-ID')}
                  </span>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-xl p-3 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500">Nominal {paymentMethod.toUpperCase()} (Pas)</span>
                <span className="font-bold text-slate-900">Rp {totalAmount.toLocaleString('id-ID')}</span>
              </div>
              {paymentMethod === 'qris' && (
                <div className="flex items-center gap-3 p-2 rounded-lg bg-slate-50 border border-slate-200">
                  <div className="w-11 h-11 rounded-md bg-white border border-slate-300 flex items-center justify-center flex-shrink-0">
                    <QrCode size={28} className="text-slate-800" />
                  </div>
                  <p className="text-[11px] text-slate-600 leading-snug">
                    Minta pelanggan scan kode QRIS toko, lalu klik proses setelah pembayaran terkonfirmasi.
                  </p>
                </div>
              )}
              <input
                type="text"
                placeholder="No. referensi / catatan (opsional)"
                value={paymentNote}
                onChange={(e) => setPaymentNote?.(e.target.value)}
                className="input-field !py-1.5 text-xs"
                maxLength={100}
              />
            </div>
          )}

          {/* Process Button */}
          <button
            onClick={onProcessTransaction}
            disabled={!isPaymentEnough || processing || cartItems.length === 0}
            className="w-full btn-success !py-3 text-base flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <CreditCard size={20} />
            {processing ? 'Memproses...' : 'Proses & Cetak Struk'}
          </button>
        </div>
      )}
    </div>
  );
};

export default Cart;
