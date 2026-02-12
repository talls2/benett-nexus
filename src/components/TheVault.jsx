import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PlayCircle, ShieldCheck } from 'lucide-react';

const TheVault = () => {
  const [filter, setFilter] = useState('all');

  // Updated Data Structure: Each service now has an 'assets' array
  const services = [
    {
      id: 1,
      category: 'software',
      title: "Core Infrastructure",
      division: "Engineering",
      desc: "Architecting scalable logic and maintaining mission-critical systems for high-traffic environments.",
      tech: ["Architecture", "Refactor", "AWS"],
      assets: ["/portfolio/software-ui.jpg"], // Can add more images here
      type: "image"
    },
    {
      id: 2,
      category: 'production',
      title: "Motion Design",
      division: "Production",
      desc: "We give life to your brand, animating logos and creating high-end visual experiences that captivate your audience.",
      tech: ["Motion Design", "Branding", "After Effects"],
      assets: ["/portfolio/foam-coffe.mp4", "/portfolio/another-motion.mp4"], // Add more clips here
      type: "video"
    },
    {
      id: 3,
      category: 'production',
      title: "Brand Visual Ecosystem",
      division: "Production",
      desc: "Unified graphic language and art direction for market-leading visual presence and brand authority.",
      tech: ["Art Direction", "Graphic Design", "Social"],
      assets: ["/portfolio/geovanna-work.jpg"],
      type: "image"
    },
    {
      id: 4,
      category: 'marketing',
      title: "Lead Acquisition Funnel",
      division: "Expansion",
      desc: "High-ROI paid traffic strategy integrated with custom creative assets for rapid lead generation.",
      tech: ["Meta Ads", "Google Ads", "Strategy"],
      assets: ["/portfolio/marketing-results.jpg"],
      type: "image"
    }
  ];

  // Helper component to handle asset cycling
  const AssetCycler = ({ assets, type }) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
      if (assets.length <= 1) return;
      const interval = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % assets.length);
      }, 5000); // Cycles every 5 seconds
      return () => clearInterval(interval);
    }, [assets]);

    const currentAsset = assets[currentIndex];

    return type === 'video' ? (
      <video 
        key={currentAsset}
        src={currentAsset} 
        autoPlay loop muted playsInline 
        className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-70 transition-opacity duration-1000"
      />
    ) : (
      <img 
        key={currentAsset}
        src={currentAsset} 
        className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-50 transition-all duration-1000 group-hover:scale-105"
      />
    );
  };

  const filteredServices = filter === 'all' ? services : services.filter(p => p.category === filter);

  return (
    <section id="work" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end gap-12 mb-20">
          <div className="space-y-4">
            <h2 className="text-6xl md:text-7xl font-black italic uppercase tracking-tighter text-white leading-none">The Vault</h2>
            <p className="text-blue-500 font-mono text-[10px] uppercase tracking-[0.5em] flex items-center gap-2">
              <ShieldCheck size={12} /> Service Architecture
            </p>
          </div>
          <div className="flex gap-2 bg-white/5 p-1.5 rounded-2xl border border-white/10 backdrop-blur-xl">
            {['all', 'software', 'production', 'marketing'].map((cat) => (
              <button key={cat} onClick={() => setFilter(cat)} className={`px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${filter === cat ? 'bg-blue-600 text-white shadow-xl shadow-blue-600/20' : 'text-slate-500 hover:text-white hover:bg-white/5'}`}>{cat}</button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service) => (
              <motion.div
                layout key={service.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, ease: "circOut" }}
                className="group relative h-[550px] rounded-[3.5rem] overflow-hidden border border-white/10 bg-[#030712] shadow-2xl"
              >
                <AssetCycler assets={service.assets} type={service.type} />
                
                <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-[#020617]/20 to-transparent z-10" />

                <div className="absolute inset-0 z-20 p-14 flex flex-col justify-end">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="h-2 w-2 rounded-full bg-blue-500 animate-pulse" />
                        <span className="text-blue-500 font-mono text-[10px] uppercase tracking-[0.4em] font-bold">{service.division}</span>
                    </div>
                    <h3 className="text-4xl md:text-5xl font-extrabold text-white mb-6 tracking-tighter leading-tight group-hover:text-blue-400 transition-colors duration-500">
                        {service.title}
                    </h3>
                    <p className="text-slate-400 text-sm leading-relaxed max-w-sm mb-8 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                      {service.desc}
                    </p>
                    <div className="flex flex-wrap gap-2 opacity-40 group-hover:opacity-100 transition-opacity duration-700">
                      {service.tech.map(t => (
                        <span key={t} className="px-3 py-1 border border-white/10 rounded-full text-[9px] font-bold uppercase tracking-widest text-slate-500">{t}</span>
                      ))}
                    </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default TheVault;