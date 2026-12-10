import { useState, useEffect } from 'react';
import { Star, Quote } from 'lucide-react';
import api from '../../utils/api';

const Testimonials = ({ testimonials: controlledTestimonials }) => {
  const [internalTestimonials, setInternalTestimonials] = useState([]);
  const isControlled = Array.isArray(controlledTestimonials);

  useEffect(() => {
    if (isControlled) return;
    api.get('/testimonials')
      .then((res) => setInternalTestimonials(res.data.data || []))
      .catch(() => {});
  }, [isControlled]);

  const testimonials = isControlled ? controlledTestimonials : internalTestimonials;

  if (testimonials.length === 0) return null;

  return (
    <section id="testimonials" className="py-16 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Testimoni</span>
          <h2 className="text-3xl font-extrabold text-slate-900 mt-2">Apa Kata Pengguna Kami</h2>
          <p className="text-slate-500 mt-2 max-w-xl mx-auto">
            Ulasan dan feedback langsung dari pengguna Kasir Pintar POS.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((item) => (
            <div key={item.id} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 hover:border-slate-300 transition-colors">
              <Quote size={24} className="text-slate-300 mb-3" />
              <p className="text-slate-600 text-sm leading-relaxed mb-4">"{item.message}"</p>
              <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                <img
                  src={item.avatar_url || `https://placehold.co/40x40/0F172A/FFFFFF?text=${encodeURIComponent((item.customer_name || 'U').charAt(0).toUpperCase())}`}
                  alt={item.customer_name}
                  className="w-10 h-10 rounded-full object-cover bg-slate-200"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-800 truncate">{item.customer_name}</p>
                  <p className="text-xs text-slate-500 truncate">{item.role_title}</p>
                </div>
                <div className="flex gap-0.5 flex-shrink-0">
                  {Array.from({ length: item.rating || 5 }).map((_, i) => (
                    <Star key={i} size={14} className="text-amber-500 fill-amber-500" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
