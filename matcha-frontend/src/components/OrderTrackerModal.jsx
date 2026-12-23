import { useState } from 'react';
import { X, Search, Loader2, PackageCheck, Clock, ChefHat, AlertCircle } from 'lucide-react';
import { trackOrder } from '../services/api';

export default function OrderTrackerModal({ isOpen, onClose }) {
  const [orderId, setOrderId] = useState('');
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const formatRupiah = (price) =>
    new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);

  const handleTrack = async (e) => {
    e.preventDefault();
    const cleanedId = orderId.replace('#', '').trim();
    if (!cleanedId) {
      setErrorMsg('Masukkan nomor Order ID terlebih dahulu.');
      return;
    }

    try {
      setLoading(true);
      setErrorMsg('');
      setOrder(null);
      const { data } = await trackOrder(cleanedId);
      setOrder(data);
    } catch (err) {
      console.error(err);
      if (err.response?.status === 404) {
        setErrorMsg(`Pesanan dengan ID #${cleanedId} tidak ditemukan.`);
      } else {
        setErrorMsg('Gagal melacak pesanan. Pastikan server matcha-backend aktif.');
      }
    } finally {
      setLoading(false);
    }
  };

  const getStatusInfo = (status) => {
    const s = (status || 'pending').toLowerCase();
    if (s === 'selesai') {
      return {
        label: 'Selesai — Siap Diambil',
        bg: 'bg-[#F1F5EC] border-[#C5DAA9] text-[#162413]',
        icon: <PackageCheck className="w-5 h-5 text-[#537E39]" />,
      };
    }
    if (s === 'diproses') {
      return {
        label: 'Sedang Diramu Barista',
        bg: 'bg-amber-50 border-amber-300 text-amber-900',
        icon: <ChefHat className="w-5 h-5 text-amber-600" />,
      };
    }
    return {
      label: 'Menunggu Diproses',
      bg: 'bg-[#F7F5EE] border-[#DCD5BF] text-[#162413]',
      icon: <Clock className="w-5 h-5 text-[#537E39]" />,
    };
  };

  const handleClose = () => {
    setOrderId('');
    setOrder(null);
    setErrorMsg('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-[#162413]/60 backdrop-blur-sm transition-opacity"
        onClick={handleClose}
      />

      {/* Modal Box */}
      <div className="relative w-full max-w-md rounded-3xl bg-white border border-[#DCD5BF] p-6 sm:p-8 z-10 shadow-2xl space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#537E39] font-semibold">
              Order Tracker
            </p>
            <h2 className="font-serif text-2xl font-bold text-[#162413] mt-0.5">
              Lacak Pesanan Kamu
            </h2>
          </div>
          <button
            onClick={handleClose}
            className="p-2 rounded-full border border-[#DCD5BF] text-[#162413] hover:bg-[#ECE8DA] transition"
            aria-label="Tutup Modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Input */}
        <form onSubmit={handleTrack} className="flex gap-2">
          <input
            type="text"
            value={orderId}
            onChange={(e) => setOrderId(e.target.value)}
            placeholder="Contoh: 4 atau #4"
            className="flex-1 px-4 py-2.5 rounded-full bg-[#F7F5EE] border border-[#DCD5BF] text-sm text-[#162413] placeholder:text-[#21361B]/45 focus:outline-none focus:border-[#537E39]"
          />
          <button
            type="submit"
            disabled={loading}
            className="px-5 py-2.5 rounded-full bg-[#162413] text-white text-sm font-semibold hover:bg-[#537E39] transition flex items-center gap-2 disabled:opacity-60 shrink-0"
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <>
                <Search className="w-4 h-4" /> Cek
              </>
            )}
          </button>
        </form>

        {/* Error */}
        {errorMsg && (
          <div className="flex items-center gap-2.5 p-3.5 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Hasil Lacak */}
        {order && (
          <div className="p-5 rounded-2xl bg-[#F7F5EE] border border-[#DCD5BF] space-y-4">
            <div className="flex items-center justify-between border-b border-[#DCD5BF]/70 pb-3">
              <div>
                <p className="text-[11px] uppercase tracking-wider text-[#21361B]/65">
                  Order #{order.id}
                </p>
                <h3 className="font-serif text-lg font-bold text-[#162413]">
                  {order.customer_name}
                </h3>
              </div>
              <span className="font-serif text-base font-bold text-[#537E39]">
                {formatRupiah(order.total_price)}
              </span>
            </div>

            {(() => {
              const info = getStatusInfo(order.status);
              return (
                <div className={`flex items-center gap-3 p-3.5 rounded-2xl border ${info.bg}`}>
                  {info.icon}
                  <div>
                    <p className="text-[10px] uppercase tracking-wider opacity-75">Status Saat Ini</p>
                    <p className="text-sm font-bold">{info.label}</p>
                  </div>
                </div>
              );
            })()}

            <ul className="space-y-1.5 text-xs text-[#21361B]/85 pt-1">
              {(order.items || []).map((item, idx) => (
                <li key={idx} className="flex justify-between gap-2">
                  <span>
                    <strong className="text-[#537E39]">{item.qty}x</strong> {item.name}
                    {item.custom && <span className="text-[#21361B]/60"> — {item.custom}</span>}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}