import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  getAdminOrders,
  getProducts,
  addProduct,
  updateProduct,
  deleteProduct,
  updateOrderStatus,
} from '../services/api';
import {
  Leaf,
  LogOut,
  Trash2,
  Plus,
  Pencil,
  ClipboardList,
  Coffee,
  TrendingUp,
  Clock,
} from 'lucide-react';

export default function Dashboard() {
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [tab, setTab] = useState('orders');
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    name: '',
    category: 'Latte',
    grade: 'Ceremonial Grade',
    price: '',
    description: '',
    image_url: '',
  });
  const navigate = useNavigate();

  const fetchData = useCallback(async () => {
  try {
    const [ordersRes, productsRes] = await Promise.all([
      getAdminOrders(),
      getProducts(),
    ]);

    setOrders(ordersRes.data);
    setProducts(productsRes.data);
  } catch (err) {
    if (err.response?.status === 401 || err.response?.status === 403) {
      localStorage.removeItem('matcharea_token');
      navigate('/admin');
    } else {
      console.error('Gagal mengambil data dashboard:', err);
    }
  }
}, [navigate]);

useEffect(() => {
  let active = true;

  const loadData = async () => {
    try {
      const [ordersRes, productsRes] = await Promise.all([
        getAdminOrders(),
        getProducts(),
      ]);

      if (active) {
        setOrders(ordersRes.data);
        setProducts(productsRes.data);
      }
    } catch (err) {
      if (!active) return;

      if (err.response?.status === 401 || err.response?.status === 403) {
        localStorage.removeItem('matcharea_token');
        navigate('/admin');
      } else {
        console.error('Gagal mengambil data dashboard:', err);
      }
    }
  };

  loadData();

  return () => {
    active = false;
  };
}, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('matcharea_token');
    navigate('/admin');
  };

  const handleSubmitProduct = async (e) => {
    e.preventDefault();
    try {
      const payload = { ...form, price: Number(form.price) };
      if (editingId) {
        await updateProduct(editingId, payload);
        setEditingId(null);
      } else {
        await addProduct(payload);
      }
      setForm({
        name: '',
        category: 'Latte',
        grade: 'Ceremonial Grade',
        price: '',
        description: '',
        image_url: '',
      });
      fetchData();
    } catch (err) {
      console.error(err);
      alert('Gagal menyimpan menu.');
    }
  };

  const handleEditClick = (product) => {
    setEditingId(product.id);
    setForm({
      name: product.name,
      category: product.category,
      grade: product.grade || '',
      price: product.price,
      description: product.description || '',
      image_url: product.image_url || '',
    });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setForm({
      name: '',
      category: 'Latte',
      grade: 'Ceremonial Grade',
      price: '',
      description: '',
      image_url: '',
    });
  };

  const handleDelete = async (id) => {
    try {
      await deleteProduct(id);
      fetchData();
    } catch (err) {
      console.error(err);
      alert('Gagal menghapus menu.');
    }
  };

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await updateOrderStatus(orderId, newStatus);
      setOrders((prev) =>
        prev.map((order) =>
          order.id === orderId ? { ...order, status: newStatus } : order
        )
      );
    } catch (err) {
      console.error(err);
      alert('Gagal mengubah status pesanan.');
    }
  };

  const getStatusBadge = (status) => {
    if (status === 'selesai') {
      return 'bg-[#F1F5EC] text-[#162413] border-[#C5DAA9]';
    }
    if (status === 'diproses') {
      return 'bg-amber-50 text-amber-900 border-amber-300';
    }
    return 'bg-[#F7F5EE] text-[#21361B] border-[#DCD5BF]';
  };

  const formatRupiah = (price) =>
    new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);

  const totalOrders = orders.length;
  const activeOrders = orders.filter(
    (o) => (o.status || 'pending') !== 'selesai'
  ).length;
  const totalRevenue = orders.reduce(
    (sum, o) => sum + Number(o.total_price || 0),
    0
  );

  return (
    <div className="min-h-screen bg-[#F7F5EE] text-[#162413] font-sans">
      {/* HEADER */}
      <header className="sticky top-0 z-40 border-b border-[#DCD5BF] bg-white/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 font-serif text-xl font-bold text-[#162413]">
            <Leaf className="w-5 h-5 text-[#537E39]" />
            <span>
              MATCHAREA{' '}
              <span className="text-[#537E39] text-sm font-sans font-semibold">
                Admin
              </span>
            </span>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#DCD5BF] text-xs uppercase tracking-wider font-semibold text-[#162413] hover:bg-red-50 hover:border-red-300 hover:text-red-700 transition"
          >
            <LogOut className="w-3.5 h-3.5" /> Logout
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-10 space-y-8">
        {/* KARTU STATISTIK RINGKAS */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div className="p-6 rounded-3xl border border-[#DCD5BF] bg-white flex items-center justify-between shadow-sm">
            <div>
              <p className="text-[11px] uppercase tracking-wider font-semibold text-[#21361B]/65">
                Total Pesanan
              </p>
              <p className="font-serif text-3xl font-bold text-[#162413] mt-1">
                {totalOrders}
              </p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-[#F7F5EE] flex items-center justify-center">
              <ClipboardList className="w-6 h-6 text-[#537E39]" />
            </div>
          </div>

          <div className="p-6 rounded-3xl border border-amber-200 bg-amber-50 flex items-center justify-between shadow-sm">
            <div>
              <p className="text-[11px] uppercase tracking-wider font-semibold text-amber-800">
                Perlu Diproses
              </p>
              <p className="font-serif text-3xl font-bold text-amber-900 mt-1">
                {activeOrders}
              </p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-amber-100 flex items-center justify-center">
              <Clock className="w-6 h-6 text-amber-700" />
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-gradient-to-br from-[#162413] via-[#21361B] to-[#355429] text-white flex items-center justify-between shadow-md">
            <div>
              <p className="text-[11px] uppercase tracking-wider font-semibold text-[#C5DAA9]">
                Total Omzet
              </p>
              <p className="font-serif text-2xl font-bold text-white mt-1">
                {formatRupiah(totalRevenue)}
              </p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-[#C5DAA9]" />
            </div>
          </div>
        </div>

        {/* TAB NAVIGASI */}
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => setTab('orders')}
            className={`px-5 py-2.5 rounded-full text-xs uppercase tracking-wider font-semibold flex items-center gap-2 transition ${
              tab === 'orders'
                ? 'bg-[#162413] text-white shadow-sm'
                : 'bg-white border border-[#DCD5BF] text-[#162413] hover:bg-[#ECE8DA]'
            }`}
          >
            <ClipboardList className="w-4 h-4" /> Pesanan Masuk ({orders.length})
          </button>
          <button
            onClick={() => setTab('products')}
            className={`px-5 py-2.5 rounded-full text-xs uppercase tracking-wider font-semibold flex items-center gap-2 transition ${
              tab === 'products'
                ? 'bg-[#162413] text-white shadow-sm'
                : 'bg-white border border-[#DCD5BF] text-[#162413] hover:bg-[#ECE8DA]'
            }`}
          >
            <Coffee className="w-4 h-4" /> Kelola Menu ({products.length})
          </button>
        </div>

        {tab === 'orders' ? (
          <div className="grid gap-4">
            {orders.length === 0 ? (
              <div className="p-10 rounded-3xl bg-white border border-[#DCD5BF] text-center text-sm text-[#21361B]/65">
                Belum ada pesanan masuk.
              </div>
            ) : (
              orders.map((order) => (
                <div
                  key={order.id}
                  className="p-6 rounded-3xl border border-[#DCD5BF] bg-white space-y-4 shadow-sm"
                >
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3">
                    <div>
                      <h3 className="font-serif text-lg font-bold text-[#162413]">
                        {order.customer_name}
                      </h3>
                      <p className="text-xs text-[#21361B]/60 mt-0.5">
                        Order #{order.id} •{' '}
                        {new Date(order.created_at).toLocaleString('id-ID')}
                      </p>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                      <span className="font-serif text-[#537E39] font-bold text-lg">
                        {formatRupiah(order.total_price)}
                      </span>
                      <select
                        value={order.status || 'pending'}
                        onChange={(e) =>
                          handleStatusChange(order.id, e.target.value)
                        }
                        className={`px-4 py-1.5 rounded-full text-xs uppercase tracking-wider font-semibold border focus:outline-none cursor-pointer ${getStatusBadge(
                          order.status
                        )}`}
                      >
                        <option value="pending" className="text-[#162413] bg-white">
                          Pending
                        </option>
                        <option value="diproses" className="text-[#162413] bg-white">
                          Diproses
                        </option>
                        <option value="selesai" className="text-[#162413] bg-white">
                          Selesai
                        </option>
                      </select>
                    </div>
                  </div>

                  <ul className="space-y-1.5 text-xs text-[#21361B]/85 border-t border-[#ECE8DA] pt-3">
                    {(order.items || []).map((item, idx) => (
                      <li key={idx}>
                        <span className="text-[#537E39] font-bold">
                          {item.qty}x
                        </span>{' '}
                        <span className="font-medium text-[#162413]">
                          {item.name}
                        </span>
                        {item.custom && (
                          <span className="text-[#21361B]/60">
                            {' '}
                            — {item.custom}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <form
              onSubmit={handleSubmitProduct}
              className="lg:col-span-4 p-6 rounded-3xl border border-[#DCD5BF] bg-white space-y-4 h-fit shadow-sm"
            >
              <h2 className="font-serif text-xl font-bold text-[#162413] flex items-center gap-2">
                {editingId ? (
                  <Pencil className="w-4 h-4 text-[#537E39]" />
                ) : (
                  <Plus className="w-5 h-5 text-[#537E39]" />
                )}
                {editingId ? 'Edit Menu' : 'Tambah Menu'}
              </h2>
              <input
                placeholder="Nama Menu"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-4 py-2.5 rounded-full bg-[#F7F5EE] border border-[#DCD5BF] text-sm text-[#162413] placeholder:text-[#21361B]/45 focus:outline-none focus:border-[#537E39]"
                required
              />
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full px-4 py-2.5 rounded-full bg-[#F7F5EE] border border-[#DCD5BF] text-sm text-[#162413] focus:outline-none focus:border-[#537E39]"
              >
                <option value="Ceremonial">Ceremonial</option>
                <option value="Latte">Latte</option>
                <option value="Dessert">Dessert</option>
              </select>
              <input
                placeholder="Grade (cth: Ceremonial Grade)"
                value={form.grade}
                onChange={(e) => setForm({ ...form, grade: e.target.value })}
                className="w-full px-4 py-2.5 rounded-full bg-[#F7F5EE] border border-[#DCD5BF] text-sm text-[#162413] placeholder:text-[#21361B]/45 focus:outline-none focus:border-[#537E39]"
              />
              <input
                type="number"
                placeholder="Harga (angka)"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                className="w-full px-4 py-2.5 rounded-full bg-[#F7F5EE] border border-[#DCD5BF] text-sm text-[#162413] placeholder:text-[#21361B]/45 focus:outline-none focus:border-[#537E39]"
                required
              />
              <input
                placeholder="URL Gambar"
                value={form.image_url}
                onChange={(e) => setForm({ ...form, image_url: e.target.value })}
                className="w-full px-4 py-2.5 rounded-full bg-[#F7F5EE] border border-[#DCD5BF] text-sm text-[#162413] placeholder:text-[#21361B]/45 focus:outline-none focus:border-[#537E39]"
              />
              <textarea
                placeholder="Deskripsi singkat"
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                className="w-full px-4 py-3 rounded-2xl bg-[#F7F5EE] border border-[#DCD5BF] text-sm text-[#162413] placeholder:text-[#21361B]/45 focus:outline-none focus:border-[#537E39]"
                rows={3}
              />
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="flex-1 rounded-full bg-[#162413] text-white font-semibold py-2.5 text-sm hover:bg-[#537E39] transition shadow-sm"
                >
                  {editingId ? 'Simpan Perubahan' : 'Simpan Menu'}
                </button>
                {editingId && (
                  <button
                    type="button"
                    onClick={handleCancelEdit}
                    className="px-5 rounded-full border border-[#DCD5BF] text-sm font-medium text-[#162413] hover:bg-[#ECE8DA] transition"
                  >
                    Batal
                  </button>
                )}
              </div>
            </form>

            <div className="lg:col-span-8 space-y-3">
              {products.map((p) => (
                <div
                  key={p.id}
                  className="p-4 rounded-2xl border border-[#DCD5BF] bg-white flex items-center justify-between gap-4 shadow-sm"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={p.image_url}
                      alt={p.name}
                      className="w-16 h-16 rounded-xl object-cover border border-[#ECE8DA]"
                    />
                    <div>
                      <h3 className="font-serif font-bold text-[#162413]">
                        {p.name}
                      </h3>
                      <p className="text-xs text-[#537E39] font-semibold mt-0.5">
                        {formatRupiah(p.price)} •{' '}
                        <span className="text-[#21361B]/65 font-normal">
                          {p.category}
                        </span>
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleEditClick(p)}
                      className="text-[#21361B]/60 hover:text-[#537E39] p-2 rounded-full hover:bg-[#F1F5EC] transition"
                      title="Edit Menu"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(p.id)}
                      className="text-[#21361B]/50 hover:text-red-600 p-2 rounded-full hover:bg-red-50 transition"
                      title="Hapus Menu"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}