import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, MapPin, Star, Plus, ChevronLeft, ChevronRight, MessageCircle, Instagram } from 'lucide-react';
import { useCart, Product, triggerHeartAnimation } from '../store/cartStore';

const products: Product[] = [
  { id: '1', name: 'Red Coat Salmon & Krill Junior Small Breed 5kg', price: 210, image: "/image 6.jpg", description: "Nature's Protection Superior Care for junior small breeds." },
  { id: '2', name: 'Red Coat Salmon & Krill Junior Small Breed 1.5kg', price: 85, image: "/image 5.webp", description: "Nature's Protection Superior Care for junior small breeds." },
  { id: '3', name: 'White Dog Grain Free Salmon Junior 1.5kg', price: 85, image: '/white-dog-salmon-junior-1.5kg.jpg', description: "Nature's Protection Superior Care for white dogs." },
  { id: '4', name: 'Adult Small Breeds Insects', price: 95, image: '/adult-small-breeds-insects.webp', description: 'Hypoallergenic food for small breed dogs, with insects.' },
  { id: '5', name: 'Red Coat Salmon with Krill Adult 5kg', price: 210, image: '/red-coat-salmon-krill-adult-5kg.webp', description: 'SUPERIOR CARE Grain Free Red Coat Salmon with Krill Adult.' },
  { id: '6', name: 'Red Coat Salmon with Krill Adult 1.5kg', price: 85, image: '/red-coat-salmon-krill-adult-1.5kg.jpg', description: 'SUPERIOR CARE Grain Free Red Coat Salmon with Krill Adult.' },
];

const reviews = [
  { id: 1, name: "Koko's Owner", text: "Cleanest Koko has ever been! The staff is so gentle.", img: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?q=80&w=150&auto=format&fit=crop" },
  { id: 2, name: "Max's Dad", text: "Max loves daycare here. He comes home exhausted and happy!", img: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?q=80&w=150&auto=format&fit=crop" },
  { id: 3, name: "Luna's Mom", text: "The boarding updates with photos made my vacation so stress-free.", img: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?q=80&w=150&auto=format&fit=crop" },
  { id: 4, name: "Bella's Family", text: "Best grooming in Seri Kembangan. Highly recommend!", img: "https://images.unsplash.com/photo-1585559700398-1385b3a8aeb6?q=80&w=150&auto=format&fit=crop" },
  { id: 5, name: "Charlie's Human", text: "The pantry selection is amazing. Charlie loves the beef treats.", img: "https://images.unsplash.com/photo-1596492784531-6e6eb5ea9993?q=80&w=150&auto=format&fit=crop" }
];

function ReviewCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [selectedReview, setSelectedReview] = useState<typeof reviews[0] | null>(null);
  
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % reviews.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const handleDragEnd = (e: any, { offset, velocity }: any) => {
    const swipe = offset.x;
    if (swipe < -50) {
      setCurrentIndex((prev) => (prev + 1) % reviews.length);
    } else if (swipe > 50) {
      setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
    }
  };

  return (
    <div 
      className="py-16 overflow-hidden relative w-full" id="reviews-section"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={() => setIsPaused(true)}
      onTouchEnd={() => setIsPaused(false)}
    >
      <motion.div 
        className="hidden md:flex items-center justify-center gap-6 cursor-grab active:cursor-grabbing"
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.1}
        onDragEnd={handleDragEnd}
        animate={{ x: `calc(-${currentIndex * 320}px + 50vw - 160px)` }}
        transition={{ type: "spring", stiffness: 400, damping: 40 }}
      >
        {reviews.map((review, idx) => {
          const isCenter = idx === currentIndex;
          return (
            <motion.div 
              key={review.id}
              onClick={() => setSelectedReview(review)}
              animate={{ 
                scale: isCenter ? 1.1 : 0.9,
                opacity: isCenter ? 1 : 0.5,
                boxShadow: isCenter ? '0 10px 30px rgba(255, 143, 163, 0.3)' : '0 4px 10px rgba(0,0,0,0.05)'
              }}
              transition={{ duration: 0.5 }}
              className="w-[300px] flex-shrink-0 bg-[#F5EBE6] p-6 blob-shape border-4 border-white flex flex-col items-center text-center cursor-pointer"
            >
              <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-white shadow-sm mb-4 pointer-events-none bg-gray-100">
                <img src={review.img} alt={review.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" loading="lazy" />
              </div>
              <div className="flex gap-1 mb-3 text-[#FFD700]">
                {[...Array(5)].map((_, i) => <span key={i}>🐾</span>)}
              </div>
              <p className="font-bold text-[var(--color-cocoa)] mb-2 pointer-events-none">{review.name}</p>
              <p className="text-sm font-medium text-[var(--color-cocoa)]/70 italic pointer-events-none line-clamp-3">"{review.text}"</p>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Slider Controls */}
      <div className="hidden md:flex items-center justify-center gap-6 mt-12 relative z-10">
        <button 
          onClick={() => setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length)}
          className="w-12 h-12 rounded-full bg-white shadow-md flex items-center justify-center text-[var(--color-cocoa)] hover:bg-[var(--color-peach)] hover:text-white transition-all active:scale-95"
          aria-label="Previous review"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        
        <div className="flex gap-3 items-center">
          {reviews.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Go to review ${idx + 1}`}
              className={`h-3 rounded-full transition-all duration-300 ${
                idx === currentIndex 
                  ? 'bg-[var(--color-berry)] w-8' 
                  : 'bg-[var(--color-cocoa)]/20 w-3 hover:bg-[var(--color-cocoa)]/40'
              }`}
            />
          ))}
        </div>

        <button 
          onClick={() => setCurrentIndex((prev) => (prev + 1) % reviews.length)}
          className="w-12 h-12 rounded-full bg-white shadow-md flex items-center justify-center text-[var(--color-cocoa)] hover:bg-[var(--color-peach)] hover:text-white transition-all active:scale-95"
          aria-label="Next review"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* Mobile Native Carousel */}
      <div className="md:hidden flex overflow-x-auto snap-x snap-mandatory gap-4 px-6 pb-8 -mx-6 hide-scrollbar" style={{ scrollbarWidth: 'none' }}>
        {reviews.map((review) => (
          <div 
            key={review.id}
            onClick={() => setSelectedReview(review)}
            className="w-[80vw] shrink-0 snap-center bg-[#F5EBE6] p-6 rounded-3xl border-4 border-white flex flex-col items-center text-center shadow-md cursor-pointer"
          >
            <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-white shadow-sm mb-4 pointer-events-none bg-gray-100">
              <img src={review.img} alt={review.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" loading="lazy" />
            </div>
            <div className="flex gap-1 mb-3 text-[#FFD700]">
              {[...Array(5)].map((_, i) => <span key={i}>🐾</span>)}
            </div>
            <p className="font-bold text-[var(--color-cocoa)] mb-2 pointer-events-none">{review.name}</p>
            <p className="text-sm font-medium text-[var(--color-cocoa)]/70 italic pointer-events-none line-clamp-4">"{review.text}"</p>
          </div>
        ))}
      </div>

      {/* Enlarged Review Modal */}
      <AnimatePresence>
        {selectedReview && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedReview(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--color-cocoa)]/40 backdrop-blur-sm p-6"
          >
            <motion.div 
              initial={{ scale: 0.8, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 50 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white p-8 md:p-12 squircle max-w-lg w-full shadow-2xl relative flex flex-col items-center text-center border-4 border-[var(--color-peach)]/30"
            >
              <button 
                onClick={() => setSelectedReview(null)}
                className="absolute top-4 right-4 w-10 h-10 bg-[var(--color-cream)] text-[var(--color-cocoa)] rounded-full flex items-center justify-center hover:bg-[var(--color-peach)] hover:text-white transition-colors"
              >
                ✕
              </button>
              <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-[var(--color-cream)] shadow-md mb-6 bg-gray-100">
                <img src={selectedReview.img} alt={selectedReview.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" loading="lazy" />
              </div>
              <div className="flex gap-1 mb-4 text-[#FFD700] text-xl">
                {[...Array(5)].map((_, i) => <span key={i}>🐾</span>)}
              </div>
              <p className="font-bold text-2xl text-[var(--color-cocoa)] mb-4">{selectedReview.name}</p>
              <p className="text-lg font-medium text-[var(--color-cocoa)]/80 italic leading-relaxed">"{selectedReview.text}"</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Home() {
  const { addItem } = useCart();
  const [activeDog, setActiveDog] = useState<'tiny' | 'medium' | 'huge' | null>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    const x = (clientX / innerWidth - 0.5) * 40;
    const y = (clientY / innerHeight - 0.5) * 40;
    setMousePosition({ x, y });
  };

  const handleAddToCart = (e: React.MouseEvent, product: Product) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    triggerHeartAnimation(rect.left + rect.width / 2, rect.top + rect.height / 2);
    addItem(product);
  };

  const handleBookSpa = () => {
    const message = `Hello Inu Story! I'd like to book a Spa Day! 🐾`;
    const url = `https://wa.me/601156734428?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <>
      {/* Hero Section */}
      <section id="hero-section"
        className="relative min-h-[90vh] flex items-center justify-center px-6 py-12 overflow-hidden bg-[var(--color-cream)]"
        onMouseMove={handleMouseMove}
      >
        {/* Mesh Gradients */}
        <div className="absolute top-1/2 right-1/4 w-[600px] h-[600px] bg-[#FFD9A1] rounded-full mix-blend-multiply filter blur-[100px] opacity-15 -translate-y-1/2 pointer-events-none" />
        <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-[#F2E3D5] rounded-full mix-blend-multiply filter blur-[100px] opacity-10 -translate-y-1/2 pointer-events-none" />

        {/* Bubble Texture Layer */}
        <div className="absolute inset-0 opacity-[0.04] pointer-events-none animate-slow-drift" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%235D4037' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`, backgroundSize: '80px 80px' }} />

        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          {/* Left Side */}
          <motion.div 
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ type: 'spring', bounce: 0.5 }}
            className="text-center lg:text-left flex flex-col justify-center"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-display text-[var(--color-cocoa)] mb-6 leading-tight">
              Welcome to <br/>
              <span className="text-6xl md:text-7xl lg:text-8xl inline-block drop-shadow-[2px_2px_0_var(--color-cocoa)] md:drop-shadow-[4px_4px_0_var(--color-cocoa)] text-[var(--color-peach)]">Inu Story!</span>
              <span className="text-5xl md:text-7xl lg:text-8xl inline-block ml-2 align-middle">🐾</span>
            </h1>
            <p className="text-xl md:text-2xl font-medium text-[var(--color-cocoa)]/80 mb-4 leading-relaxed max-w-lg mx-auto lg:mx-0">
              Seri Kembangan's Bubbly Home for Baths, Boarding, & Barks.
            </p>
            <div className="flex items-center justify-center lg:justify-start gap-2 text-[var(--color-berry)] font-bold mb-10">
              <span className="bg-[var(--color-berry)]/10 px-3 py-1 rounded-full text-sm">✨ Open Everyday: 11am - 6pm</span>
            </div>
            
            {/* Our Services Sub-menu */}
            <div className="mb-10">
              <p className="text-sm font-bold text-[var(--color-cocoa)]/60 uppercase tracking-wider mb-4">Our Services</p>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
                {['Grooming', 'Washing', 'Boarding'].map((service) => (
                  <motion.button
                    key={service}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => document.getElementById('services-section')?.scrollIntoView({ behavior: 'smooth' })}
                    className="bg-[#FFF0E6] text-[var(--color-cocoa)] px-5 py-2 rounded-full font-bold border border-solid border-[var(--color-cocoa)] hover:border-dashed transition-all text-sm cursor-pointer"
                  >
                    {service}
                  </motion.button>
                ))}
              </div>
            </div>

            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleBookSpa}
              className="bg-[var(--color-berry)] text-white px-12 py-6 rounded-[2rem] font-display text-3xl hover:bg-[#ff7a92] transition-colors shadow-[0_8px_0_#e66b82,0_15px_30px_rgba(255,143,163,0.4)] hover:shadow-[0_6px_0_#e66b82,0_10px_20px_rgba(255,143,163,0.4)] active:translate-y-2 active:shadow-none inline-flex items-center justify-center gap-3 self-center lg:self-start cursor-pointer"
            >
              Book a Spa Day! ✨
            </motion.button>
          </motion.div>

          {/* Right Side */}
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', bounce: 0.5, delay: 0.2 }}
            className="relative flex justify-center items-center mt-10 lg:mt-0"
          >
            {/* Wobbly Blob Image Container */}
            <div className="relative w-[300px] h-[300px] md:w-[500px] md:h-[500px] z-10">
              {/* Soft Peach Glow */}
              <div className="absolute inset-0 bg-[#FFD9A1] opacity-30 blur-[80px] rounded-full scale-125 pointer-events-none" />
              
              {/* Single Organic Blob */}
              <div 
                className="w-full h-full overflow-hidden border-8 border-white shadow-[0_20px_50px_rgba(255,183,145,0.3)] bg-white animate-morph relative z-10"
                style={{ 
                  borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%'
                }}
              >
                <motion.img 
                  src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?q=80&w=2069&auto=format&fit=crop" 
                  alt="Happy fluffy dog" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                  loading="eager"
                  animate={{ scale: [1, 1.03, 1] }}
                  transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                />
              </div>
            </div>

            {/* Floating 3D Elements with Parallax */}
            <motion.div 
              className="absolute -top-10 -right-4 md:-right-10 text-6xl md:text-7xl z-20 drop-shadow-xl pointer-events-none animate-float-diag-1"
              animate={{ x: mousePosition.x * 1.5, y: mousePosition.y * 1.5, rotate: mousePosition.x * 0.5 }}
              transition={{ type: 'spring', stiffness: 50, damping: 20 }}
            >
              🦴
            </motion.div>
            <motion.div 
              className="absolute bottom-10 left-4 md:-left-12 text-6xl md:text-7xl z-20 drop-shadow-md md:drop-shadow-xl pointer-events-none animate-float-diag-2"
              animate={{ x: mousePosition.x * -1.2, y: mousePosition.y * -1.2 }}
              transition={{ type: 'spring', stiffness: 50, damping: 20 }}
            >
              🐾
            </motion.div>
            <motion.div 
              className="absolute top-1/2 -right-8 md:-right-16 text-5xl md:text-6xl z-20 drop-shadow-xl pointer-events-none animate-float-diag-1"
              animate={{ x: mousePosition.x * 0.8, y: mousePosition.y * 0.8, rotate: mousePosition.x * -0.5 }}
              transition={{ type: 'spring', stiffness: 50, damping: 20 }}
            >
              🎾
            </motion.div>
            <motion.div 
              className="absolute -top-16 -right-16 md:-top-24 md:-right-32 text-5xl md:text-6xl z-20 drop-shadow-xl pointer-events-none animate-float-diag-2"
              animate={{ x: mousePosition.x * 1.2, y: mousePosition.y * -0.8 }}
              transition={{ type: 'spring', stiffness: 50, damping: 20 }}
            >
              🐶
            </motion.div>
            <motion.div 
              className="absolute -bottom-8 right-10 md:right-20 text-4xl md:text-5xl z-20 drop-shadow-xl pointer-events-none animate-float-up-down"
              animate={{ x: mousePosition.x * -0.5, y: mousePosition.y * 1.5 }}
              transition={{ type: 'spring', stiffness: 50, damping: 20 }}
            >
              ✨
            </motion.div>
            <motion.div 
              className="absolute top-1/4 -left-10 md:-left-20 text-4xl md:text-5xl z-20 drop-shadow-xl pointer-events-none animate-float-up-down"
              animate={{ x: mousePosition.x * 0.5, y: mousePosition.y * 1.2 }}
              transition={{ type: 'spring', stiffness: 50, damping: 20 }}
            >
              🫧
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Hint */}
        <motion.div 
          className="absolute bottom-12 left-1/2 -translate-x-1/2 cursor-pointer z-30"
          onClick={() => document.getElementById('services-section')?.scrollIntoView({ behavior: 'smooth' })}
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <div className="bg-white/80 backdrop-blur-sm p-3 rounded-full shadow-md text-[var(--color-berry)] hover:bg-white transition-colors">
            🐾
          </div>
        </motion.div>

        {/* Wavy SVG Divider */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-20">
          <svg className="relative block w-[calc(100%+1.3px)] h-[50px] md:h-[80px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M0,120 L1200,120 L1200,20 C800,20 600,100 300,100 C150,100 50,110 0,120 Z" fill="#F5EBE6"></path>
          </svg>
        </div>
      </section>

      {/* Services "Paw-ty" */}
      <section id="services-section" className="py-24 px-6 relative overflow-hidden bg-[#F5EBE6]">
        {/* Polka-Dot Bubble Pattern */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <motion.div 
            className="absolute top-0 left-0 w-full h-[200%]"
            animate={{ y: ["0%", "-50%"] }}
            transition={{ duration: 20, ease: "linear", repeat: Infinity }}
          >
            {/* Bubbles set 1 */}
            <div className="absolute top-[5%] left-[15%] w-16 h-16 bg-white/40 rounded-full blur-[1px]" />
            <div className="absolute top-[20%] left-[5%] w-8 h-8 bg-white/50 rounded-full blur-[1px]" />
            <div className="absolute top-[35%] left-[20%] w-24 h-24 bg-white/30 rounded-full blur-[2px]" />
            <div className="absolute top-[10%] right-[10%] w-20 h-20 bg-white/40 rounded-full blur-[1px]" />
            <div className="absolute top-[30%] right-[15%] w-12 h-12 bg-white/50 rounded-full blur-[1px]" />
            <div className="absolute top-[40%] right-[5%] w-32 h-32 bg-white/30 rounded-full blur-[2px]" />
            <div className="absolute top-[45%] left-[40%] w-10 h-10 bg-white/40 rounded-full blur-[1px]" />

            {/* Bubbles set 2 (Duplicate for seamless loop) */}
            <div className="absolute top-[55%] left-[15%] w-16 h-16 bg-white/40 rounded-full blur-[1px]" />
            <div className="absolute top-[70%] left-[5%] w-8 h-8 bg-white/50 rounded-full blur-[1px]" />
            <div className="absolute top-[85%] left-[20%] w-24 h-24 bg-white/30 rounded-full blur-[2px]" />
            <div className="absolute top-[60%] right-[10%] w-20 h-20 bg-white/40 rounded-full blur-[1px]" />
            <div className="absolute top-[80%] right-[15%] w-12 h-12 bg-white/50 rounded-full blur-[1px]" />
            <div className="absolute top-[90%] right-[5%] w-32 h-32 bg-white/30 rounded-full blur-[2px]" />
            <div className="absolute top-[95%] left-[40%] w-10 h-10 bg-white/40 rounded-full blur-[1px]" />
          </motion.div>
        </div>

        <div className="max-w-6xl mx-auto pt-12 relative z-10">
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-sm font-bold text-[var(--color-berry)] uppercase tracking-widest mb-2">Our Services</p>
            <h2 className="text-5xl md:text-6xl text-[var(--color-cocoa)] mb-4">The Services Paw-ty! 🎈</h2>
            <p className="text-xl text-[var(--color-cocoa)]/70 font-medium">Where every dog gets the VIP (Very Important Pup) treatment.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Grooming Interactive */}
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              className="bg-[var(--color-cream)] p-8 md:p-12 squircle border-4 border-[var(--color-peach)]/30 relative overflow-hidden"
            >
              <div className="absolute -right-10 -top-10 w-40 h-40 bg-[var(--color-peach)]/20 rounded-full blur-2xl" />
              <h3 className="text-4xl font-display text-[var(--color-peach)] mb-2">Grooming Magic</h3>
              <p className="text-lg font-medium text-[var(--color-cocoa)]/70 mb-8">Tap a pup to see the price!</p>

              <div className="flex items-end justify-center gap-4 md:gap-8 h-48 relative">
                {/* Tiny Dog */}
                <div className="relative flex flex-col items-center">
                  <AnimatePresence>
                    {activeDog === 'tiny' && (
                      <motion.div 
                        initial={{ scale: 0, y: 10 }} animate={{ scale: 1, y: -10 }} exit={{ scale: 0 }}
                        className="absolute -top-16 bg-white px-4 py-2 squircle shadow-md text-center z-10 border-2 border-[var(--color-peach)]"
                      >
                        <p className="font-display text-[var(--color-berry)] text-xl">Yip!</p>
                        <p className="font-bold text-sm">Teacup Groom<br/>RM65</p>
                        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white border-b-2 border-r-2 border-[var(--color-peach)] rotate-45" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                  <motion.button 
                    whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                    onClick={() => setActiveDog('tiny')}
                    className="text-5xl cursor-pointer"
                  >
                    🐕
                  </motion.button>
                  <span className="mt-2 font-bold text-sm text-[var(--color-cocoa)]/60">Tiny</span>
                </div>

                {/* Medium Dog */}
                <div className="relative flex flex-col items-center">
                  <AnimatePresence>
                    {activeDog === 'medium' && (
                      <motion.div 
                        initial={{ scale: 0, y: 10 }} animate={{ scale: 1, y: -10 }} exit={{ scale: 0 }}
                        className="absolute -top-16 bg-white px-4 py-2 squircle shadow-md text-center z-10 border-2 border-[var(--color-peach)]"
                      >
                        <p className="font-display text-[var(--color-peach)] text-xl">Bark!</p>
                        <p className="font-bold text-sm">Classic Groom<br/>RM95</p>
                        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white border-b-2 border-r-2 border-[var(--color-peach)] rotate-45" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                  <motion.button 
                    whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                    onClick={() => setActiveDog('medium')}
                    className="text-7xl cursor-pointer"
                  >
                    🦮
                  </motion.button>
                  <span className="mt-2 font-bold text-sm text-[var(--color-cocoa)]/60">Medium</span>
                </div>

                {/* Huge Dog */}
                <div className="relative flex flex-col items-center">
                  <AnimatePresence>
                    {activeDog === 'huge' && (
                      <motion.div 
                        initial={{ scale: 0, y: 10 }} animate={{ scale: 1, y: -10 }} exit={{ scale: 0 }}
                        className="absolute -top-16 bg-white px-4 py-2 squircle shadow-md text-center z-10 border-2 border-[var(--color-peach)]"
                      >
                        <p className="font-display text-[var(--color-cocoa)] text-xl">WOOF!</p>
                        <p className="font-bold text-sm">Big Floof<br/>RM140</p>
                        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white border-b-2 border-r-2 border-[var(--color-peach)] rotate-45" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                  <motion.button 
                    whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                    onClick={() => setActiveDog('huge')}
                    className="text-8xl cursor-pointer"
                  >
                    🐩
                  </motion.button>
                  <span className="mt-2 font-bold text-sm text-[var(--color-cocoa)]/60">Huge</span>
                </div>
              </div>
            </motion.div>

            {/* Daycare Capacity */}
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-[#FFF0F3] p-8 md:p-12 squircle border-4 border-[var(--color-berry)]/30 flex flex-col justify-center text-center"
            >
              <h3 className="text-4xl font-display text-[var(--color-berry)] mb-4">Cozy Boarding</h3>
              <p className="text-lg font-medium text-[var(--color-cocoa)]/70 mb-10">A home away from home. Lots of cuddles included.</p>

              <div className="relative w-full max-w-xs mx-auto h-16 bg-white rounded-full border-4 border-[var(--color-berry)]/20 p-1 flex items-center shadow-inner">
                {/* Bone ends */}
                <div className="absolute -left-4 w-8 h-8 bg-white rounded-full border-4 border-[var(--color-berry)]/20 -top-2" />
                <div className="absolute -left-4 w-8 h-8 bg-white rounded-full border-4 border-[var(--color-berry)]/20 -bottom-2" />
                <div className="absolute -right-4 w-8 h-8 bg-white rounded-full border-4 border-[var(--color-berry)]/20 -top-2" />
                <div className="absolute -right-4 w-8 h-8 bg-white rounded-full border-4 border-[var(--color-berry)]/20 -bottom-2" />
                
                {/* Fill */}
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: '82%' }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, type: 'spring' }}
                  className="h-full bg-[var(--color-berry)] rounded-full relative z-10 flex items-center justify-end pr-4 shadow-[0_0_15px_rgba(255,143,163,0.6)]"
                >
                  <span className="text-white font-bold text-sm">82%</span>
                </motion.div>
              </div>
              
              <motion.div 
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="mt-8 inline-block bg-white px-6 py-3 squircle text-[var(--color-berry)] font-bold shadow-sm border-2 border-[var(--color-berry)]/20"
              >
                Paws-itively Popular! Only a few spots left! Hurry! 🏃‍♂️💨
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Grooming Glow Ups */}
      <section id="gallery-section" className="py-24 px-6 bg-white relative overflow-hidden">
        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-sm font-bold text-[var(--color-berry)] uppercase tracking-widest mb-2">Gallery</p>
            <h2 className="text-5xl md:text-6xl text-[var(--color-cocoa)] mb-4">Grooming Glow Ups ✨</h2>
            <p className="text-xl text-[var(--color-cocoa)]/70 font-medium">Fresh cuts, fluffy butts, and happy pups!</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {[...Array(12)].map((_, idx) => (
              <motion.div
                key={idx}
                initial={{ scale: 0.9, opacity: 0, y: 20 }}
                whileInView={{ scale: 1, opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (idx % 4) * 0.1 }}
                className="aspect-square rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border-4 border-[var(--color-cream)] hover:border-[var(--color-peach)] group relative"
              >
                <img 
                  src={`/Grooming ${idx + 1}.png`} 
                  alt={`Grooming Glow Up ${idx + 1}`} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-[var(--color-cocoa)]/0 group-hover:bg-[var(--color-cocoa)]/10 transition-colors duration-300" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Paw-rent Reviews Carousel */}
      <ReviewCarousel />

      {/* The Snack Pantry */}
      <section id="pantry-section" className="py-24 px-6 bg-[var(--color-cream)] relative overflow-hidden">
        {/* Background Texture */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M10 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-5 3c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm10 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-5 6c-3.3 0-6 2.7-6 6s2.7 6 6 6 6-2.7 6-6-2.7-6-6-6z' fill='%235D4037'/%3E%3C/svg%3E")`, backgroundSize: '60px 60px' }} />
        
        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-6xl text-[var(--color-cocoa)] mb-4">The Snack Pantry 🦴</h2>
            <p className="text-xl text-[var(--color-cocoa)]/70 font-medium">Yummy, healthy goodies we feed our own pups!</p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-8">
            {products.map((product, idx) => (
              <motion.div 
                key={product.id}
                initial={{ scale: 0.9, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-3 md:p-6 rounded-2xl md:squircle shadow-sm hover:shadow-xl transition-shadow border-2 md:border-4 border-transparent hover:border-[var(--color-peach)]/30 group flex flex-col"
              >
                <div className="aspect-square rounded-xl md:blob-shape overflow-hidden mb-3 md:mb-6 bg-gray-100 relative p-2 md:p-0">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-contain md:object-cover max-md:animate-none animate-float"
                    style={{ animationDuration: `${4 + (idx % 3)}s` }}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors" />
                </div>
                
                <div className="flex-1 flex flex-col">
                  <h3 className="font-display text-sm md:text-2xl mb-1 md:mb-2 text-[var(--color-cocoa)] line-clamp-2 md:line-clamp-none leading-tight">{product.name}</h3>
                  <p className="text-[var(--color-cocoa)]/60 font-medium text-xs md:text-base mb-2 md:mb-4 flex-1 line-clamp-2 md:line-clamp-none">{product.description}</p>
                  
                  <div className="flex items-center justify-between mt-auto pt-2 md:pt-4 border-t-2 border-[var(--color-cream)]">
                    <span className="font-display text-base md:text-2xl text-[var(--color-berry)]">RM{product.price}</span>
                    <motion.button 
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={(e) => handleAddToCart(e, product)}
                      className="w-8 h-8 md:w-12 md:h-12 bg-[var(--color-peach)] text-white rounded-full flex items-center justify-center shadow-[0_2px_0_#e69570] md:shadow-[0_4px_0_#e69570] active:translate-y-1 active:shadow-none shrink-0"
                    >
                      <Plus className="w-4 h-4 md:w-6 md:h-6" strokeWidth={3} />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Visit & Trust Hub */}
      <section id="location-section" className="py-24 px-6 bg-[var(--color-cream)] relative overflow-hidden">
        {/* Subtle Bubble Texture */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute w-[800px] h-[800px] rounded-full bg-[#FFB791] opacity-5 -bottom-1/4 -left-1/4 animate-drift-up" style={{ animationDelay: '0s' }}></div>
          <div className="absolute w-[600px] h-[600px] rounded-full bg-[#FFB791] opacity-5 top-1/4 right-1/4 animate-drift-up" style={{ animationDelay: '2s' }}></div>
          <div className="absolute w-[400px] h-[400px] rounded-full bg-[#FFB791] opacity-5 bottom-1/4 right-1/4 animate-drift-up" style={{ animationDelay: '4s' }}></div>
          <div className="absolute w-[300px] h-[300px] rounded-full bg-[#FFB791] opacity-5 top-1/2 left-1/3 animate-drift-up" style={{ animationDelay: '6s' }}></div>
        </div>

        {/* Wavy SVG Divider */}
        <div className="absolute top-0 left-0 w-full overflow-hidden leading-none">
          <svg className="relative block w-[calc(100%+1.3px)] h-[50px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill="var(--color-cream)"></path>
          </svg>
        </div>

        <div className="max-w-6xl mx-auto pt-12 relative z-10">
          <motion.h2 
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl font-display text-[var(--color-cocoa)] mb-16 text-center"
          >
            Peek Inside our Boutique 👀
          </motion.h2>

          {/* Masonry Photo Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-24">
            {/* Large Photo - Grooming Area */}
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              className="md:col-span-7 relative group"
            >
              <div className="w-full h-[400px] md:h-[500px] blob-shape overflow-hidden relative shadow-[0_0_30px_rgba(255,183,145,0.4)] border-8 border-white">
                <div className="absolute inset-0 bg-white/20 z-10 transition-all duration-500" />
                <img src="/location.jpg" alt="Grooming Area" className="w-full h-full object-cover" />
                <Heart className="absolute top-6 right-6 text-white drop-shadow-md z-20 animate-pulse" size={32} fill="currentColor" />
              </div>
              {/* Floating Caption */}
              <div className="absolute -bottom-6 -right-4 md:-right-8 bg-white p-6 squircle shadow-xl z-30 max-w-[280px] border-4 border-[var(--color-peach)]/20">
                <h3 className="text-xl font-bold text-[var(--color-cocoa)] mb-1">Cloud-Nine Comfort</h3>
                <p className="text-sm font-bold text-[var(--color-berry)] mb-2 uppercase tracking-wider">Grooming</p>
                <p className="text-sm font-medium text-[var(--color-cocoa)]/80">Warm towels, organic shampoos, and plenty of ear scratches.</p>
              </div>
            </motion.div>

            {/* Smaller Photos Column */}
            <div className="md:col-span-5 flex flex-col gap-12 md:gap-8 mt-12 md:mt-0">
              {/* Small Photo 1 - Boarding */}
              <motion.div 
                initial={{ scale: 0.9, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="relative group h-[250px]"
              >
                <div className="w-full h-full rounded-[40px] overflow-hidden relative shadow-[0_0_20px_rgba(255,183,145,0.3)] border-[6px] border-white">
                  <div className="absolute inset-0 bg-white/20 z-10 transition-all duration-500" />
                  <img src="/location-1.jpg" alt="Boarding Cloud Room" className="w-full h-full object-cover" />
                  <Heart className="absolute top-4 right-4 text-white drop-shadow-md z-20 animate-pulse" size={24} fill="currentColor" />
                </div>
                {/* Floating Caption */}
                <div className="absolute -bottom-12 -left-4 bg-white p-5 squircle shadow-xl z-30 max-w-[240px] border-4 border-[var(--color-berry)]/20">
                  <h3 className="text-lg font-bold text-[var(--color-cocoa)] mb-1">Safe & Snuggly</h3>
                  <p className="text-xs font-bold text-[var(--color-berry)] mb-1 uppercase tracking-wider">Boarding</p>
                  <p className="text-xs font-medium text-[var(--color-cocoa)]/80">24/7 supervision in a temperature-controlled 'cloud' room.</p>
                </div>
              </motion.div>

              {/* Small Photo 2 - Pantry */}
              <motion.div 
                initial={{ scale: 0.9, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="relative group h-[250px] mt-8"
              >
                <div className="w-full h-full blob-shape overflow-hidden relative shadow-[0_0_20px_rgba(255,183,145,0.3)] border-[6px] border-white">
                  <div className="absolute inset-0 bg-white/20 z-10 transition-all duration-500" />
                  <img src="/location (2).jpg" alt="Snack Pantry" className="w-full h-full object-cover" />
                  <Heart className="absolute top-4 right-4 text-white drop-shadow-md z-20 animate-pulse" size={24} fill="currentColor" />
                </div>
                {/* Floating Caption */}
                <div className="absolute -bottom-6 -right-4 bg-white p-5 squircle shadow-xl z-30 max-w-[240px] border-4 border-[#FFD9A1]/40">
                  <h3 className="text-lg font-bold text-[var(--color-cocoa)] mb-1">The Neighborly Touch</h3>
                  <p className="text-xs font-bold text-[var(--color-berry)] mb-1 uppercase tracking-wider">Shop</p>
                  <p className="text-xs font-medium text-[var(--color-cocoa)]/80">Proudly serving the community with personalized care.</p>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Google Maps Embed */}
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="w-full h-[450px] rounded-[40px] overflow-hidden border-8 border-white shadow-[0_10px_30px_rgba(0,0,0,0.05)]"
          >
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3984.295521241584!2d101.6980605!3d3.0150241999999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31cdb512041f1a1b%3A0x388fcd973ce69f84!2sInuStory%20Pets!5e0!3m2!1sen!2smy!4v1773777840413!5m2!1sen!2smy" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </motion.div>
        </div>
      </section>
    </>
  );
}
