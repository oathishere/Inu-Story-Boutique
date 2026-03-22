import { useState } from 'react';
import { motion } from 'motion/react';
import { useCart, Product } from '../store/cartStore';

const products: Product[] = [
  { id: '1', name: 'Air-Dried Beef Recipe', price: 185, image: 'https://images.unsplash.com/photo-1589924691995-400dc9ce53fd?q=80&w=2070&auto=format&fit=crop', description: 'Grass-fed beef, gently air-dried to preserve nutrients.' },
  { id: '2', name: 'Wild Salmon & Sweet Potato', price: 160, image: 'https://images.unsplash.com/photo-1585559700398-1385b3a8aeb6?q=80&w=1974&auto=format&fit=crop', description: 'Rich in Omega-3s for a healthy coat and skin.' },
  { id: '3', name: 'Free-Range Chicken Bone Broth', price: 45, image: 'https://images.unsplash.com/photo-1596492784531-6e6eb5ea9993?q=80&w=1974&auto=format&fit=crop', description: 'Slow-simmered for joint health and hydration.' },
  { id: '4', name: 'Freeze-Dried Lamb Treats', price: 65, image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?q=80&w=1964&auto=format&fit=crop', description: 'Single-ingredient training treats. High protein.' },
  { id: '5', name: 'Organic Pumpkin Puree', price: 35, image: 'https://images.unsplash.com/photo-1599598425947-330026296904?q=80&w=2070&auto=format&fit=crop', description: 'Digestive support packed with fiber and vitamins.' },
  { id: '6', name: 'Venison & Venison Tripe', price: 210, image: 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?q=80&w=2071&auto=format&fit=crop', description: 'Novel protein for sensitive stomachs. Highly palatable.' },
];

export default function Pantry() {
  const { addItem } = useCart();
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <div className="min-h-screen pb-24">
      {/* Header */}
      <section className="pt-32 pb-16 px-6 md:px-12 max-w-4xl mx-auto text-center">
        <motion.h1 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="font-serif text-5xl md:text-7xl mb-6 text-[var(--color-charcoal)]"
        >
          The Pantry.
        </motion.h1>
        <motion.p 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="text-black/60 max-w-2xl mx-auto text-lg italic font-serif"
        >
          "We only sell what we feed our own."
        </motion.p>
      </section>

      {/* Product Grid */}
      <section className="px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {products.map((product, idx) => (
            <motion.div 
              key={product.id}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: idx * 0.1 }}
              onHoverStart={() => setHoveredId(product.id)}
              onHoverEnd={() => setHoveredId(null)}
              className="group relative flex flex-col"
            >
              {/* Image Container */}
              <div className="relative aspect-square mb-6 rounded-2xl overflow-hidden bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-transform duration-500 ease-out group-hover:-translate-y-2 group-hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)]">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                
                {/* Quick Add Overlay */}
                <div 
                  className={`absolute inset-0 bg-black/20 backdrop-blur-[2px] flex items-center justify-center transition-opacity duration-300 ${hoveredId === product.id ? 'opacity-100' : 'opacity-0'}`}
                >
                  <button 
                    onClick={(e) => {
                      e.preventDefault();
                      addItem(product);
                    }}
                    className="bg-white text-[var(--color-charcoal)] px-8 py-3 rounded-full text-sm font-medium tracking-wide hover:bg-[var(--color-terracotta)] hover:text-white transition-colors transform translate-y-4 group-hover:translate-y-0 duration-300"
                  >
                    Quick Add
                  </button>
                </div>
              </div>

              {/* Product Info */}
              <div className="flex flex-col flex-1">
                <div className="flex justify-between items-start mb-2 gap-4">
                  <h3 className="font-serif text-xl leading-tight">{product.name}</h3>
                  <span className="font-medium text-[var(--color-terracotta)] whitespace-nowrap">RM{product.price}</span>
                </div>
                <p className="text-sm text-black/50 leading-relaxed mt-auto">{product.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
