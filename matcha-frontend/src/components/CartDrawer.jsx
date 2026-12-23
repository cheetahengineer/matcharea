import { useState } from 'react';
import { X, Trash2, Plus, Minus, CheckCircle2, Loader2, Copy, Check } from 'lucide-react';
import { createOrder } from '../services/api';

export default function CartDrawer({ isOpen, onClose, cart, updateQty, removeItem, clearCart }) {
  const [customerName, setCustomerName] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [orderResult, setOrderResult] = useState(null);
  const [copied, setCopied] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const formatRupiah = (price) =>
    new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);

  const handleCheckout = async (e) => {
    e.preventDefault();
    if (!customerName.trim()) {
      setErrorMsg('Masukkan nama kamu terlebih dahulu.');
      return;
    }
    if (cart.length === 0) return;

    try {
      setSubmitting(true);
      setErrorMsg('');
      const payload = {
        customer_name: customerName.trim(),
        items: cart,
        total_price: totalPrice,
      };
      const { data } = await createOrder(payload);
      setOrderResult({
        id: data.order.id,
        customerName: data.order.customer_name,
      });
      setCustomerName('');
      clearCart();
    } catch (err) {
      console.error(err);
      setErrorMsg('Gagal mengirim pesanan. Pastikan matcha-backend aktif.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyId = () => {
    if (!orderResult?.id) return;
    navigator.clipboard.writeText(String(orderResult.id));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleResetAndClose = () => {
    setOrderResult(null);
    setCopied(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-[#162413]/55 backdrop-blur-sm transition-opacity"
        onClick={handleResetAndClose}
      />

      {/* Panel */}
      <aside className="relative w-full max-w-md bg-[#F7F5EE] border-l border-[#DCD5BF] h-full flex flex-col justify-between z-10 shadow-2xl">
        {/* Header */}
        <div className="p-6 bg-white border-b border-[#ECE8DA] flex items-center justify-between">
          <div>
            <h2 className="font-serif text-2xl font-bold text-[#162413]">Your Order</h2>
            <p className="text-xs text-[#21361B]/65 mt-0.5">{cart.length} item terpilih</p>
          </div>
          <button
            onClick={handleResetAndClose}
            className="p-2 rounded-full border border-[#DCD5BF] text-[#162413] hover:bg-[#ECE8DA] transition"
            aria-label="Tutup Keranjang"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {orderResult ? (
            <div className="p-7 rounded-3xl border border-[#C5DAA9] bg-white text-center space-y-5 shadow-sm">
              <div className="w-14 h-14 rounded-full bg-[#F1F5EC] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8 text-[#537E39]" />
              </div>
              <div className="space-y-1.5">
                <p className="text-sm text-[#162413] font-medium">
                  Pesanan atas nama <span className="font-bold text-[#537E39]">{orderResult.customerName}</span> berhasil masuk!
                </p>
                <p className="text-xs text-[#21361B]/70">
                  Simpan nomor ini untuk cek status di menu <strong>Track Order</strong>:
                </p>
              </div>

              <div className="flex items-center justify-center gap-3 py-3.5 px-4 rounded-2xl bg-[#162413] text-white">
                <span className="font-serif text-2xl font-bold tracking-wider text-[#C5DAA9]">
                  #{orderResult.id}
                </span>
                <button
                  type="button"
                  onClick={handleCopyId}
                  className="inline-flex items-center gap-1.5 rounded-full text-xs uppercase tracking-wider px-3.5 py-1.5 bg-white/15 text-white hover:bg-white hover:text-[#162413] transition"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" /> Tersalin
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" /> Salin
                    </>
                  )}
                </button>
              </div>

              <button
                onClick={handleResetAndClose}
                className="text-xs uppercase tracking-wider font-semibold text-[#537E39] underline underline-offset-4 hover:text-[#162413] transition"
              >
                Tutup &amp; Lanjut Pesan
              </button>
            </div>
          ) : cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center text-[#21361B]/55 py-16">
              <p className="text-sm font-medium text-[#162413]">Keranjang kamu masih kosong.</p>
              <p className="text-xs mt-1">Pilih menu atau racik matcha favoritmu!</p>
            </div>
          ) : (
            cart.map((item, idx) => (
              <div
                key={item.cartId || idx}
                className="p-4 rounded-2xl border border-[#DCD5BF] bg-white flex justify-between gap-4 shadow-sm"
              >
                <div className="space-y-1">
                  <h3 className="font-serif text-sm font-bold text-[#162413]">
                    {item.name}
                  </h3>
                  {item.custom && (
                    <p className="text-[11px] text-[#21361B]/70">
                      {item.custom}
                    </p>
                  )}
                  <p className="text-xs text-[#537E39] font-bold">
                    {formatRupiah(item.price * item.qty)}
                  </p>
                </div>

                <div className="flex flex-col items-end justify-between gap-2">
                  <button
                    onClick={() => removeItem(item.cartId)}
                    className="text-[#21361B]/40 hover:text-red-500 transition"
                    aria-label="Hapus Item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <div className="flex items-center gap-2 rounded-full border border-[#DCD5BF] bg-[#F7F5EE] px-2.5 py-1">
                    <button
                      onClick={() => updateQty(item.cartId, -1)}
                      className="text-[#162413] hover:text-[#537E39]"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="text-xs font-semibold text-[#162413] w-4 text-center">{item.qty}</span>
                    <button
                      onClick={() => updateQty(item.cartId, 1)}
                      className="text-[#162413] hover:text-[#537E39]"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Checkout */}
        {cart.length > 0 && !orderResult && (
          <form
            onSubmit={handleCheckout}
            className="p-6 border-t border-[#DCD5BF] bg-white space-y-4"
          >
            {errorMsg && (
              <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-xl p-2.5">
                {errorMsg}
              </p>
            )}

            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#21361B]/75 mb-1.5">
                Nama Pemesan
              </label>
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Contoh: Nabil"
                className="w-full px-4 py-2.5 rounded-full bg-[#F7F5EE] border border-[#DCD5BF] text-sm text-[#162413] placeholder:text-[#21361B]/40 focus:outline-none focus:border-[#537E39]"
              />
            </div>

            <div className="flex items-center justify-between text-sm pt-2 border-t border-[#ECE8DA]">
              <span className="text-[#21361B]/75 font-medium">Total</span>
              <span className="font-serif text-xl font-bold text-[#162413]">
                {formatRupiah(totalPrice)}
              </span>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-full bg-[#162413] text-white font-semibold py-3.5 text-sm hover:bg-[#537E39] transition flex items-center justify-center gap-2 shadow-md disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" /> Memproses...
                </>
              ) : (
                'Checkout Sekarang'
              )}
            </button>
          </form>
        )}
      </aside>
    </div>
  );
}