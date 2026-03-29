import React from 'react';
import { motion } from 'motion/react';
import { CV_DATA } from '../constants';
import { Award, BookOpen, Briefcase, GraduationCap, Activity } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-24 bg-brand-secondary">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-sky-500/5 rounded-full -z-10" />
            <h2 className="text-4xl font-bold text-white mb-8">
              A Fusion of <span className="text-brand-accent">Pharmacy</span> & <span className="text-brand-success">Data Science</span>
            </h2>
            <p className="text-lg text-slate-400 leading-relaxed mb-6">
              {CV_DATA.about.bio}
            </p>
            <p className="text-lg text-slate-400 leading-relaxed mb-8 italic border-l-4 border-brand-accent pl-6">
              "{CV_DATA.about.mission}"
            </p>

            <div className="grid grid-cols-2 gap-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-brand-surface rounded-xl shadow-sm text-brand-accent">
                  <Briefcase size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-white">CEO & Founder</h4>
                  <p className="text-sm text-slate-500">Pharmacy Chain</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-brand-surface rounded-xl shadow-sm text-brand-success">
                  <Activity size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-white">Healthcare Leader</h4>
                  <p className="text-sm text-slate-500">14+ Years Experience</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h3 className="text-2xl font-bold text-white flex items-center gap-3">
              <GraduationCap className="text-brand-accent" /> Academic Foundation
            </h3>
            <div className="space-y-6">
              {CV_DATA.education.map((edu, i) => (
                <div key={i} className="relative pl-8 before:absolute before:left-0 before:top-0 before:bottom-0 before:w-px before:bg-slate-800">
                  <div className="absolute left-[-4px] top-2 w-2 h-2 rounded-full bg-brand-accent" />
                  <div className="text-sm font-bold text-brand-accent mb-1">{edu.period}</div>
                  <h4 className="font-bold text-white text-lg">{edu.degree}</h4>
                  <p className="text-slate-500">{edu.institution}</p>
                </div>
              ))}
            </div>

            <div className="p-6 bg-brand-surface rounded-2xl text-white border border-slate-800">
              <div className="flex items-center gap-3 mb-4">
                <Award className="text-brand-accent" />
                <h4 className="font-bold">Key Certifications</h4>
              </div>
              <ul className="grid grid-cols-1 gap-2 text-sm text-slate-400">
                <li>• Medical Laboratory License</li>
                <li>• Digital Transformation (FLDC)</li>
                <li>• AI in Pharmacy & Health Care</li>
                <li>• Medical ICT Specialist</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
