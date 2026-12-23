import { useEffect, useState } from 'react';
import { getProducts } from './services/api';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import MatchaBuilder from './components/MatchaBuilder';
import OrderTrackerModal from './components/OrderTrackerModal';
import {
  ArrowRight,
  Sparkles,
  MapPin,
  Clock,
  AtSign,
  Phone,
  Check,
  ShoppingBag,
  Star,
} from 'lucide-react';

const CATEGORIES = ['All', 'Ceremonial', 'Latte', 'Dessert'];

export default function App() {
  const [products, setProducts] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [isTrackerOpen, setIsTrackerOpen] = useState(false);
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Feedback interaktif saat produk masuk keranjang
  const [addedKey, setAddedKey] = useState(null);
  const [toastMsg, setToastMsg] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError('');
        const { data } = await getProducts(activeCategory);
        setProducts(data);
      } catch (err) {
        console.error(err);
        setError('Gagal memuat menu. Pastikan server matcha-backend berjalan di port 5000.');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [activeCategory]);

  const showToast = (text) => {
    setToastMsg(text);
    setTimeout(() => setToastMsg(''), 2200);
  };

  const addToCart = (item) => {
    const cartId = `${item.name}-${item.custom || 'std'}`;
    setCart((prev) => {
      const existing = prev.find((i) => i.cartId === cartId);
      if (existing) {
        return prev.map((i) => (i.cartId === cartId ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { ...item, cartId, qty: 1 }];
    });

    setAddedKey(item.name);
    setTimeout(() => setAddedKey(null), 1200);
    showToast(`${item.name} ditambahkan ke keranjang`);
    setIsCartOpen(true);
  };

  const updateQty = (cartId, delta) => {
    setCart((prev) =>
      prev
        .map((item) => (item.cartId === cartId ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const removeItem = (cartId) => {
    setCart((prev) => prev.filter((item) => item.cartId !== cartId));
  };

  const clearCart = () => setCart([]);

  const totalItems = cart.reduce((sum, i) => sum + i.qty, 0);

  const formatRupiah = (price) =>
    new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);

  // Ambil 3 produk pertama sebagai highlight Best Seller saat kategori 'All'
  const bestSellers = products.slice(0, 3);

  return (
    <div className="min-h-screen w-full flex flex-col overflow-x-hidden bg-ivory text-charcoal font-sans">
      {/* NAVBAR STICKY (Anti-Overlap) */}
      <Navbar
        totalItems={totalItems}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenTracker={() => setIsTrackerOpen(true)}
      />

      <main className="flex-1">
        {/* HERO SECTION — Premium Editorial */}
        <section
          id="home"
          className="bg-gradient-to-br from-forest via-forest-hover/90 to-matcha text-white py-16 sm:py-20 lg:py-24"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Kolom Kiri */}
            <div className="lg:col-span-6 space-y-6 animate-fade-up">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-sage/40 bg-black/20 text-xs tracking-widest uppercase text-sage-light">
                <Sparkles className="w-3.5 h-3.5 text-sage" />
                <span>Single | Origin Uji Matcha</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.12] tracking-tight text-white">
                Whisked to Calm, <br />
                <span className="text-sage-light">Crafted for Focus.</span>
              </h1>

              <p className="text-white/85 text-base sm:text-lg max-w-lg leading-relaxed">
                Rasakan ketenangan dalam setiap cangkir Ceremonial Matcha dari Jepang dipadukan dengan susu oat pilihan dengan seduhan presisi.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#menu"
                  className="inline-flex items-center gap-2 rounded-full bg-white text-forest font-semibold px-7 py-3.5 text-sm hover:bg-cream active:bg-sage-light transition-colors duration-200 shadow-soft-lg"
                >
                  Explore Menu <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="#builder"
                  className="rounded-full border border-white/45 px-6 py-3.5 text-sm font-medium text-white hover:bg-white/15 transition-colors duration-200"
                >
                  Racik Sendiri
                </a>
              </div>
            </div>

            {/* Kolom Kanan — Visual Produk Dominan */}
            <div className="lg:col-span-6 flex justify-center lg:justify-end animate-fade-up">
              <div className="w-full max-w-md aspect-[4/5] rounded-3xl border border-white/20 bg-black/20 p-3 shadow-soft-lg group">
                <div className="w-full h-full overflow-hidden relative rounded-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=900&q=80"
                    alt="Matcharea Ceremonial"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <span className="inline-block text-[10px] tracking-[0.22em] uppercase font-semibold text-forest bg-sage-light px-3 py-1 rounded-full mb-2">
                      Signature Pour
                    </span>
                    <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                      Uji Ceremonial Usucha
                    </h2>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BEST SELLER HIGHLIGHT */}
        {!loading && bestSellers.length > 0 && activeCategory === 'All' && (
          <section className="py-16 bg-cream/60 border-b border-cream-dark/60">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                <div>
                  <p className="text-xs tracking-[0.22em] text-matcha font-semibold uppercase mb-1.5 flex items-center gap-1.5">
                    <Star className="w-3.5 h-3.5 fill-matcha" /> Favorit Pelanggan
                  </p>
                  <h2 className="font-serif text-3xl font-bold text-forest">
                    Best Seller Matcharea
                  </h2>
                </div>
                <a
                  href="#menu"
                  className="text-sm font-medium text-matcha hover:text-forest transition-colors inline-flex items-center gap-1.5"
                >
                  Lihat semua menu <ArrowRight className="w-4 h-4" />
                </a>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {bestSellers.map((item) => {
                  const isAdded = addedKey === item.name;
                  return (
                    <article
                      key={`best-${item.id}`}
                      className="rounded-3xl bg-white border border-cream-dark/60 p-3 shadow-soft hover:shadow-soft-lg hover:bg-ivory transition-all duration-300 flex flex-col h-full"
                    >
                      <div className="aspect-[16/10] rounded-2xl overflow-hidden bg-cream relative">
                        <img
                          src={item.image_url}
                          alt={item.name}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                        />
                        <span className="absolute top-3 left-3 rounded-full bg-forest text-white text-[10px] tracking-widest uppercase font-semibold px-3 py-1">
                          Best Seller
                        </span>
                      </div>

                      <div className="p-4 flex flex-col flex-1 justify-between gap-4">
                        <div className="space-y-1.5">
                          <h3 className="font-serif text-lg font-bold text-forest">
                            {item.name}
                          </h3>
                          <p className="text-xs text-charcoal-muted leading-relaxed">
                            {item.description}
                          </p>
                        </div>

                        <div className="flex items-center justify-between pt-3 border-t border-cream">
                          <span className="text-matcha font-bold text-sm">
                            {formatRupiah(item.price)}
                          </span>
                          <button
                            type="button"
                            onClick={() => addToCart({ name: item.name, price: item.price })}
                            className={`rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-wider transition-all duration-200 flex items-center gap-1.5 ${
                              isAdded
                                ? 'bg-matcha text-white'
                                : 'bg-forest text-white hover:bg-forest-hover active:bg-matcha'
                            }`}
                          >
                            {isAdded ? (
                              <>
                                <Check className="w-3.5 h-3.5" /> Added
                              </>
                            ) : (
                              '+ Add'
                            )}
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* MENU SECTION — Konsisten & Deskripsi Utuh */}
        <section id="menu" className="py-20 bg-ivory">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <p className="text-xs tracking-[0.22em] text-matcha font-semibold uppercase mb-2">
                  Curated Selection
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-forest">
                  Our Menu
                </h2>
              </div>

              {/* Filter Kategori */}
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`px-5 py-2 rounded-full text-xs tracking-wider uppercase font-semibold transition-all duration-200 border ${
                      activeCategory === category
                        ? 'bg-matcha border-matcha text-white shadow-soft'
                        : 'bg-ivory border-cream-dark text-charcoal hover:bg-cream hover:border-sage'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            {error && (
              <div className="p-4 mb-8 rounded-2xl border border-red-300 bg-red-50 text-red-700 text-sm">
                {error}
              </div>
            )}

            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[1, 2, 3, 4].map((n) => (
                  <div key={n} className="h-96 rounded-3xl bg-cream animate-pulse" />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
                {products.map((item) => {
                  const isAdded = addedKey === item.name;
                  return (
                    <article
                      key={item.id}
                      className="group rounded-3xl border border-cream-dark/70 bg-white hover:bg-ivory hover:border-sage hover:shadow-soft-lg transition-all duration-300 flex flex-col h-full p-3"
                    >
                      <div className="aspect-[4/3] overflow-hidden relative rounded-2xl bg-cream">
                        <img
                          src={item.image_url}
                          alt={item.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <span className="absolute top-3 left-3 rounded-full text-[10px] tracking-widest uppercase px-3 py-1 bg-white/95 text-forest font-semibold shadow-sm">
                          {item.grade || item.category}
                        </span>
                      </div>

                      <div className="p-3 pt-4 flex flex-col flex-1 justify-between gap-4">
                        <div className="space-y-1.5">
                          <h3 className="font-serif text-lg font-bold text-forest leading-snug">
                            {item.name}
                          </h3>
                          <p className="text-xs text-charcoal-muted leading-relaxed">
                            {item.description}
                          </p>
                        </div>

                        <div className="flex items-center justify-between pt-3 border-t border-cream mt-auto">
                          <span className="text-matcha font-bold text-sm">
                            {formatRupiah(item.price)}
                          </span>
                          <button
                            type="button"
                            onClick={() => addToCart({ name: item.name, price: item.price })}
                            className={`rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-wider transition-all duration-200 flex items-center gap-1 ${
                              isAdded
                                ? 'bg-matcha text-white'
                                : 'bg-matcha-soft text-forest hover:bg-forest hover:text-white'
                            }`}
                          >
                            {isAdded ? (
                              <>
                                <Check className="w-3.5 h-3.5" /> Added
                              </>
                            ) : (
                              '+ Add'
                            )}
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* CUSTOM MATCHA BUILDER (Akan disempurnakan di Tahap 4) */}
        <MatchaBuilder onAddCustom={addToCart} />

        {/* PHILOSOPHY — Brand Storytelling & Visual */}
        <section id="philosophy" className="py-20 bg-cream border-t border-cream-dark/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Visual Proses */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl overflow-hidden border border-cream-dark shadow-soft-lg bg-white p-3">
                <div className="aspect-[4/5] rounded-2xl overflow-hidden relative">
                  <img
                    src="https://images.unsplash.com/photo-1582793988951-9aed5509eb97?auto=format&fit=crop&w=900&q=80"
                    alt="Proses penyeduhan matcha tradisional"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest/80 via-transparent to-transparent" />
                  <p className="absolute bottom-5 left-5 right-5 text-xs uppercase tracking-[0.2em] text-sage-light font-semibold">
                    Uji, Kyoto Prefecture | First Harvest
                  </p>
                </div>
              </div>
            </div>

            {/* Narasi & 3 Pilar */}
            <div className="lg:col-span-7 space-y-6">
              <p className="text-xs tracking-[0.22em] text-matcha font-semibold uppercase">
                Our Philosophy
              </p>
              <h2 className="font-serif text-3xl lg:text-4xl font-bold leading-snug text-forest">
                “Setiap tegukan adalah jeda sejenak dari ritme yang cepat.”
              </h2>
              <p className="text-charcoal-muted leading-relaxed">
                Matcharea hanya memilih daun teh hijau panen pertama <b><i> (First Harvest) </i></b> dari kebun naungan dari Uji, Prefektur Kyoto, Jepang. Daun dikukus, dikeringkan, lalu digiling perlahan menggunakan batu granit agar aroma, warna, dan karakter alami tetap terjaga sempurna.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="p-4 rounded-2xl bg-white border border-cream-dark/70 space-y-1">
                  <p className="font-serif text-2xl font-bold text-matcha">100%</p>
                  <p className="text-xs font-semibold text-forest">Single-Origin Uji</p>
                  <p className="text-[11px] text-charcoal-muted">Tanpa campuran bubuk tambahan.</p>
                </div>
                <div className="p-4 rounded-2xl bg-white border border-cream-dark/70 space-y-1">
                  <p className="font-serif text-2xl font-bold text-matcha">Stone-Milled</p>
                  <p className="text-xs font-semibold text-forest">Gilingan Granit</p>
                  <p className="text-[11px] text-charcoal-muted">Tekstur halus, bebas gumpalan.</p>
                </div>
                <div className="p-4 rounded-2xl bg-white border border-cream-dark/70 space-y-1">
                  <p className="font-serif text-2xl font-bold text-matcha">0g</p>
                  <p className="text-xs font-semibold text-forest">Pemanis Buatan</p>
                  <p className="text-[11px] text-charcoal-muted">Rasa umami & manis alami.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* VISIT US — Information Architecture Rapi */}
        <section id="visit" className="py-20 bg-ivory border-t border-cream-dark/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14 space-y-2">
              <p className="text-xs tracking-[0.22em] text-matcha font-semibold uppercase">
                Visit Us
              </p>
              <h2 className="font-serif text-3xl lg:text-4xl font-bold text-forest">
                Temukan Ketenangan di Kedai Kami
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-8 rounded-3xl bg-matcha text-white space-y-4 shadow-soft hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                <div className="space-y-3">
                  <MapPin className="w-6 h-6 text-white" />
                  <h3 className="font-serif text-xl font-bold">Alamat</h3>
                  <p className="text-sm text-white/90 leading-relaxed">
                    Jl. Senopati No. 48, Kebayoran Baru
                    <br />
                    Jakarta Selatan, 12190
                  </p>
                </div>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block text-xs uppercase tracking-wider font-semibold text-white underline underline-offset-4 hover:text-sage-light transition-colors pt-2"
                >
                  Buka di Google Maps
                </a>
              </div>

              <div className="p-8 rounded-3xl bg-white border border-cream-dark text-charcoal space-y-4 shadow-soft hover:-translate-y-1 transition-all duration-300">
                <Clock className="w-6 h-6 text-matcha" />
                <h3 className="font-serif text-xl font-bold text-forest">Jam Operasional</h3>
                <div className="text-sm text-charcoal-muted space-y-2.5">
                  <p className="flex justify-between border-b border-cream pb-2">
                    <span>Senin – Jumat</span>
                    <span className="font-semibold text-matcha">08.00 – 21.00</span>
                  </p>
                  <p className="flex justify-between">
                    <span>Sabtu – Minggu</span>
                    <span className="font-semibold text-matcha">09.00 – 22.00</span>
                  </p>
                </div>
              </div>

              <div className="p-8 rounded-3xl bg-forest text-white space-y-4 shadow-soft hover:-translate-y-1 transition-all duration-300">
                <Phone className="w-6 h-6 text-sage" />
                <h3 className="font-serif text-xl font-bold">Kontak &amp; Sosial</h3>
                <div className="space-y-2.5 text-sm text-white/90">
                  <p className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-sage" /> +62 812-3456-7890
                  </p>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 hover:text-sage transition-colors"
                  >
                    <AtSign className="w-4 h-4 text-sage" /> @matcharea.id
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <Footer />

      {/* TOAST NOTIFICATION */}
      {toastMsg && (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2.5 rounded-full bg-forest text-white px-5 py-3 text-xs font-medium shadow-soft-lg border border-sage/30 animate-fade-up"
        >
          <ShoppingBag className="w-4 h-4 text-sage" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* SLIDE-OVER CART DRAWER */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        updateQty={updateQty}
        removeItem={removeItem}
        clearCart={clearCart}
      />

      {/* ORDER TRACKER MODAL */}
      <OrderTrackerModal
        isOpen={isTrackerOpen}
        onClose={() => setIsTrackerOpen(false)}
      />
    </div>
  );
}