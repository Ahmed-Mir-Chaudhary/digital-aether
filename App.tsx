import React from 'react';
import SmoothScroll from './components/layout/SmoothScroll';
import Navbar from './components/layout/Navbar';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Services from './components/sections/Services';
import Work from './components/sections/Work';
import Contact from './components/sections/Contact';
import Cursor from './components/ui/Cursor';

const App = () => {
  return (
    <>
      <div className="hidden md:block">
        <Cursor />
      </div>
      
      <SmoothScroll>
        <div className="bg-background min-h-screen text-white selection:bg-primary selection:text-white">
          <Navbar />
          
          <main>
            <Hero />
            <About />
            <Services />
            <Work />
            <Contact />
          </main>
        </div>
      </SmoothScroll>
    </>
  );
};

export default App;