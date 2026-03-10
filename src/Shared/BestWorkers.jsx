import React, { useEffect, useState } from 'react';
import { motion } from "framer-motion";
import { LuCrown, LuCoins, LuTrendingUp, LuArrowRight, LuMedal } from "react-icons/lu";
import useAxiosSecure from '../hooks/useAxiosSecure';

const rankColors = [
  { glow: 'bg-yellow-400', badge: 'bg-yellow-400 text-yellow-950', bar: 'from-yellow-400 to-amber-400' },
  { glow: 'bg-slate-300', badge: 'bg-slate-300 text-slate-950', bar: 'from-slate-300 to-slate-400' },
  { glow: 'bg-amber-600', badge: 'bg-amber-600 text-white', bar: 'from-amber-600 to-orange-600' },
];

const BestWorkers = () => {
  const [topWorkers, setTopWorkers] = useState([]);
  const axiosSecure = useAxiosSecure();

  useEffect(() => {
    const fetchTopWorkers = async () => {
      try {
        const response = await axiosSecure.get('/users');
        const sorted = response.data
          .filter(user => user.role === 'Worker')
          .sort((a, b) => (b.balance || 0) - (a.balance || 0))
          .slice(0, 6);
        setTopWorkers(sorted);
      } catch (error) {
        console.error("Error fetching top workers:", error);
      }
    };
    fetchTopWorkers();
  }, [axiosSecure]);

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(217,70,239,0.06)_0%,transparent_70%)] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
          <div className="max-w-xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-fuchsia-500/20 to-violet-500/20 border border-fuchsia-500/30 text-fuchsia-400 text-[10px] font-black uppercase tracking-widest mb-5 shadow-[0_0_15px_rgba(217,70,239,0.15)]"
            >
              <LuTrendingUp size={12} /> Leaderboard
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-extrabold font-outfit text-white mb-4"
            >
              Elite <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-fuchsia-400">Performers</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-gray-400 font-medium"
            >
              Recognizing our most dedicated contributors who consistently deliver excellence and maximize their earnings.
            </motion.p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="hidden md:flex items-center gap-2 px-6 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-white font-bold hover:bg-white/[0.06] hover:border-fuchsia-500/20 transition-all"
          >
            View Rankings <LuArrowRight size={18} />
          </motion.button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {topWorkers.map((worker, index) => {
            const rc = rankColors[index] || { glow: 'bg-violet-500', badge: 'bg-violet-800 text-white', bar: 'from-violet-500 to-fuchsia-500' };
            return (
              <motion.div
                key={worker._id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                viewport={{ once: true }}
                className="glass-card group p-1 rounded-2xl hover:border-fuchsia-500/20 transition-all"
              >
                <div className="bg-white/[0.02] rounded-2xl p-6 h-full border border-white/5 group-hover:bg-white/[0.04] transition-all duration-500">
                  <div className="flex items-center gap-5">
                    <div className="relative">
                      <div className={`absolute -inset-1 rounded-full blur-md opacity-40 group-hover:opacity-80 transition-opacity ${rc.glow}`} />
                      <img
                        src={worker?.photo || `https://ui-avatars.com/api/?name=${encodeURIComponent(worker.Name || 'User')}&background=random`}
                        alt={worker.Name}
                        className="relative w-20 h-20 rounded-full border-2 border-white/10 object-cover"
                      />
                      <div className={`absolute -bottom-1 -right-1 w-8 h-8 rounded-full flex items-center justify-center text-sm font-black border-2 border-[#0a0a0a] ${rc.badge}`}>
                        {index + 1}
                      </div>
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-bold text-white truncate font-outfit flex items-center gap-2">
                        {worker.Name}
                        {index === 0 && <LuCrown className="text-yellow-400 shrink-0" size={16} />}
                      </h3>
                      <div className="flex items-center gap-2 mt-2">
                        <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 font-bold text-sm">
                          <LuCoins size={13} />
                          <span className="font-mono">{worker?.balance?.toLocaleString() || 0}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-5 border-t border-white/5 flex items-center gap-4">
                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-600 shrink-0">Efficiency</span>
                    <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: index === 0 ? '100%' : `${96 - (index * 6)}%` }}
                        transition={{ duration: 0.8, delay: index * 0.1 }}
                        className={`h-full rounded-full bg-gradient-to-r ${rc.bar}`}
                      />
                    </div>
                    <span className="text-xs font-bold text-white font-mono shrink-0">
                      {index === 0 ? 100 : 96 - (index * 6)}%
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-12 md:hidden text-center">
          <button className="px-8 py-4 rounded-2xl bg-white/[0.03] border border-white/10 text-white font-bold w-full hover:border-fuchsia-500/20 transition-all">
            View All Rankings
          </button>
        </div>
      </div>
    </section>
  );
};

export default BestWorkers;
