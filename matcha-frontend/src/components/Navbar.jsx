import { useState } from 'react';
import { Leaf, ShoppingBag, Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#menu', label: 'Menu' },
  { href: '#builder', label: 'Custom Lab' },
  { href: '#philosophy', label: 'Philosophy' },
  { href: '#visit', label: 'Visit Us' },
];

export default function Navbar({ totalItems, onOpenCart, onOpenTracker }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-ivory/95 backdrop-blur-md border-b border-cream-dark/70 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <a
          href="#home"
          className="flex items-center gap-2 text-xl sm:text-2xl font-serif font-bold tracking-wider text-forest shrink-0"
        >
          <Leaf className="w-6 h-6 text-matcha" />
          <span>
            MATCHA<span className="text-matcha">REA.</span>
          </span>
        </a>

        {/* Navigasi Desktop */}
        <nav
          aria-label="Navigasi Utama"
          className="hidden md:flex items-center gap-1 text-sm font-medium text-charcoal"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-4 py-2 rounded-full hover:bg-cream hover:text-matcha transition-all duration-200"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onOpenTracker}
            className="px-4 py-2 rounded-full hover:bg-cream hover:text-matcha transition-all duration-200"
          >
            Track Order
          </button>
        </nav>

        {/* Aksi Kanan: Cart & Mobile Toggle */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenCart}
            className="shrink-0 whitespace-nowrap flex items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-sm font-medium text-white hover:bg-forest-hover active:bg-matcha transition-colors duration-200 shadow-soft"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Cart ({totalItems})</span>
          </button>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-2.5 rounded-full border border-cream-dark text-forest hover:bg-cream transition-colors duration-200"
            aria-label={isMobileMenuOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Navigasi Dropdown Mobile */}
      {isMobileMenuOpen && (
        <nav
          aria-label="Navigasi Mobile"
          className="md:hidden border-t border-cream-dark bg-ivory px-4 sm:px-6 py-4 flex flex-col gap-1 text-sm font-medium text-charcoal shadow-soft"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="px-4 py-2.5 rounded-xl hover:bg-cream hover:text-matcha transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setIsMobileMenuOpen(false);
              onOpenTracker();
            }}
            className="text-left px-4 py-2.5 mt-2 rounded-xl text-matcha font-semibold border-t border-cream-dark/60 pt-3 hover:bg-cream transition-colors duration-200"
          >
            Track Order
          </button>
        </nav>
      )}
    </header>
  );
}