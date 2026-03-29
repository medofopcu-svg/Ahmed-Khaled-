import React, { useState } from 'react';
import { motion } from 'motion/react';
import { CV_DATA } from '../constants';
import { Mail, Phone, MapPin, Linkedin, Send, CheckCircle, Facebook, Instagram, Twitter } from 'lucide-react';

// Custom TikTok Icon since Lucide doesn't have it
const TikTokIcon = ({ size = 20 }: { size?: number }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

const Contact = () => {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    // Simulate API call
    setTimeout(() => setFormState('success'), 1500);
  };

  const socialLinks = [
    { icon: <Linkedin size={20} />, url: CV_DATA.contact.linkedin, label: 'LinkedIn' },
    { icon: <Facebook size={20} />, url: CV_DATA.contact.facebook, label: 'Facebook Profile' },
    { icon: <Facebook size={20} />, url: CV_DATA.contact.facebookPharmacy, label: 'Pharmacy Page' },
    { icon: <Facebook size={20} />, url: CV_DATA.contact.facebookBook, label: 'Book Page' },
    { icon: <Instagram size={20} />, url: CV_DATA.contact.instagram, label: 'Instagram' },
    { icon: <TikTokIcon size={20} />, url: CV_DATA.contact.tiktok, label: 'TikTok' },
    { icon: <Twitter size={20} />, url: CV_DATA.contact.x, label: 'X (Twitter)' },
  ];

  return (
    <section id="contact" className="py-24 bg-brand-primary">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-white mb-6">Let's Connect</h2>
            <p className="text-lg text-slate-400 mb-10">
              Interested in healthcare data analytics or pharmacy consultation? I'm open to discussing new initiatives and collaborations.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-xl bg-brand-surface flex items-center justify-center text-brand-accent group-hover:bg-brand-accent group-hover:text-brand-primary transition-all">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Email</p>
                  <a href={`mailto:${CV_DATA.contact.email}`} className="text-white font-medium hover:text-brand-accent transition-colors">
                    {CV_DATA.contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-xl bg-brand-surface flex items-center justify-center text-brand-success group-hover:bg-brand-success group-hover:text-white transition-all">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Phone</p>
                  <a href={`tel:${CV_DATA.contact.phone}`} className="text-white font-medium hover:text-brand-success transition-colors">
                    {CV_DATA.contact.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-xl bg-brand-surface flex items-center justify-center text-sky-500 group-hover:bg-sky-500 group-hover:text-white transition-all">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Location</p>
                  <p className="text-white font-medium">{CV_DATA.contact.address}</p>
                </div>
              </div>
            </div>

            <div className="mt-12">
              <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Social Profiles</p>
              <div className="flex flex-wrap gap-3">
                {socialLinks.map((social, i) => (
                  <a 
                    key={i}
                    href={social.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    title={social.label}
                    className="w-10 h-10 rounded-lg bg-brand-surface text-slate-400 flex items-center justify-center hover:bg-brand-accent hover:text-brand-primary transition-all"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-brand-secondary p-8 md:p-10 rounded-3xl border border-slate-800"
          >
            {formState === 'success' ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-20 h-20 bg-brand-success/10 text-brand-success rounded-full flex items-center justify-center mb-6">
                  <CheckCircle size={40} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Message Sent!</h3>
                <p className="text-slate-500">Thank you for reaching out. I'll get back to you shortly.</p>
                <button 
                  onClick={() => setFormState('idle')}
                  className="mt-8 text-brand-accent font-bold hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-400">Full Name</label>
                    <input 
                      required
                      type="text" 
                      placeholder="John Doe"
                      className="w-full px-4 py-3 rounded-xl bg-brand-surface border border-slate-800 text-white focus:border-brand-accent focus:ring-2 focus:ring-sky-500/20 outline-none transition-all placeholder:text-slate-600"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-400">Email Address</label>
                    <input 
                      required
                      type="email" 
                      placeholder="john@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-brand-surface border border-slate-800 text-white focus:border-brand-accent focus:ring-2 focus:ring-sky-500/20 outline-none transition-all placeholder:text-slate-600"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-400">Subject</label>
                  <input 
                    required
                    type="text" 
                    placeholder="Inquiry about Data Analysis"
                    className="w-full px-4 py-3 rounded-xl bg-brand-surface border border-slate-800 text-white focus:border-brand-accent focus:ring-2 focus:ring-sky-500/20 outline-none transition-all placeholder:text-slate-600"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-400">Message</label>
                  <textarea 
                    required
                    rows={4}
                    placeholder="How can I help you?"
                    className="w-full px-4 py-3 rounded-xl bg-brand-surface border border-slate-800 text-white focus:border-brand-accent focus:ring-2 focus:ring-sky-500/20 outline-none transition-all resize-none placeholder:text-slate-600"
                  ></textarea>
                </div>
                <button 
                  disabled={formState === 'submitting'}
                  className="w-full py-4 bg-brand-accent text-brand-primary rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-sky-300 transition-all disabled:opacity-70 shadow-lg shadow-sky-900/20"
                >
                  {formState === 'submitting' ? 'Sending...' : <>Send Message <Send size={18} /></>}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
