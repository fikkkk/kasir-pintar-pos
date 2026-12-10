import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, ArrowRight, ChevronLeft, ChevronRight, Monitor, BarChart3, Zap } from 'lucide-react';

const slides = [
  {
    title: 'Kasir Pintar POS',
    subtitle: 'Solusi Point of Sale Modern untuk Bisnis Anda',
    desc: 'Kelola transaksi, stok barang, dan laporan penjualan dalam satu platform yang mudah dan cepat.',
    cta: 'Mulai Transaksi Kasir',
    ctaLink: '/pos',
    icon: ShoppingCart,
  },
  {
    title: 'Laporan Real-Time',
    subtitle: 'Pantau Performa Bisnis Kapan Saja',
    desc: 'Dashboard interaktif menampilkan pendapatan harian, statistik transaksi, dan peringatan stok menipis secara otomatis.',
    cta: 'Lihat Dashboard',
    ctaLink: '/dashboard',
    icon: BarChart3,
  },
  {
    title: 'Cepat & Efisien',
    subtitle: 'Desain Khusus untuk Produktivitas',
    desc: 'Tampilan split-screen, pencarian instan, scan barcode, dan cetak struk thermal — semua dalam hitungan detik.',
    cta: 'Pelajari Fitur',
    ctaLink: '/materi',
    icon: Zap,
  },
];

const HeroBanner = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const slide = slides[current];
  const Icon = slide.icon;

  return (
    <section className="relative overflow-hidden bg-slate-900 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 py-20 md:py-24">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          {/* Text */}
          <div className="text-white animate-fade-in" key={current}>
            <span className="inline-block px-3 py-1 text-xs font-semibold bg-slate-800 border border-slate-700 text-slate-300 rounded-full mb-4">
              POS System #{current + 1}
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold mb-3 leading-tight tracking-tight">{slide.title}</h1>
            <h2 className="text-xl md:text-2xl font-medium text-slate-200 mb-4">{slide.subtitle}</h2>
            <p className="text-slate-400 text-base mb-8 max-w-lg leading-relaxed">{slide.desc}</p>

            <div className="flex flex-wrap gap-3">
              <Link to={slide.ctaLink} className="inline-flex items-center gap-2 bg-white text-slate-900 font-bold py-3 px-6 rounded-xl hover:bg-slate-100 transition-colors shadow-sm">
                {slide.cta}
                <ArrowRight size={18} />
              </Link>
              <Link to="/login" className="inline-flex items-center gap-2 border border-slate-600 text-slate-200 font-semibold py-3 px-6 rounded-xl hover:bg-slate-800 transition-colors">
                Masuk / Login
              </Link>
            </div>
          </div>

          {/* Visual */}
          <div className="hidden md:flex justify-center animate-fade-in" key={`icon-${current}`}>
            <div className="relative">
              <div className="w-64 h-64 bg-slate-800 rounded-3xl flex items-center justify-center border border-slate-700">
                <Icon size={96} className="text-slate-300" />
              </div>
              <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-white rounded-2xl flex items-center justify-center shadow-md border border-slate-200">
                <Monitor size={34} className="text-slate-800" />
              </div>
            </div>
          </div>
        </div>

        {/* Slide Indicators */}
        <div className="flex items-center justify-center gap-2 mt-10">
          <button
            onClick={() => setCurrent((prev) => (prev - 1 + slides.length) % slides.length)}
            className="p-1.5 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
          >
            <ChevronLeft size={18} />
          </button>
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-2 rounded-full transition-all duration-300 ${i === current ? 'bg-white w-8' : 'bg-slate-600 w-2.5'}`}
            />
          ))}
          <button
            onClick={() => setCurrent((prev) => (prev + 1) % slides.length)}
            className="p-1.5 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;
