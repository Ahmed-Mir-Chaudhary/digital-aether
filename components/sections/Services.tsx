import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Layers, Zap, Smartphone, Globe } from 'lucide-react';
import { cn } from '../../lib/utils';

const ServiceCard = ({ icon: Icon, title, description, className, delay }: any) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.6, delay: delay, ease: "easeOut" }}
      className={cn(
        "group relative p-8 rounded-3xl overflow-hidden hover-trigger",
        "bg-surfaceHighlight border border-white/5 hover:border-white/10 transition-colors",
        className
      )}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div className="relative z-10">
        <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-6 text-white group-hover:scale-110 group-hover:bg-white/10 transition-all duration-300">
          <Icon size={24} strokeWidth={1.5} />
        </div>
        <h3 className="text-2xl font-display font-semibold mb-3 text-white">{title}</h3>
        <p className="text-white/50 leading-relaxed">{description}</p>
      </div>
    </motion.div>
  );
};

const Services = () => {
  return (
    <section id="services" className="py-32 px-6 relative">
      <div className="container mx-auto max-w-7xl">
        <div className="mb-20">
          <span className="text-primary text-sm font-bold uppercase tracking-widest mb-2 block">Our Expertise</span>
          <h2 className="text-4xl md:text-6xl font-display font-bold text-white">
            Design <span className="text-white/30">&</span> Development
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-auto md:h-[600px]">
          {/* Card 1: Large Left */}
          <ServiceCard
            icon={Globe}
            title="Web Experiences"
            description="We build immersive, high-performance websites using cutting-edge technologies like React, Next.js, and WebGL. Every interaction is crafted for impact."
            className="md:col-span-1 md:row-span-2 bg-gradient-to-b from-surfaceHighlight to-black"
            delay={0.1}
          />

          {/* Card 2: Top Right */}
          <ServiceCard
            icon={Zap}
            title="Brand Strategy"
            description="Redefining brand identities for the digital age. We create visual systems that speak louder than words."
            className="md:col-span-2"
            delay={0.2}
          />

          {/* Card 3: Bottom Middle */}
          <ServiceCard
            icon={Smartphone}
            title="App Development"
            description="Native and cross-platform mobile applications that feel fluid and intuitive."
            className="md:col-span-1"
            delay={0.3}
          />

          {/* Card 4: Bottom Right */}
          <ServiceCard
            icon={Layers}
            title="Motion Design"
            description="Adding life to interfaces with smooth animations and micro-interactions."
            className="md:col-span-1"
            delay={0.4}
          />
        </div>
      </div>
    </section>
  );
};

export default Services;