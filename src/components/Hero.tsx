import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ChevronRight, Database } from 'lucide-react';
import { CV_DATA } from '../constants';

const Hero = () => {
  const [text, setText] = useState('');
  const fullText = CV_DATA.title;
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < fullText.length) {
      const timeout = setTimeout(() => {
        setText((prev) => prev + fullText[index]);
        setIndex((prev) => prev + 1);
      }, 100);
      return () => clearTimeout(timeout);
    }
  }, [index, fullText]);

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden clinical-grid">
      {/* Decorative Elements */}
      <div className="absolute top-1/4 -right-20 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl opacity-60" />
      <div className="absolute bottom-1/4 -left-20 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl opacity-60" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center flex flex-col items-center"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 text-brand-accent text-xs font-bold uppercase tracking-widest mb-8 border border-sky-500/20">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-500"></span>
            </span>
            Available for Consultation
          </div>
          
          <h1 className="text-5xl md:text-8xl font-bold text-white leading-tight mb-8">
            {CV_DATA.name.split(' ')[0]} <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-brand-success">{CV_DATA.name.split(' ').slice(1).join(' ')}</span>
          </h1>
          
          <div className="h-10 mb-8">
            <p className="text-2xl md:text-3xl text-slate-400 font-mono">
              {text}<span className="animate-pulse">|</span>
            </p>
          </div>

          <p className="text-xl text-slate-400 max-w-2xl mb-12 leading-relaxed">
            {CV_DATA.tagline}
          </p>

          <div className="flex flex-wrap justify-center gap-6">
            <motion.a
              href="#experience"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-5 bg-brand-accent text-brand-primary rounded-xl font-bold flex items-center gap-2 shadow-xl shadow-sky-900/20 hover:bg-sky-300 transition-all"
            >
              View My Work <ArrowRight size={20} />
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-5 bg-transparent text-white border-2 border-slate-800 rounded-xl font-bold hover:border-brand-accent transition-all"
            >
              Contact Me
            </motion.a>
          </div>

          {/* Stats Row */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-3 gap-8 w-full max-w-4xl">
            <div className="bg-brand-secondary/50 p-6 rounded-2xl border border-slate-800 backdrop-blur-sm">
              <div className="text-brand-accent font-bold text-4xl mb-1">14+</div>
              <div className="text-slate-500 text-xs font-bold uppercase tracking-widest">Years Experience</div>
            </div>
            <div className="bg-brand-secondary/50 p-6 rounded-2xl border border-slate-800 backdrop-blur-sm">
              <div className="text-brand-success font-bold text-4xl mb-1">100%</div>
              <div className="text-slate-500 text-xs font-bold uppercase tracking-widest">Data Driven</div>
            </div>
            <div className="bg-brand-secondary/50 p-6 rounded-2xl border border-slate-800 backdrop-blur-sm col-span-2 md:col-span-1">
              <div className="text-sky-500 font-bold text-4xl mb-1">Expert</div>
              <div className="text-slate-500 text-xs font-bold uppercase tracking-widest">Healthcare Analyst</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
