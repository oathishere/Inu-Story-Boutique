import { useState, useEffect } from 'react';
import { motion, useMotionValue, useTransform, animate } from 'motion/react';

const services = [
  { name: 'The Signature Bath', basePrice: 65, desc: 'Premium shampoo, blow dry, nail trim, ear cleaning.' },
  { name: 'The Full Groom', basePrice: 120, desc: 'Signature bath plus full body styling and sanitary trim.' },
  { name: 'Spa Day Upgrade', basePrice: 45, desc: 'Mud bath, paw balm, and blueberry facial.' },
];

export default function Studio() {
  const [weightIndex, setWeightIndex] = useState(1); // 0: Small, 1: Medium, 2: Large
  const weightLabels = ['Small (< 10kg)', 'Medium (10-25kg)', 'Large (> 25kg)'];
  const weightMultipliers = [1, 1.3, 1.6];

  const handleWhatsApp = () => {
    const message = `Hello Inu Story! I'd like to request an appointment for The Studio.`;
    const url = `https://wa.me/601156734428?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="min-h-screen pb-24">
      {/* Header */}
      <section className="pt-32 pb-16 px-6 md:px-12 max-w-4xl mx-auto text-center">
        <motion.h1 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="font-serif text-5xl md:text-7xl mb-6 text-[var(--color-charcoal)]"
        >
          The Studio Services.
        </motion.h1>
        <motion.p 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="text-black/60 max-w-2xl mx-auto text-lg"
        >
          A calm, cage-free environment where grooming is an experience, not a chore.
        </motion.p>
      </section>

      {/* Grooming & Price Estimator */}
      <section className="px-6 md:px-12 max-w-5xl mx-auto mb-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Services List */}
          <div>
            <h2 className="font-serif text-3xl mb-8 border-b border-black/10 pb-4">Grooming Menu</h2>
            <div className="space-y-8">
              {services.map((service, idx) => (
                <div key={idx} className="group">
                  <div className="flex justify-between items-baseline mb-2">
                    <h3 className="font-medium text-lg">{service.name}</h3>
                    <span className="font-serif text-[var(--color-terracotta)]">From RM{service.basePrice}</span>
                  </div>
                  <p className="text-sm text-black/50 leading-relaxed">{service.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Price Estimator */}
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-black/5 flex flex-col justify-center">
            <h3 className="font-serif text-2xl mb-2">Price Estimator</h3>
            <p className="text-sm text-black/50 mb-10">Select your pet's size for a tailored estimate.</p>

            <div className="mb-12">
              <div className="flex justify-between text-xs font-medium uppercase tracking-wider text-black/40 mb-4">
                <span>Small</span>
                <span>Medium</span>
                <span>Large</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="2" 
                step="1"
                value={weightIndex}
                onChange={(e) => setWeightIndex(parseInt(e.target.value))}
                className="w-full h-1 bg-black/10 rounded-lg appearance-none cursor-pointer accent-[var(--color-charcoal)]"
              />
              <div className="text-center mt-6 font-medium text-[var(--color-terracotta)]">
                {weightLabels[weightIndex]}
              </div>
            </div>

            <div className="bg-[var(--color-cream)] rounded-2xl p-6 text-center">
              <p className="text-xs uppercase tracking-widest text-black/50 mb-2">Estimated Total</p>
              <div className="font-serif text-5xl flex items-center justify-center gap-1">
                <span className="text-2xl text-black/40">RM</span>
                <AnimatedNumber value={Math.round(120 * weightMultipliers[weightIndex])} />
                <span className="text-2xl text-black/40">+</span>
              </div>
              <p className="text-[10px] text-black/40 mt-4 uppercase tracking-wide">*Final price depends on coat condition</p>
            </div>
          </div>
        </div>
      </section>

      {/* Boarding & Capacity */}
      <section className="px-6 md:px-12 max-w-3xl mx-auto text-center">
        <h2 className="font-serif text-4xl mb-6">Boutique Boarding</h2>
        <p className="text-black/60 mb-12">Intimate, 24/7 supervised stays with daily updates and premium meals.</p>

        {/* Capacity Bar (Smart-Static) */}
        <div className="mb-16 max-w-md mx-auto">
          <div className="flex justify-between text-xs font-medium uppercase tracking-widest mb-3">
            <span className="text-[var(--color-terracotta)]">Filling Fast</span>
            <span className="text-black/40">82% Booked</span>
          </div>
          <div className="h-[2px] w-full bg-black/10 rounded-full overflow-hidden relative">
            <motion.div 
              className="absolute top-0 left-0 h-full bg-[var(--color-terracotta)]"
              initial={{ width: 0 }}
              animate={{ width: '82%' }}
              transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
            />
            {/* Pulse glow effect */}
            <motion.div 
              className="absolute top-0 h-full w-20 bg-white/50 blur-sm"
              animate={{ left: ['-20%', '100%'] }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            />
          </div>
          <p className="text-[10px] text-black/40 mt-3 uppercase tracking-wide">Current Boutique Availability</p>
        </div>

        <button 
          onClick={handleWhatsApp}
          className="bg-[var(--color-charcoal)] text-white px-10 py-5 rounded-full text-sm font-medium tracking-wide hover:bg-[var(--color-terracotta)] transition-colors shadow-lg shadow-black/10"
        >
          Request an Appointment
        </button>
      </section>
    </div>
  );
}

function AnimatedNumber({ value }: { value: number }) {
  const [displayValue, setDisplayValue] = useState(value);
  const motionValue = useMotionValue(displayValue);

  useEffect(() => {
    const controls = animate(motionValue, value, {
      duration: 0.8,
      ease: "easeOut",
      onUpdate: (latest) => {
        setDisplayValue(Math.round(latest));
      }
    });
    return controls.stop;
  }, [value, motionValue]);

  return <span>{displayValue}</span>;
}
