import { useEffect, useState } from 'react';
import { Sparkles, Check, ShoppingBag } from 'lucide-react';

const GRADES = [
  {
    id: 'ceremonial',
    name: 'Ceremonial Uji',
    desc: 'Umami lembut, warna hijau zamrud pekat',
    price: 42000,
    swatch: 'from-[#2A5C29] to-[#4F8A41]',
  },
  {
    id: 'premium',
    name: 'Premium Uji',
    desc: 'Seimbang, cocok dipadukan susu',
    price: 32000,
    swatch: 'from-[#3E6E33] to-[#6D9E52]',
  },
  {
    id: 'culinary',
    name: 'House Blend',
    desc: 'Bold & earthy, lebih terasa pahit teh',
    price: 26000,
    swatch: 'from-[#4A6B32] to-[#7D9B59]',
  },
];

const MILKS = [
  { id: 'oat', name: 'Oat Milk', extra: 6000, layerColor: 'bg-[#EDE6D4]' },
  { id: 'almond', name: 'Almond Milk', extra: 4000, layerColor: 'bg-[#F3ECE0]' },
  { id: 'fresh', name: 'Fresh Milk', extra: 0, layerColor: 'bg-[#FFFFFF]' },
  { id: 'none', name: 'Tanpa Susu (Pure)', extra: 0, layerColor: 'bg-transparent' },
];

const SWEETNESS = ['Less Sweet (50%)', 'Normal (100%)', 'Unsweetened (0%)'];
const ICE_LEVELS = ['Less Ice', 'Normal Ice', 'Hot'];

export default function MatchaBuilder({ onAddCustom }) {
  const [grade, setGrade] = useState(GRADES[0]);
  const [milk, setMilk] = useState(MILKS[0]);
  const [sweetness, setSweetness] = useState(SWEETNESS[0]);
  const [ice, setIce] = useState(ICE_LEVELS[0]);

  const [priceKey, setPriceKey] = useState(0);
  const [justAdded, setJustAdded] = useState(false);

  const totalPrice = grade.price + milk.extra;

  // Memicu animasi pop pada angka total harga setiap kali harga berubah
  useEffect(() => {
    setPriceKey((prev) => prev + 1);
  }, [totalPrice]);

  const formatRupiah = (price) =>
    new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);

  const handleAdd = () => {
    onAddCustom({
      name: `Custom ${grade.name}`,
      price: totalPrice,
      custom: `${milk.name} • ${ice} • ${sweetness}`,
    });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <section
      id="builder"
      className="py-20 bg-gradient-to-b from-ivory to-cream/50 border-t border-cream-dark/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14 space-y-2.5">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-matcha-soft border border-sage/60 text-xs tracking-[0.2em] uppercase text-matcha font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Custom Matcha Lab</span>
          </div>
          <h2 className="font-serif text-3xl lg:text-4xl font-bold text-forest">
            Blend Your Cup of Matcha
          </h2>
          <p className="text-sm text-charcoal-muted max-w-xl mx-auto">
            Sesuaikan grade bubuk matcha, pilihan susu, tingkat manis, dan penyajian sesuai selera.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* KOLOM KIRI: Pilihan Racikan */}
          <div className="lg:col-span-8 space-y-8 bg-white border border-cream-dark/80 rounded-3xl p-6 sm:p-8 shadow-soft">
            {/* 1. Pilih Grade */}
            <div className="space-y-3">
              <h3 className="font-serif text-lg font-bold text-forest">
                1. Pilih Grade Matcha
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {GRADES.map((item) => {
                  const active = grade.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setGrade(item)}
                      className={`text-left p-5 rounded-2xl border-2 transition-all duration-200 ${
                        active
                          ? 'bg-forest border-forest text-white shadow-soft'
                          : 'bg-ivory border-cream-dark/70 text-charcoal hover:bg-cream hover:border-sage'
                      }`}
                    >
                      <div className="flex justify-between items-start gap-2">
                        <span className="font-serif font-bold text-sm">{item.name}</span>
                        {active && <Check className="w-4 h-4 text-sage-light shrink-0" />}
                      </div>
                      <p
                        className={`text-xs mt-1.5 leading-relaxed ${
                          active ? 'text-white/80' : 'text-charcoal-muted'
                        }`}
                      >
                        {item.desc}
                      </p>
                      <p
                        className={`text-xs font-semibold mt-3 ${
                          active ? 'text-sage-light' : 'text-matcha'
                        }`}
                      >
                        {formatRupiah(item.price)}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Pilih Susu */}
            <div className="space-y-3">
              <h3 className="font-serif text-lg font-bold text-forest">
                2. Pilih Jenis Susu
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {MILKS.map((item) => {
                  const active = milk.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setMilk(item)}
                      className={`p-3.5 rounded-2xl border-2 text-center transition-all duration-200 ${
                        active
                          ? 'bg-matcha border-matcha text-white font-semibold shadow-soft'
                          : 'bg-ivory border-cream-dark/70 text-charcoal hover:bg-cream hover:border-sage'
                      }`}
                    >
                      <p className="text-xs font-medium">{item.name}</p>
                      <p
                        className={`text-[11px] mt-0.5 ${
                          active ? 'text-white/90' : 'text-charcoal-muted'
                        }`}
                      >
                        {item.extra > 0 ? `+${formatRupiah(item.extra)}` : 'Gratis'}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Tingkat Manis & 4. Penyajian */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h3 className="font-serif text-lg font-bold text-forest">
                  3. Tingkat Manis
                </h3>
                <div className="flex flex-wrap gap-2">
                  {SWEETNESS.map((item) => {
                    const active = sweetness === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setSweetness(item)}
                        className={`px-4 py-2 rounded-full text-xs font-medium border-2 transition-all duration-200 ${
                          active
                            ? 'bg-forest border-forest text-white'
                            : 'bg-ivory border-cream-dark/70 text-charcoal hover:bg-cream hover:border-sage'
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="font-serif text-lg font-bold text-forest">
                  4. Penyajian
                </h3>
                <div className="flex flex-wrap gap-2">
                  {ICE_LEVELS.map((item) => {
                    const active = ice === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setIce(item)}
                        className={`px-4 py-2 rounded-full text-xs font-medium border-2 transition-all duration-200 ${
                          active
                            ? 'bg-forest border-forest text-white'
                            : 'bg-ivory border-cream-dark/70 text-charcoal hover:bg-cream hover:border-sage'
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* KOLOM KANAN: Ringkasan & Visual Cangkir Dinamis */}
          <div className="lg:col-span-4 rounded-3xl bg-forest text-white p-7 space-y-6 shadow-soft-lg lg:sticky lg:top-24">
            <div className="flex items-center justify-between gap-4 border-b border-white/15 pb-5">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-sage font-semibold">
                  Ringkasan Racikan
                </p>
                <h3 className="font-serif text-2xl font-bold text-white mt-1">
                  Custom {grade.name}
                </h3>
              </div>

              {/* Preview Visual Layer Minuman */}
              <div
                aria-hidden="true"
                className="w-14 h-20 rounded-b-2xl rounded-t-md border-2 border-white/40 overflow-hidden flex flex-col bg-black/20 shrink-0 shadow-inner"
              >
                <div
                  className={`flex-1 bg-gradient-to-b ${grade.swatch} transition-all duration-300`}
                />
                {milk.id !== 'none' && (
                  <div
                    className={`h-2/5 ${milk.layerColor} transition-all duration-300`}
                  />
                )}
              </div>
            </div>

            <ul className="space-y-3 text-sm text-white/90">
              <li className="flex justify-between gap-2">
                <span className="text-white/65">Base Grade</span>
                <span className="font-medium text-white">{grade.name}</span>
              </li>
              <li className="flex justify-between gap-2">
                <span className="text-white/65">Susu</span>
                <span className="font-medium text-white">{milk.name}</span>
              </li>
              <li className="flex justify-between gap-2">
                <span className="text-white/65">Manis</span>
                <span className="font-medium text-white">{sweetness}</span>
              </li>
              <li className="flex justify-between gap-2">
                <span className="text-white/65">Penyajian</span>
                <span className="font-medium text-white">{ice}</span>
              </li>
            </ul>

            <div className="border-t border-white/15 pt-4 flex items-center justify-between">
              <span className="text-sm text-white/75">Total Harga</span>
              <span
                key={priceKey}
                className="font-serif text-2xl font-bold text-sage-light animate-price-pop inline-block"
              >
                {formatRupiah(totalPrice)}
              </span>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className={`w-full rounded-full font-semibold py-3.5 text-sm transition-all duration-200 flex items-center justify-center gap-2 shadow-soft ${
                justAdded
                  ? 'bg-matcha text-white'
                  : 'bg-white text-forest hover:bg-cream active:bg-sage-light'
              }`}
            >
              {justAdded ? (
                <>
                  <Check className="w-4 h-4" /> Ditambahkan ke Keranjang
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4" /> Tambahkan ke Keranjang
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}