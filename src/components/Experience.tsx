import React from 'react';
import { motion } from 'motion/react';
import { CV_DATA } from '../constants';
import { Briefcase, MapPin, Calendar } from 'lucide-react';

const Experience = () => {
  return (
    <section id="experience" className="py-24 bg-brand-secondary">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Professional Journey</h2>
          <p className="text-slate-500 max-w-2xl mx-auto">
            A career dedicated to excellence in pharmacy operations and public health administration.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-slate-800 transform md:-translate-x-1/2" />

          <div className="space-y-12">
            {CV_DATA.experience.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`relative flex flex-col md:flex-row gap-8 ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
              >
                {/* Dot */}
                <div className="absolute left-[-4px] md:left-1/2 top-0 w-2 h-2 rounded-full bg-brand-accent transform md:-translate-x-1/2 z-10 border-4 border-brand-secondary box-content" />

                <div className="md:w-1/2">
                  <div className={`p-8 rounded-2xl bg-brand-surface shadow-sm border border-slate-800 hover:shadow-xl hover:shadow-sky-900/5 transition-all ${i % 2 === 0 ? 'md:text-left' : 'md:text-right'}`}>
                    <div className={`flex items-center gap-2 text-brand-accent font-bold text-sm mb-2 ${i % 2 === 0 ? '' : 'md:justify-end'}`}>
                      <Calendar size={14} /> {exp.period}
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">{exp.role}</h3>
                    <div className={`flex items-center gap-2 text-slate-400 text-sm mb-4 ${i % 2 === 0 ? '' : 'md:justify-end'}`}>
                      <Briefcase size={14} /> {exp.company}
                    </div>
                    <div className={`flex items-center gap-2 text-slate-500 text-xs ${i % 2 === 0 ? '' : 'md:justify-end'}`}>
                      <MapPin size={12} /> Egypt
                    </div>
                  </div>
                </div>
                <div className="hidden md:block md:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
