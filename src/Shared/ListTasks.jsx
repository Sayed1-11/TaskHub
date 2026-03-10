import React from "react";
import { motion } from "framer-motion";
import {
  LuClipboardList, LuCalendar, LuUser, LuCoins,
  LuArrowRight, LuFilter, LuSearch, LuUsers
} from "react-icons/lu";
import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../hooks/useAxiosSecure";
import { Link } from "react-router-dom";

const ListTasks = () => {
  const axiosSecure = useAxiosSecure();
  const token = localStorage.getItem("access-token");

  const { data: tasks, isLoading, isError } = useQuery({
    queryKey: ["tasks"],
    queryFn: async () => {
      const response = await axiosSecure.get("/tasks", {
        headers: { Authorization: `Bearer ${token}` },
      });
      return response.data;
    },
    staleTime: 5 * 60 * 1000,
  });

  if (isLoading) {
    return (
      <section className="min-h-[400px] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-fuchsia-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-gray-400 font-medium animate-pulse text-sm uppercase tracking-widest">Loading opportunities...</p>
        </div>
      </section>
    );
  }

  if (isError) {
    return (
      <section className="py-20 text-center">
        <div className="max-w-md mx-auto p-8 glass-card rounded-3xl border border-red-500/10">
          <h2 className="text-xl font-bold text-red-400 mb-4 font-outfit">Connection Issue</h2>
          <p className="text-gray-400 mb-6">We couldn't reach the server to fetch tasks.</p>
          <button onClick={() => window.location.reload()} className="px-6 py-2 rounded-xl bg-white/10 text-white font-bold hover:bg-white/20 transition-all">
            Retry Connection
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-[45%] h-[45%] bg-violet-600/8 blur-[160px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
          <div className="max-w-xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-fuchsia-500/20 to-violet-500/20 border border-fuchsia-500/30 text-fuchsia-400 text-[10px] font-black uppercase tracking-widest mb-5 shadow-[0_0_15px_rgba(217,70,239,0.15)]"
            >
              <LuClipboardList size={12} /> Open Work
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-extrabold font-outfit text-white mb-4"
            >
              Explore <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-fuchsia-400">Tasks</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-gray-400 font-medium"
            >
              Dozens of hand-picked opportunities waiting for your expertise. Choose a task and start earning coins instantly.
            </motion.p>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <LuSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
              <input
                type="text"
                placeholder="Search tasks..."
                className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-white focus:outline-none focus:border-fuchsia-500/50 focus:ring-1 focus:ring-fuchsia-500/50 transition-all"
              />
            </div>
            <button className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10 text-gray-400 hover:text-fuchsia-400 hover:border-fuchsia-500/20 transition-all">
              <LuFilter size={20} />
            </button>
          </div>
        </div>

        {/* Tasks Grid */}
        {tasks?.length === 0 ? (
          <div className="py-20 text-center glass-card rounded-3xl border border-dashed border-white/10">
            <LuClipboardList size={48} className="mx-auto text-gray-600 mb-4" />
            <p className="text-gray-400 font-medium">No tasks available at the moment. Check back soon!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {tasks?.map((task, index) => (
              <motion.div
                key={task._id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="glass-card group overflow-hidden flex flex-col h-full rounded-2xl border-white/5 hover:border-fuchsia-500/20 transition-all"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={task.task?.task_image_url || "https://images.unsplash.com/photo-1484417824417-c548646e7f1e?q=80&w=2070&auto=format&fit=crop"}
                    alt={task.task?.task_title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-80" />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-lg bg-emerald-500/20 backdrop-blur-md border border-emerald-500/30 text-emerald-400 text-[10px] font-black uppercase tracking-widest">
                      Available
                    </span>
                  </div>
                  <div className="absolute bottom-4 right-4 bg-white/10 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-xl flex items-center gap-1.5 text-white font-black font-mono">
                    <LuCoins className="text-cyan-400" size={15} />
                    <span>{task.task?.payable_amount}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1 bg-white/[0.01]">
                  <h3 className="text-lg font-bold text-white mb-2 font-outfit line-clamp-1">{task.task?.task_title}</h3>
                  <p className="text-sm text-gray-500 mb-5 line-clamp-2 leading-relaxed">{task.task?.task_detail}</p>

                  <div className="space-y-2.5 mb-6 pt-4 border-t border-white/5">
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span className="text-gray-600 flex items-center gap-1.5"><LuUser size={12} /> Posted By</span>
                      <span className="text-gray-300 truncate max-w-[150px]">{task?.created_by?.displayName}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span className="text-gray-600 flex items-center gap-1.5"><LuUsers size={12} /> Positions</span>
                      <span className="text-gray-300">{task.task?.required_workers} Left</span>
                    </div>
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span className="text-gray-600 flex items-center gap-1.5"><LuCalendar size={12} /> Deadline</span>
                      <span className="text-gray-300">{new Date(task.task?.completion_date).toLocaleDateString()}</span>
                    </div>
                  </div>

                  <Link to={`/tasklist/${task?._id}`} className="mt-auto">
                    <button className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-bold shadow-[0_0_15px_rgba(217,70,239,0.2)] hover:shadow-[0_0_25px_rgba(217,70,239,0.4)] group/btn transition-all relative overflow-hidden">
                      <div className="absolute inset-0 bg-white/10 translate-y-[100%] group-hover/btn:translate-y-0 transition-transform duration-300" />
                      <span className="relative flex items-center gap-2">
                        Work Now <LuArrowRight className="group-hover/btn:translate-x-1 transition-transform" />
                      </span>
                    </button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default ListTasks;
