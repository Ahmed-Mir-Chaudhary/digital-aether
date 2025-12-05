import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ArrowRight, Play } from 'lucide-react';

gsap.registerPlugin(useGSAP);

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const btnRef = useRef<HTMLDivElement>(null);
  const blobRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    // Initial load animation
    tl.fromTo(
      '.hero-line',
      { y: 100, opacity: 0, rotateX: -20 },
      { y: 0, opacity: 1, rotateX: 0, duration: 1.2, stagger: 0.15 }
    )
      .fromTo(
        subRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 1 },
        '-=0.8'
      )
      .fromTo(
        btnRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 1 },
        '-=0.8'
      );

    // Parallax effect on scroll
    gsap.to(blobRef.current, {
      yPercent: 30,
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });
  }, { scope: containerRef });

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex flex-col justify-center px-6 pt-32 overflow-hidden"
    >
      {/* Background Ambience */}
      <div 
        ref={blobRef}
        className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-primary/20 rounded-full blur-[120px] mix-blend-screen animate-blob opacity-60 pointer-events-none" 
      />
      <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-secondary/10 rounded-full blur-[100px] mix-blend-screen animate-blob animation-delay-2000 opacity-40 pointer-events-none" />

      {/* Grid Texture */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none mix-blend-overlay"></div>

      <div className="container mx-auto max-w-7xl z-10">
        <div ref={headingRef} className="perspective-1000">
          <div className="overflow-hidden">
            <h1 className="hero-line text-6xl md:text-8xl lg:text-[10rem] font-display font-bold tracking-tighter leading-[0.9] text-transparent bg-clip-text bg-gradient-to-br from-white via-white to-white/50">
              DIGITAL
            </h1>
          </div>
          <div className="overflow-hidden">
            <h1 className="hero-line text-6xl md:text-8xl lg:text-[10rem] font-display font-bold tracking-tighter leading-[0.9] text-transparent bg-clip-text bg-gradient-to-br from-white via-white to-white/50 ml-0 md:ml-24">
              ALCHEMY
            </h1>
          </div>
        </div>

        <div className="mt-12 flex flex-col md:flex-row items-start md:items-end justify-between gap-10">
          <p
            ref={subRef}
            className="text-lg md:text-xl text-white/60 max-w-lg leading-relaxed font-light"
          >
            We blend code, design, and motion to craft immersive digital experiences that captivate and convert.
            Defining the future of interaction.
          </p>

          <div ref={btnRef} className="flex gap-6 items-center">
            <button className="group hover-trigger relative px-8 py-4 bg-white text-black rounded-full font-bold overflow-hidden">
              <span className="relative z-10 flex items-center gap-2">
                Start Project <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gray-200 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out" />
            </button>
            
            <button className="hover-trigger flex items-center gap-3 text-white/80 hover:text-white transition-colors group">
              <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                <Play className="w-4 h-4 fill-current" />
              </div>
              <span className="text-sm font-medium tracking-wide">Watch Showreel</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;