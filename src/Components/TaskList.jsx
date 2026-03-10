import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import useAxiosSecure from "../hooks/useAxiosSecure";
import { LuSearch, LuFilter, LuCoins, LuUsers, LuCalendar, LuUser, LuArrowRight, LuLayoutGrid } from "react-icons/lu";

const TaskList = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const axiosSecure = useAxiosSecure();

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const token = localStorage.getItem("access-token");
        const response = await axiosSecure.get("/tasks", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setTasks(response.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchTasks();
  }, [axiosSecure]);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-fuchsia-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-gray-400 font-medium animate-pulse text-sm uppercase tracking-widest">Scanning Marketplace...</p>
      </div>
    </div>
  );

  if (error) return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="glass-card p-8 border-red-500/20 max-w-md text-center rounded-3xl">
        <h2 className="text-xl font-bold text-red-400 mb-2 font-outfit">Connection Interrupted</h2>
        <p className="text-gray-400 text-sm mb-6">{error}</p>
        <button onClick={() => window.location.reload()} className="px-6 py-2 rounded-xl bg-white/10 text-white font-bold hover:bg-white/20 transition-all">
          Reconnect
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen pb-20 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 left-0 w-[40%] h-[40%] bg-fuchsia-600/10 blur-[150px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-[40%] h-[40%] bg-violet-600/10 blur-[150px] rounded-full pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="py-16 text-center max-w-2xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-fuchsia-500/20 to-violet-500/20 border border-fuchsia-500/30 text-fuchsia-400 text-[10px] font-black uppercase tracking-widest mb-6 shadow-[0_0_15px_rgba(217,70,239,0.15)]"
          >
            <LuLayoutGrid size={12} /> Available Opportunities
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-extrabold font-outfit text-white mb-6"
          >
            Find Your Next <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-fuchsia-400">Mission</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 font-medium"
          >
            Browse through micro-tasks from verified businesses worldwide. High precision work, instant rewards.
          </motion.p>
        </div>

        {/* Filter Bar */}
        <div className="glass-card mb-12 p-3 bg-white/[0.02] border-white/5 flex flex-col md:flex-row gap-4 rounded-2xl">
            <div className="flex-1 relative">
                <LuSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                <input 
                    type="text" 
                    placeholder="Search by mission title, keywords..." 
                    className="w-full bg-[#0a0a0a]/80 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-sm text-white focus:outline-none focus:border-fuchsia-500/50 focus:ring-1 focus:ring-fuchsia-500/50 transition-all"
                />
            </div>
            <div className="flex gap-2">
                <button className="px-6 py-3 rounded-xl bg-[#0a0a0a]/80 border border-white/10 text-gray-400 hover:text-white hover:border-fuchsia-500/30 transition-all text-sm font-bold flex items-center gap-2">
                    <LuFilter size={16} /> Filters
                </button>
                <button className="px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white text-sm font-bold shadow-[0_0_15px_rgba(217,70,239,0.2)] hover:shadow-[0_0_25px_rgba(217,70,239,0.4)] active:scale-95 transition-all">
                    Search
                </button>
            </div>
        </div>

        {tasks.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="glass-card py-24 text-center border-dashed border-white/10"
          >
            <LuLayoutGrid className="mx-auto text-gray-800 mb-6" size={48} />
            <h3 className="text-xl font-bold text-white mb-2">No Active Missions</h3>
            <p className="text-gray-500">All tasks have been claimed. Check back shortly for new uploads.</p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {tasks.map((taskItem, index) => {
              const task = taskItem.task;
              return (
                <motion.div
                  key={taskItem._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.07 }}
                  className="group"
                >
                  <Link to={taskItem._id} className="block glass-card h-full border-white/5 hover:border-fuchsia-500/25 hover:bg-white/[0.04] transition-all group-hover:-translate-y-2 rounded-2xl overflow-hidden">
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={task?.task_image_url || "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?auto=format&fit=crop&q=80&w=800"}
                        alt=""
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] to-transparent"></div>
                      <div className="absolute bottom-4 left-4 flex items-center gap-2">
                        <img 
                          src={taskItem?.created_by?.photoURL} 
                          alt="" 
                          className="w-8 h-8 rounded-full border border-fuchsia-500/30"
                        />
                        <span className="text-xs font-bold text-white font-outfit truncate">{taskItem?.created_by?.displayName}</span>
                      </div>
                    </div>

                    <div className="p-6">
                      <div className="flex justify-between items-start gap-4 mb-3">
                        <h3 className="text-lg font-bold text-white font-outfit line-clamp-1 group-hover:text-earner-primary transition-colors">
                          {task?.task_title}
                        </h3>
                        <span className="flex-shrink-0 px-2 py-0.5 rounded bg-green-500/10 text-[10px] font-black text-green-400 uppercase tracking-widest border border-green-500/20">
                          {taskItem.status}
                        </span>
                      </div>
                      
                      <p className="text-sm text-gray-500 line-clamp-2 mb-6 font-medium leading-relaxed">
                        {task?.task_detail}
                      </p>

                      <div className="grid grid-cols-2 gap-y-4 pt-6 border-t border-white/5">
                        <div className="flex items-center gap-2">
                          <LuCoins className="text-cyan-400" size={16} />
                          <div>
                            <p className="text-[10px] font-bold text-gray-600 uppercase">Payout</p>
                            <p className="text-sm font-black text-white font-mono">{task?.payable_amount} Coins</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <LuUsers className="text-violet-400" size={16} />
                          <div>
                            <p className="text-[10px] font-bold text-gray-600 uppercase">Vacancy</p>
                            <p className="text-sm font-black text-white font-mono">{task?.required_workers}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <LuCalendar className="text-gray-600" size={16} />
                          <div>
                            <p className="text-[10px] font-bold text-gray-600 uppercase">Deadline</p>
                            <p className="text-sm font-bold text-gray-400">{new Date(task?.completion_date).toLocaleDateString()}</p>
                          </div>
                        </div>
                        <div className="flex items-end justify-end">
                            <span className="text-fuchsia-400 text-sm font-bold flex items-center gap-1 group-hover:gap-2 transition-all">
                                View Mission <LuArrowRight size={14} />
                            </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskList;
