import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ArrowUpRight } from 'lucide-react';

const projects = [
  {
    title: "Neon Nexus",
    category: "Web3 / DeFi",
    image: "https://picsum.photos/id/12/1200/800",
    color: "group-hover:text-cyan-400"
  },
  {
    title: "Orbital",
    category: "SaaS Platform",
    image: "https://picsum.photos/id/28/1200/800",
    color: "group-hover:text-purple-400"
  },
  {
    title: "Botanica",
    category: "E-Commerce",
    image: "https://picsum.photos/id/43/1200/800",
    color: "group-hover:text-green-400"
  }
];

const Work = () => {
  const sectionRef = useRef(null);

  useGSAP(() => {
    const items = gsap.utils.toArray('.project-item');
    
    items.forEach((item: any) => {
      const img = item.querySelector('.project-img');
      
      gsap.fromTo(img, 
        { scale: 1.2, y: -20 },
        {
          y: 20,
          ease: 'none',
          scrollTrigger: {
            trigger: item,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
          }
        }
      );
    });
  }, { scope: sectionRef });

  return (
    <section id="work" ref={sectionRef} className="py-32 px-6 bg-surface">
      <div className="container mx-auto max-w-7xl">
        <div className="flex justify-between items-end mb-24">
          <h2 className="text-4xl md:text-7xl font-display font-bold text-white">
            Selected Works
          </h2>
          <span className="hidden md:block text-white/40 text-sm uppercase tracking-widest">(2023 — 2024)</span>
        </div>

        <div className="space-y-32">
          {projects.map((project, index) => (
            <div key={index} className="project-item group hover-trigger cursor-none relative">
              <div className="grid md:grid-cols-2 gap-10 items-center">
                
                {/* Image Container */}
                <div className={`overflow-hidden rounded-xl aspect-[4/3] relative ${index % 2 === 1 ? 'md:order-2' : ''}`}>
                  <div className="absolute inset-0 bg-black/20 z-10 group-hover:opacity-0 transition-opacity duration-500"></div>
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="project-img w-full h-full object-cover transition-transform duration-700"
                  />
                </div>

                {/* Text Content */}
                <div className={`${index % 2 === 1 ? 'md:order-1 md:text-right' : 'md:text-left'}`}>
                  <div className="flex flex-col gap-4">
                    <span className="text-sm font-bold tracking-widest uppercase text-white/50">{project.category}</span>
                    <h3 className={`text-5xl md:text-7xl font-display font-bold text-white transition-colors duration-300 ${project.color}`}>
                      {project.title}
                    </h3>
                    <p className="text-white/60 max-w-md mt-4 leading-relaxed">
                      A complete digital overhaul focusing on user experience and brand storytelling. We created a design system that scales.
                    </p>
                    
                    <div className={`flex mt-8 ${index % 2 === 1 ? 'md:justify-end' : ''}`}>
                      <button className="flex items-center gap-2 text-white border-b border-white/30 pb-1 group-hover:border-white transition-all">
                        View Case Study <ArrowUpRight className="w-4 h-4 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;