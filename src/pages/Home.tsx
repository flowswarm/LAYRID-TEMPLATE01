import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useInView } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { categories } from '../data';

const CategoryArticle = ({ 
  cat, 
  index, 
  onInView 
}: { 
  cat: typeof categories[0]; 
  index: number; 
  onInView: (index: number) => void;
  key?: string | number;
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { 
    amount: 0.5,
    margin: "-20% 0px -20% 0px"
  });

  useEffect(() => {
    if (isInView) {
      onInView(index);
    }
  }, [isInView, index, onInView]);

  return (
    <article 
      ref={ref}
      id={cat.id} 
      className="relative h-screen flex items-center justify-center z-10"
    >
      <div className="relative text-center px-6 max-w-xl">
        <motion.h3 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-10%" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-4xl md:text-6xl font-sans font-medium uppercase tracking-[0.2em] mb-2 text-white"
        >
          {cat.title}
        </motion.h3>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-10%" }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="text-[10px] md:text-xs text-white/60 uppercase tracking-[0.3em] mb-6"
        >
          {cat.jpTitle}
        </motion.p>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-10%" }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="text-sm md:text-base text-white/90 mb-10 leading-relaxed max-w-md mx-auto font-light"
        >
          {cat.description}
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-10%" }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <Link
            to={`/${cat.id}`}
            className="inline-flex items-center justify-between w-48 bg-black text-white px-6 py-4 font-sans text-[10px] uppercase tracking-[0.2em] group hover:bg-white hover:text-black transition-colors duration-300"
          >
            <span>View More</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </article>
  );
};

export const Home = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <main className="bg-[#080808]">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div 
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 z-0"
        >
          <img 
            src="https://layrid.tomoyaokada.com/images/home/mv-image.webp" 
            alt="Layrid Hero" 
            className="w-full h-full object-cover grayscale brightness-50"
            referrerPolicy="no-referrer"
          />
        </motion.div>
        
        <div className="relative z-10 text-center px-6">
          <motion.h1 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-5xl md:text-8xl font-sans font-medium uppercase tracking-[0.3em] text-white mb-4"
          >
            100th Projects
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="text-xs md:text-sm text-white/60 uppercase tracking-[0.5em]"
          >
            diverse range of creations
          </motion.p>
        </div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
        >
          <span className="text-[10px] uppercase tracking-[0.5em] text-white/40">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-white/40 to-transparent" />
        </motion.div>
      </section>

      {/* Overview Section */}
      <section className="relative py-32 px-6 bg-[#dcdcdc] text-black">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-12 items-center">
          <div className="flex-1">
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-2xl md:text-3xl font-sans font-medium uppercase tracking-[0.1em] mb-8"
            >
              Overview
            </motion.h2>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-6 text-sm md:text-base leading-relaxed font-light"
            >
              <p>
                Layrid is a commemorative portfolio site celebrating 100 personal creative works by frontend engineer Tomoya Okada. 
                The name is a portmanteau of "layer" + "grid."
              </p>
              <p className="text-black/60 text-xs md:text-sm">
                Layridは、フロントエンドエンジニアの岡田智也による100の個人制作作品を記念したポートフォリオサイトです。
                名称は「layer（層）」と「grid（格子）」を組み合わせた造語です。
              </p>
            </motion.div>
          </div>
          <div className="flex-1 flex gap-4">
            <motion.img 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              src="https://layrid.tomoyaokada.com/images/home/over-image01.webp" 
              className="w-1/2 aspect-[3/4] object-cover grayscale"
              referrerPolicy="no-referrer"
            />
            <motion.img 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              src="https://layrid.tomoyaokada.com/images/home/over-image02.webp" 
              className="w-1/2 aspect-[3/4] object-cover grayscale mt-12"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Category Sections */}
      <section className="relative">
        <div className="sticky top-0 h-screen w-full overflow-hidden z-0 bg-black">
          <AnimatePresence initial={false}>
            <motion.div
              key={categories[activeIndex].id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <div className="absolute inset-0 bg-black/50 z-10" />
              <motion.img 
                initial={{ scale: 1.05 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                src={categories[activeIndex].heroImage} 
                alt={categories[activeIndex].title}
                className="w-full h-full object-cover grayscale brightness-50"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="relative z-10 -mt-[100vh]">
          {categories.map((cat, i) => (
            <CategoryArticle 
              key={cat.id} 
              cat={cat} 
              index={i} 
              onInView={setActiveIndex}
            />
          ))}
        </div>
      </section>
      
      {/* Footer CTA */}
      <section className="h-screen flex items-center justify-center bg-[#dcdcdc] text-black px-6">
        <Link to="/creative" className="group relative overflow-hidden max-w-4xl w-full aspect-video flex items-center justify-center">
          <motion.img 
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.8 }}
            src="https://layrid.tomoyaokada.com/images/single/creative.webp" 
            className="absolute inset-0 w-full h-full object-cover grayscale brightness-75"
            referrerPolicy="no-referrer"
          />
          <div className="relative z-10 text-center">
            <span className="inline-block text-[10px] uppercase tracking-[0.5em] mb-4 text-white/60">Go to each work's page</span>
            <h2 className="text-4xl md:text-7xl font-sans font-medium uppercase tracking-[0.2em] text-white group-hover:tracking-[0.3em] transition-all duration-700">
              Creative
            </h2>
          </div>
        </Link>
      </section>
    </main>
  );
};
