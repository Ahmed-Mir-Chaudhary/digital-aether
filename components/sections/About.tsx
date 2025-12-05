import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-32 px-6">
      <div className="container mx-auto max-w-7xl">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-accent text-sm font-bold uppercase tracking-widest mb-6 block">Who We Are</span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-3xl md:text-5xl font-display font-bold leading-tight mb-8"
            >
              We are a team of visionaries crafting the digital future.
            </motion.h2>
          </div>
          <div className="text-white/60 text-lg leading-relaxed space-y-6">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              At Aether, we believe that great design is invisible. It’s the feeling you get when everything just works. We strip away the unnecessary to reveal the essence of your brand.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              From complex web applications to stunning marketing sites, our approach is rooted in technical excellence and artistic innovation. We don't just build websites; we build ecosystems.
            </motion.p>
          </div>
        </div>
        
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 border-t border-white/10 pt-10">
          {[
            { label: 'Projects', value: '50+' },
            { label: 'Awards', value: '12' },
            { label: 'Years', value: '5' },
            { label: 'Clients', value: 'Global' }
          ].map((stat, i) => (
            <div key={i} className="text-center md:text-left">
              <h4 className="text-4xl font-display font-bold text-white mb-2">{stat.value}</h4>
              <p className="text-sm uppercase tracking-wider text-white/40">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;