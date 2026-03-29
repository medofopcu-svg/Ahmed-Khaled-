import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Contact from './components/Contact';
import { CV_DATA } from './constants';

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Contact />
      </main>
      
      <footer className="py-12 bg-brand-primary border-t border-slate-800 text-white">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-brand-accent rounded flex items-center justify-center text-brand-primary">
                <span className="font-bold">AK</span>
              </div>
              <span className="font-bold text-xl tracking-tighter">Ahmed Khaled Ali Ghazy</span>
            </div>
            <p className="text-slate-500 text-sm max-w-xs">
              Pharmacist and Data Analysis Expert specializing in data-driven decision making.
            </p>
          </div>
          
          <div className="flex gap-8 text-sm font-medium text-slate-500">
            <a href="#home" className="hover:text-brand-accent transition-colors">Home</a>
            <a href="#about" className="hover:text-brand-accent transition-colors">About</a>
            <a href="#skills" className="hover:text-brand-accent transition-colors">Skills</a>
            <a href="#experience" className="hover:text-brand-accent transition-colors">Experience</a>
          </div>
          
          <div className="text-slate-600 text-sm">
            © {new Date().getFullYear()} {CV_DATA.name}. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
