import { Leaf } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-forest text-white border-t border-forest-hover/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2 font-serif text-xl font-bold tracking-wider">
          <Leaf className="w-5 h-5 text-sage" />
          <span>
            MATCHA<span className="text-sage">REA.</span>
          </span>
        </div>

        <nav className="flex flex-wrap justify-center gap-6 text-xs uppercase tracking-wider text-sage/90">
          <a href="#home" className="hover:text-white transition-colors duration-200">
            Home
          </a>
          <a href="#menu" className="hover:text-white transition-colors duration-200">
            Menu
          </a>
          <a href="#builder" className="hover:text-white transition-colors duration-200">
            Custom Lab
          </a>
          <a href="#philosophy" className="hover:text-white transition-colors duration-200">
            Philosophy
          </a>
          <a href="#visit" className="hover:text-white transition-colors duration-200">
            Visit Us
          </a>
        </nav>

        <p className="text-xs text-sage/75 text-center md:text-right">
          © 2026 MATCHAREA. All rights reserved.
        </p>
      </div>
    </footer>
  );
}