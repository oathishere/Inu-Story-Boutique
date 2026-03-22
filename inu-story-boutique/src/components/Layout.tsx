import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { Heart, ShoppingBag, X, Plus, Minus, MessageCircle, Instagram, Menu, Home as HomeIcon, Sparkles, MapPin } from 'lucide-react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useCart } from '../store/cartStore';

function BackgroundTexture() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 2000], [0, -100]);
  const y2 = useTransform(scrollY, [0, 2000], [0, -200]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <motion.div 
        style={{ 
          y: y1,
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M20 20c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-5 3c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm10 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-5 6c-3.3 0-6 2.7-6 6s2.7 6 6 6 6-2.7 6-6-2.7-6-6-6z' fill='%235D4037'/%3E%3Ccircle cx='70' cy='70' r='8' fill='%23FFB791'/%3E%3Ccircle cx='85' cy='40' r='4' fill='%23FF8FA3'/%3E%3C/svg%3E")`,
          backgroundSize: '150px 150px'
        }}
        className="absolute -inset-[100%] opacity-[0.04]"
      />
      <motion.div 
        style={{ 
          y: y2,
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='120' height='120' viewBox='0 0 120 120' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='30' cy='90' r='12' fill='%23FFB791'/%3E%3Ccircle cx='90' cy='20' r='6' fill='%235D4037'/%3E%3Cpath d='M80 80c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-5 3c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm10 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-5 6c-3.3 0-6 2.7-6 6s2.7 6 6 6 6-2.7 6-6-2.7-6-6-6z' fill='%23FF8FA3'/%3E%3C/svg%3E")`,
          backgroundSize: '200px 200px',
          backgroundPosition: '50px 50px'
        }}
        className="absolute -inset-[100%] opacity-[0.03]"
      />
    </div>
  );
}

export default function Layout() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { items, count, total, updateQuantity, removeItem } = useCart();
  const [flyingHearts, setFlyingHearts] = useState<{ id: number, x: number, y: number }[]>([]);
  const cartIconRef = useRef<HTMLButtonElement>(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    // Only scroll to top if there's no hash in the URL
    if (!location.hash) {
      window.scrollTo(0, 0);
      document.getElementById('main-scroll-container')?.scrollTo(0, 0);
    }
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const handleFlyHeart = (e: Event) => {
      const customEvent = e as CustomEvent;
      const newHeart = {
        id: Date.now(),
        x: customEvent.detail.x,
        y: customEvent.detail.y,
      };
      setFlyingHearts(prev => [...prev, newHeart]);
      setTimeout(() => {
        setFlyingHearts(prev => prev.filter(h => h.id !== newHeart.id));
      }, 1000);
    };
    window.addEventListener('fly-heart', handleFlyHeart);
    return () => window.removeEventListener('fly-heart', handleFlyHeart);
  }, []);

  const handleWhatsApp = () => {
    const message = `Hello Inu Story! I'd like to order:\n\n${items.map(item => `${item.quantity}x ${item.name} (RM${item.price.toFixed(2)})`).join('\n')}\n\nTotal: RM${total.toFixed(2)}`;
    const url = `https://wa.me/601156734428?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  const handleBookSpa = () => {
    const message = `Hello Inu Story! I'd like to book a Spa Day! 🐾`;
    const url = `https://wa.me/601156734428?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  const handleScrollTo = (id: string) => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div id="main-scroll-container" className="min-h-screen bg-[var(--color-cream)] text-[var(--color-cocoa)] relative">
      <BackgroundTexture />
      
      {/* Flying Hearts Animation */}
      {flyingHearts.map(heart => (
        <motion.div
          key={heart.id}
          initial={{ x: heart.x, y: heart.y, scale: 1, opacity: 1 }}
          animate={{ 
            x: cartIconRef.current?.getBoundingClientRect().left || window.innerWidth - 50, 
            y: cartIconRef.current?.getBoundingClientRect().top || 20,
            scale: 0.5,
            opacity: 0
          }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed z-50 pointer-events-none text-[var(--color-berry)]"
        >
          <Heart fill="currentColor" size={32} />
        </motion.div>
      ))}

      {/* Header */}
      <header className="fixed top-0 left-0 w-full z-[9999] box-border bg-[var(--color-cream)]/90 backdrop-blur-md border-b-4 border-[var(--color-peach)]/20">
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-20 md:h-24 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 md:gap-3 cursor-pointer group">
            <div className="w-12 h-12 md:w-16 md:h-16 relative flex items-center justify-center">
              <img 
                src="/logo.png" 
                alt="Inu Story Logo" 
                className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                referrerPolicy="no-referrer"
              />
            </div>
            <span className="font-display text-2xl md:text-3xl text-[var(--color-cocoa)] tracking-wide hidden sm:block">Inu Story</span>
          </Link>

          <div className="flex items-center gap-2 md:gap-6">
            <div className="hidden lg:flex items-center gap-6 mr-4">
              <button onClick={() => handleScrollTo('services-section')} className="font-bold text-sm text-[var(--color-cocoa)] hover:text-[var(--color-peach)] transition-colors uppercase tracking-wider">Services</button>
              <button onClick={() => handleScrollTo('reviews-section')} className="font-bold text-sm text-[var(--color-cocoa)] hover:text-[var(--color-peach)] transition-colors uppercase tracking-wider">Reviews</button>
              <button onClick={() => handleScrollTo('pantry-section')} className="font-bold text-sm text-[var(--color-cocoa)] hover:text-[var(--color-peach)] transition-colors uppercase tracking-wider">Pantry</button>
              <button onClick={() => handleScrollTo('location-section')} className="font-bold text-sm text-[var(--color-cocoa)] hover:text-[var(--color-peach)] transition-colors uppercase tracking-wider">Location</button>
            </div>
            
            <button onClick={() => handleScrollTo('gallery-section')} className="hidden lg:block font-bold text-lg text-[var(--color-cocoa)] hover:text-[var(--color-peach)] transition-colors">
              Grooming Glow-Ups
            </button>
            <button 
              onClick={handleBookSpa}
              className="flex items-center gap-1 md:gap-2 bg-[var(--color-peach)] text-white px-3 py-2 md:px-6 md:py-3 squircle font-bold text-xs md:text-lg hover:bg-[#ff9f6e] transition-colors shadow-[0_4px_0_#e69570] active:translate-y-1 active:shadow-none whitespace-nowrap"
            >
              <Heart className="animate-heartbeat hidden md:block" size={20} fill="currentColor" />
              WhatsApp to Book
            </button>
            
            <button 
              ref={cartIconRef}
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 md:p-3 bg-white squircle shadow-sm hover:shadow-md transition-shadow text-[var(--color-cocoa)]"
            >
              <motion.div animate={count > 0 ? { scale: [1, 1.2, 1] } : {}} transition={{ duration: 0.3 }}>
                <ShoppingBag size={20} className="md:w-6 md:h-6" strokeWidth={2.5} />
              </motion.div>
              {count > 0 && (
                <span className="absolute -top-2 -right-2 bg-[var(--color-berry)] text-white text-xs w-5 h-5 md:w-6 md:h-6 rounded-full flex items-center justify-center font-bold border-2 border-[var(--color-cream)]">
                  {count}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button 
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden p-2 bg-white squircle shadow-sm hover:shadow-md transition-shadow text-[var(--color-cocoa)]"
            >
              <Menu size={24} strokeWidth={2.5} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-[10000] bg-[#F2E3D5] flex flex-col items-center justify-center"
          >
            <button 
              onClick={() => setIsMobileMenuOpen(false)}
              className="absolute top-6 right-6 p-3 bg-white/50 squircle text-[var(--color-cocoa)] hover:bg-white transition-colors"
            >
              <X size={32} strokeWidth={2.5} />
            </button>
            
            <div className="flex flex-col items-center gap-8 text-center">
              <div className="w-24 h-24 mb-4">
                <img 
                  src="/logo.png" 
                  alt="Inu Story Logo" 
                  className="w-full h-full object-contain" 
                  referrerPolicy="no-referrer"
                />
              </div>
              <button onClick={() => { handleScrollTo('services-section'); setIsMobileMenuOpen(false); }} className="font-display text-4xl text-[var(--color-cocoa)] hover:text-[var(--color-peach)] transition-colors">Services</button>
              <button onClick={() => { handleScrollTo('reviews-section'); setIsMobileMenuOpen(false); }} className="font-display text-4xl text-[var(--color-cocoa)] hover:text-[var(--color-peach)] transition-colors">Reviews</button>
              <button onClick={() => { handleScrollTo('pantry-section'); setIsMobileMenuOpen(false); }} className="font-display text-4xl text-[var(--color-cocoa)] hover:text-[var(--color-peach)] transition-colors">Pantry</button>
              <button onClick={() => { handleScrollTo('location-section'); setIsMobileMenuOpen(false); }} className="font-display text-4xl text-[var(--color-cocoa)] hover:text-[var(--color-peach)] transition-colors">Location</button>
              <button onClick={() => { handleScrollTo('gallery-section'); setIsMobileMenuOpen(false); }} className="font-display text-4xl text-[var(--color-cocoa)] hover:text-[var(--color-peach)] transition-colors">
                Grooming Glow-Ups
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cart Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 z-[10000] bg-[var(--color-cocoa)]/20 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ y: '-100%' }}
              animate={{ y: 0 }}
              exit={{ y: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 left-0 md:left-auto md:w-[450px] bottom-0 bg-[var(--color-cream)] z-[10001] shadow-2xl flex flex-col rounded-b-3xl md:rounded-l-3xl md:rounded-br-none border-l-4 border-b-4 border-[var(--color-peach)]/30"
            >
              <div className="p-6 border-b-4 border-[var(--color-peach)]/10 flex items-center justify-between bg-white rounded-t-3xl md:rounded-tl-3xl">
                <h2 className="font-display text-3xl flex items-center gap-2">
                  <span className="text-[var(--color-peach)]">🛍️</span> My Goodies
                </h2>
                <button onClick={() => setIsCartOpen(false)} className="p-2 bg-[var(--color-cream)] squircle text-[var(--color-cocoa)] hover:bg-[var(--color-peach)] hover:text-white transition-colors">
                  <X size={24} strokeWidth={2.5} />
                </button>
              </div>
              
              <div className="flex-1 overflow-y-auto p-6 bg-[var(--color-cream)]">
                {items.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-[var(--color-cocoa)]/40 gap-4">
                    <div className="text-6xl animate-float">🦴</div>
                    <p className="font-bold text-xl">Your cart is empty!</p>
                  </div>
                ) : (
                  <div className="flex flex-col gap-4">
                    {items.map(item => (
                      <div key={item.id} className="flex gap-4 bg-white p-4 squircle shadow-sm">
                        <div className="w-20 h-20 blob-shape overflow-hidden flex-shrink-0 border-4 border-[var(--color-cream)]">
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        </div>
                        <div className="flex-1 flex flex-col justify-between">
                          <div>
                            <h3 className="font-bold text-lg leading-tight">{item.name}</h3>
                            <p className="text-[var(--color-berry)] font-bold">RM{item.price.toFixed(2)}</p>
                          </div>
                          <div className="flex items-center justify-between mt-2">
                            <div className="flex items-center gap-3 bg-[var(--color-cream)] squircle px-3 py-1">
                              <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="text-[var(--color-cocoa)]/60 hover:text-[var(--color-berry)]">
                                <Minus size={16} strokeWidth={3} />
                              </button>
                              <span className="font-bold w-4 text-center">{item.quantity}</span>
                              <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="text-[var(--color-cocoa)]/60 hover:text-[var(--color-peach)]">
                                <Plus size={16} strokeWidth={3} />
                              </button>
                            </div>
                            <button onClick={() => removeItem(item.id)} className="text-sm text-[var(--color-cocoa)]/40 hover:text-[var(--color-berry)] font-bold">
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {items.length > 0 && (
                <div className="p-6 bg-white border-t-4 border-[var(--color-peach)]/10 rounded-b-3xl md:rounded-bl-3xl">
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-bold text-xl">Total</span>
                    <span className="font-display text-3xl text-[var(--color-berry)]">RM{total.toFixed(2)}</span>
                  </div>
                  <button 
                    onClick={handleWhatsApp}
                    className="w-full bg-[var(--color-peach)] text-white py-4 squircle font-bold text-xl hover:bg-[#ff9f6e] transition-colors shadow-[0_4px_0_#e69570] active:translate-y-1 active:shadow-none flex items-center justify-center gap-2"
                  >
                    Ready for my goodies! 🛍️
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <main className="pt-20 md:pt-24 relative z-10">
        <Outlet />
      </main>

      {/* WhatsApp Floating Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={handleBookSpa}
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-lg flex items-center justify-center cursor-pointer hover:bg-[#20bd5a] transition-colors"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={32} />
      </motion.button>

      {/* Footer */}
      <footer className="bg-[var(--color-peach)] pt-16 pb-8 px-6 text-white text-center relative overflow-hidden z-10 mt-10">
        <div className="absolute top-0 left-0 w-full overflow-hidden leading-none rotate-180">
          <svg className="relative block w-[calc(100%+1.3px)] h-[50px] md:h-[80px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M0,120 L1200,120 L1200,20 C800,20 600,100 300,100 C150,100 50,110 0,120 Z" fill="var(--color-cream)"></path>
          </svg>
        </div>

        <div className="max-w-4xl mx-auto relative z-10 flex flex-col items-center">
          <div className="w-24 h-24 md:w-32 md:h-32 mb-4">
            <img 
              src="/logo.png" 
              alt="Inu Story Logo" 
              className="w-full h-full object-contain" 
              referrerPolicy="no-referrer"
            />
          </div>
          <h2 className="font-display text-4xl mb-6">Inu Story.</h2>
          <div className="flex flex-col items-center justify-center gap-4 md:gap-8 text-lg font-medium mb-8">
            <p className="flex items-center gap-2">🕒 Open Everyday: 11:00 AM - 6:00 PM</p>
            <p className="flex items-center gap-2 max-w-md">📍 4, Jalan PSK 8, pusat perdagangan, 43300 Seri Kembangan, Selangor</p>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="https://waze.com/ul/hw2834hyk2" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-block bg-white text-[var(--color-peach)] px-8 py-3 squircle font-bold hover:bg-[var(--color-cream)] transition-colors shadow-[0_4px_0_rgba(0,0,0,0.1)] active:translate-y-1 active:shadow-none"
            >
              Open in Waze 🚗
            </a>
            <a 
              href="https://www.instagram.com/inustoryy/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gradient-to-tr from-[#f09433] via-[#e6683c] to-[#bc1888] text-white px-8 py-3 squircle font-bold hover:opacity-90 transition-opacity shadow-[0_4px_0_rgba(0,0,0,0.1)] active:translate-y-1 active:shadow-none"
            >
              <Instagram size={20} />
              Follow Us
            </a>
          </div>
          <p className="mt-12 text-white/80 font-medium">© {new Date().getFullYear()} Inu Story. Crafted with lots of treats.</p>
        </div>
      </footer>
    </div>
  );
}
