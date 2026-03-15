import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Play } from 'lucide-react';
import { categories } from '../data';

export const Category = () => {
  const { id } = useParams<{ id: string }>();
  const category = categories.find(c => c.id === id) || categories[0];
  const nextCategory = categories[(categories.indexOf(category) + 1) % categories.length];

  const { scrollYProgress } = useScroll();
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 1.1]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0.5]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  return (
    <main className="bg-[#080808] text-white">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div 
          style={{ scale: heroScale, opacity: heroOpacity }}
          className="absolute inset-0 z-0"
        >
          <img 
            src={category.heroImage} 
            alt={category.title} 
            className="w-full h-full object-cover grayscale brightness-50"
            referrerPolicy="no-referrer"
          />
        </motion.div>
        
        <div className="relative z-10 text-center px-6">
          <motion.h1 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="text-5xl md:text-9xl font-sans font-medium uppercase tracking-[0.3em] mb-4"
          >
            {category.title}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="text-sm md:text-lg font-sans text-white/60 uppercase tracking-[0.5em] mb-8"
          >
            {category.jpTitle}
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-xl mx-auto space-y-4"
          >
            <p className="text-sm md:text-base font-light tracking-wide leading-relaxed">
              {category.description}
            </p>
            <p className="text-xs md:text-sm text-white/40 font-light tracking-wide">
              {category.jpDescription}
            </p>
          </motion.div>
        </div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
        >
          <span className="text-[10px] uppercase tracking-[0.5em] text-white/40">ScrollDown</span>
          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-[1px] h-12 bg-gradient-to-b from-white/40 to-transparent" 
          />
        </motion.div>
      </section>

      {/* Showreel Section */}
      {category.video && (
        <section className="py-32 px-6 flex flex-col items-center justify-center bg-[#dcdcdc] text-black">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-[10px] uppercase tracking-[0.5em] text-black/40 mb-4 block">Category Showreel</span>
            <h2 className="text-3xl md:text-5xl font-sans font-medium uppercase tracking-[0.1em]">Highlights</h2>
          </motion.div>
          
          <motion.button 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05 }}
            className="relative group w-full max-w-4xl aspect-video bg-black overflow-hidden flex items-center justify-center"
          >
            <img 
              src={category.thumbnail} 
              className="absolute inset-0 w-full h-full object-cover grayscale opacity-50 group-hover:opacity-70 transition-opacity"
              referrerPolicy="no-referrer"
            />
            <div className="relative z-10 w-20 h-20 rounded-full border border-white/30 flex items-center justify-center group-hover:bg-white group-hover:border-white transition-all duration-300">
              <Play size={32} className="text-white group-hover:text-black transition-colors ml-1" />
            </div>
          </motion.button>
        </section>
      )}

      {/* Project Grid */}
      <section className="py-32 px-6 bg-[#080808]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-20">
            {category.projects.map((project, i) => (
              <motion.a
                key={project.id}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.8, delay: (i % 3) * 0.1 }}
                className="group block"
              >
                <div className="relative aspect-[4/3] bg-[#111] overflow-hidden mb-6">
                  <img 
                    src={`https://picsum.photos/seed/${project.id}/800/600`} 
                    alt={project.name}
                    className="w-full h-full object-cover grayscale group-hover:scale-105 transition-transform duration-1000"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
                </div>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-baseline">
                    <h3 className="text-xl md:text-2xl font-sans font-bold uppercase tracking-tight group-hover:text-white/80 transition-colors">
                      {project.name}
                    </h3>
                    <span className="text-[10px] font-sans text-white/30 font-bold tracking-widest">
                      {project.year}
                    </span>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map(t => (
                      <span key={t} className="text-[9px] uppercase tracking-[0.2em] text-white/50 bg-white/5 px-2 py-1 border border-white/10">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Next Category Navigation */}
      <section className="relative h-[60vh] md:h-screen flex items-center justify-center overflow-hidden bg-black">
        <Link to={`/${nextCategory.id}`} className="group relative w-full h-full flex items-center justify-center">
          <motion.img 
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 1.2 }}
            src={nextCategory.heroImage} 
            className="absolute inset-0 w-full h-full object-cover grayscale brightness-50 group-hover:brightness-75 transition-all duration-700"
            referrerPolicy="no-referrer"
          />
          <div className="relative z-10 text-center">
            <span className="inline-block text-[10px] uppercase tracking-[0.5em] mb-4 text-white/40">Next Category</span>
            <h2 className="text-4xl md:text-8xl font-sans font-medium uppercase tracking-[0.2em] text-white group-hover:tracking-[0.3em] transition-all duration-700">
              {nextCategory.title}
            </h2>
          </div>
          <div className="absolute bottom-12 right-12 flex items-center gap-4 text-white/40 group-hover:text-white transition-colors">
            <span className="text-[10px] uppercase tracking-[0.5em]">Explore</span>
            <ArrowRight size={16} />
          </div>
        </Link>
      </section>
    </main>
  );
};
