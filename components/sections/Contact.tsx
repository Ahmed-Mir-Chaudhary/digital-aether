import React from 'react';

const Contact = () => {
  return (
    <section id="contact" className="py-32 px-6 bg-black relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent pointer-events-none" />
      
      <div className="container mx-auto max-w-4xl relative z-10 text-center">
        <h2 className="text-5xl md:text-8xl font-display font-bold mb-10 tracking-tight">
          Let's create <br /> <span className="text-white/30">something new.</span>
        </h2>
        
        <form className="max-w-xl mx-auto space-y-8 mt-16 text-left">
          <div className="group">
            <input 
              type="text" 
              placeholder="What's your name?" 
              className="w-full bg-transparent border-b border-white/20 py-4 text-xl text-white placeholder:text-white/30 focus:outline-none focus:border-white transition-colors hover-trigger"
            />
          </div>
          <div className="group">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="w-full bg-transparent border-b border-white/20 py-4 text-xl text-white placeholder:text-white/30 focus:outline-none focus:border-white transition-colors hover-trigger"
            />
          </div>
          <div className="group">
            <textarea 
              rows={3}
              placeholder="Tell us about your project..." 
              className="w-full bg-transparent border-b border-white/20 py-4 text-xl text-white placeholder:text-white/30 focus:outline-none focus:border-white transition-colors resize-none hover-trigger"
            />
          </div>
          
          <button className="w-full py-6 bg-white text-black font-bold rounded-full text-lg mt-8 hover:bg-gray-200 transition-colors hover-trigger">
            Send Message
          </button>
        </form>

        <div className="mt-24 flex justify-between text-sm text-white/30 uppercase tracking-widest border-t border-white/10 pt-8">
          <p>© 2024 Aether Studio.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors hover-trigger">Twitter</a>
            <a href="#" className="hover:text-white transition-colors hover-trigger">Instagram</a>
            <a href="#" className="hover:text-white transition-colors hover-trigger">LinkedIn</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;