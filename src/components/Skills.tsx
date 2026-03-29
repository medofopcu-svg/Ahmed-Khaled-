import React from 'react';
import { motion } from 'motion/react';
import { CV_DATA } from '../constants';
import { Database, BarChart3, Pill, Cpu, Users, Zap } from 'lucide-react';

const Skills = () => {
  const getIcon = (category: string) => {
    switch (category) {
      case 'Analytical': return <BarChart3 size={20} />;
      case 'Healthcare': return <Pill size={20} />;
      case 'Technical': return <Cpu size={20} />;
      case 'Soft Skills': return <Users size={20} />;
      default: return <Zap size={20} />;
    }
  };

  return (
    <section id="skills" className="py-24 bg-brand-primary">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-white mb-4">Technical Proficiency</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">
              A unique blend of clinical expertise and advanced data analytics tools to drive healthcare innovation.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CV_DATA.skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className="p-6 rounded-2xl border border-slate-800 bg-brand-secondary/50 hover:bg-brand-secondary hover:shadow-2xl hover:shadow-sky-900/10 transition-all group"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-xl bg-brand-surface text-brand-accent shadow-sm group-hover:bg-brand-accent group-hover:text-brand-primary transition-colors">
                  {getIcon(skill.category)}
                </div>
                <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">{skill.category}</span>
              </div>
              <h4 className="font-bold text-white mb-4">{skill.name}</h4>
              
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold text-slate-500">
                  <span>Proficiency</span>
                  <span>{skill.level}%</span>
                </div>
                <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="h-full bg-gradient-to-r from-brand-accent to-brand-success"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tools Section */}
        <div className="mt-20 p-10 bg-brand-secondary rounded-3xl text-white overflow-hidden relative border border-slate-800">
          <div className="absolute top-0 right-0 p-10 opacity-5">
            <Database size={200} />
          </div>
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="max-w-md text-center md:text-left">
              <h3 className="text-2xl font-bold mb-2">Data Stack & Tools</h3>
              <p className="text-slate-400">Specialized in transforming raw healthcare data into actionable clinical insights.</p>
            </div>
            <div className="flex flex-wrap justify-center gap-4">
              {['SPSS', 'Power BI', 'Excel Advanced', 'MS Access', 'Medical ICT', 'AI Tools'].map((tool) => (
                <span key={tool} className="px-4 py-2 bg-brand-surface rounded-lg border border-slate-800 text-sm font-medium text-slate-300">
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
