import React from 'react';
import { motion } from 'framer-motion';
import { Zap } from 'lucide-react';

// --- VARIANTS FOR INTERNAL ANIMATIONS ---

const codeLineVariants = {
  rest: { opacity: 0, y: 5 },
  active: (i) => ({
    opacity: [0, 1, 0],
    y: [-5, -15],
    transition: { 
      duration: 1.5, 
      repeat: Infinity, 
      delay: i * 0.4,
      ease: "linear" 
    }
  })
};

const lensVariants = {
  rest: { r: 3, strokeWidth: 2 },
  active: {
    r: [3, 4.5, 3],
    strokeWidth: [2, 1, 2],
    transition: { duration: 1.5, repeat: Infinity, ease: "easeInOut" }
  }
};

const barVariants = {
  rest: { height: 2, y: 18 },
  active: (i) => ({
    height: [2, i === 0 ? 6 : i === 1 ? 12 : 18, 2],
    y: [18, i === 0 ? 14 : i === 1 ? 8 : 2, 18],
    transition: { 
      duration: 1.2, 
      repeat: Infinity, 
      delay: i * 0.2,
      ease: "easeInOut" 
    }
  })
};

// --- ICON COMPONENTS ---

const AnimatedEngineeringIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m18 16 4-4-4-4" />
    <path d="m6 8-4 4 4 4" />
    {[0, 1, 2].map((i) => (
      <motion.path key={i} d={`M10 ${10 + i * 3}h4`} custom={i} variants={codeLineVariants} />
    ))}
  </svg>
);

const AnimatedProductionIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
    <motion.circle cx="12" cy="13" variants={lensVariants} />
  </svg>
);

const AnimatedGrowthIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="3" y1="20" x2="21" y2="20" opacity="0.3" />
    {[6, 12, 18].map((x, i) => (
      <motion.rect 
        key={x} 
        x={x - 1} 
        width="2" 
        fill="currentColor" 
        stroke="none" 
        custom={i} 
        variants={barVariants} 
      />
    ))}
  </svg>
);

// --- MAIN COMPONENT ---

const NexusModel = () => {
  const divisions = [
    {
      title: "Systems Engineering",
      color: "text-blue-500",
      icon: <AnimatedEngineeringIcon />,
      desc: "The digital backbone. We architect custom software and maintain critical logic with surgical precision.",
      services: ["Custom Web/App Dev", "Legacy Refactoring", "CMS Architecture", "Server Maintenance"]
    },
    {
      title: "Visual Production",
      color: "text-purple-500",
      icon: <AnimatedProductionIcon />,
      desc: "Visual storytelling. High-end motion design, 4K drone cinematography, and unified graphic languages.",
      services: ["Drone & Video Making", "Motion Logo Design", "Photo Shooting", "Graphic Systems"]
    },
    {
      title: "Growth Operations",
      color: "text-green-500",
      icon: <AnimatedGrowthIcon />,
      desc: "Market domination. We deploy data-driven paid traffic and social strategies to maximize lead conversion.",
      services: ["Paid Traffic (Ads)", "Social Management", "Lead Generation", "ROI Optimization"]
    }
  ];

  return (
    <section id="nexus" className="py-32 px-6 bg-[#020617] border-y border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <h2 className="text-4xl md:text-5xl font-black italic uppercase text-white mb-6 tracking-tighter">Unified Operations</h2>
          <p className="text-slate-500 max-w-2xl text-lg font-light leading-relaxed">
            Three core divisions. One standard of excellence. We manage the complexity so you can focus on the growth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {divisions.map((div, i) => (
            <motion.div 
              key={i} 
              initial="rest"
              whileHover="active"
              className="p-10 rounded-[2.5rem] bg-[#0d1117] border border-white/5 hover:border-white/20 transition-all duration-500 group"
            >
              {/* THE ANIMATED ICON BOX */}
              <div className={`${div.color} mb-10 w-fit p-4 bg-white/5 rounded-2xl transition-colors group-hover:bg-white/10`}>
                {div.icon}
              </div>

              <h3 className="text-2xl font-bold text-white mb-4 italic uppercase tracking-tighter transition-colors group-hover:text-blue-400">
                {div.title}
              </h3>
              <p className="text-slate-500 text-sm mb-10 leading-relaxed h-16">{div.desc}</p>
              
              <ul className="space-y-4">
                {div.services.map((s, j) => (
                  <li key={j} className="flex items-center gap-3 text-slate-400 text-sm font-medium group-hover:text-white transition-colors">
                    <Zap size={10} className={div.color} /> {s}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NexusModel;