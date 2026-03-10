import React from 'react';
import { motion } from 'framer-motion';
import { LuGlobe, LuZap, LuShieldCheck, LuAward, LuUsers, LuCircleCheck } from 'react-icons/lu';

const features = [
  {
    icon: <LuGlobe size={28} />,
    title: "Global Connectivity",
    description: "Connect with businesses and talent from over 150 countries across the globe.",
    color: "text-violet-400",
    bg: "bg-violet-500/10",
    border: "border-violet-500/20",
  },
  {
    icon: <LuZap size={28} />,
    title: "Instant Verification",
    description: "Our AI-powered system verifies submissions in real-time for faster payouts.",
    color: "text-fuchsia-400",
    bg: "bg-fuchsia-500/10",
    border: "border-fuchsia-500/20",
  },
  {
    icon: <LuShieldCheck size={28} />,
    title: "Secure Payments",
    description: "Escrowed funds ensure that every legitimate task completed is paid fairly.",
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/20",
  },
  {
    icon: <LuAward size={28} />,
    title: "Skill Certification",
    description: "Earn badges and certifications to unlock high-paying premium tasks.",
    color: "text-amber-400",
    bg: "bg-amber-500/10",
    border: "border-amber-500/20",
  }
];

const perks = ['24/7 Priority Support', 'Dedicated Account Managers', 'Detailed Analytics Dashboard'];

const stats = [
  { value: '99.9%', label: 'System Uptime' },
  { value: '< 2hrs', label: 'Avg. Dispute Resolution' },
  { value: '256-bit', label: 'SSL Encryption' },
  { value: 'Instant', label: 'Coin Settlement' },
];

const Workplace = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 left-0 w-[40%] h-[60%] bg-violet-600/8 blur-[160px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="max-w-xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-fuchsia-500/20 to-violet-500/20 border border-fuchsia-500/30 text-fuchsia-400 text-[10px] font-black uppercase tracking-widest mb-6 shadow-[0_0_15px_rgba(217,70,239,0.15)]"
            >
              <LuUsers size={12} /> Why Choose Us
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-extrabold font-outfit text-white mb-6 leading-tight"
            >
              The Modern Solution for{' '}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-fuchsia-400">Digital Work</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-gray-400 font-medium mb-10 leading-relaxed"
            >
              We've redesigned the micro-tasking experience from the ground up.
              Efficiency, transparency, and high-quality results are at the core of everything we do.
            </motion.p>

            <div className="space-y-4">
              {perks.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + (i * 0.1) }}
                  className="flex items-center gap-3 text-white font-bold"
                >
                  <div className="flex-shrink-0 w-7 h-7 rounded-full bg-fuchsia-500/10 border border-fuchsia-500/20 flex items-center justify-center">
                    <LuCircleCheck className="text-fuchsia-400" size={15} />
                  </div>
                  <span>{item}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Cards Grid */}
          <div className="grid sm:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="glass-card p-8 group hover:bg-white/[0.04] hover:border-fuchsia-500/15 transition-all rounded-2xl border-white/5"
              >
                <div className={`w-14 h-14 rounded-2xl ${feature.bg} border ${feature.border} ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500`}>
                  {feature.icon}
                </div>
                <h3 className="text-lg font-bold text-white mb-3 font-outfit">{feature.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-24 pt-16 border-t border-white/5 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="flex flex-col gap-1"
            >
              <span className="text-3xl font-black text-white font-outfit">{stat.value}</span>
              <span className="text-[10px] font-black text-gray-600 uppercase tracking-widest">{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Workplace;