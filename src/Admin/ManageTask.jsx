import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LuTrash2, LuCircleAlert, LuSearch, LuCalendar, LuUser, LuLayers, LuCoins } from "react-icons/lu";
import useAxiosSecure from '../hooks/useAxiosSecure';
import Swal from 'sweetalert2';

const ManageTask = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const axiosSecure = useAxiosSecure();

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const token = localStorage.getItem("access-token");
        const res = await axiosSecure.get(`/tasks`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setTasks(res.data || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchTasks();
  }, [axiosSecure]);

  const handleDeleteTask = async (taskId) => {
    const result = await Swal.fire({
      title: "Delete Task?",
      text: "This will permanently remove the task from the registry.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ef4444",
      cancelButtonColor: "#374151",
      confirmButtonText: "Delete",
      background: "#0a0a0a",
      color: "#fff",
    });

    if (result.isConfirmed) {
      try {
        const token = localStorage.getItem("access-token");
        await axiosSecure.delete(`/tasks/${taskId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        Swal.fire({ title: "Deleted!", icon: "success", timer: 1500, showConfirmButton: false, background: "#0a0a0a", color: "#fff" });
        setTasks(prev => prev.filter(task => task._id !== taskId));
      } catch (err) {
        Swal.fire({ title: "Error", text: "Failed to delete task.", icon: "error", background: "#0a0a0a", color: "#fff" });
      }
    }
  };

  const getStatusStyle = (status) => {
    switch (status?.toLowerCase()) {
      case 'completed': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'in progress': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'pending':return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      default: return 'bg-fuchsia-500/10 text-fuchsia-400 border-fuchsia-500/20';
    }
  };

  const filtered = tasks.filter(task => {
    const title = task?.task?.task_title || task?.task_title || '';
    return title.toLowerCase().includes(searchTerm.toLowerCase());
  });

  return (
    <div className="min-h-screen pb-20 px-8 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[40%] h-[40%] bg-fuchsia-600/6 blur-[160px] rounded-full pointer-events-none" />

      <div className="relative z-10 pt-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-fuchsia-500/20 to-violet-500/20 border border-fuchsia-500/30 text-fuchsia-400 text-[10px] font-black uppercase tracking-widest mb-5 shadow-[0_0_15px_rgba(217,70,239,0.15)]"
            >
              <LuLayers size={12} /> Task Registry
            </motion.div>
            <h1 className="text-4xl font-extrabold text-white font-outfit tracking-tight">
              Manage{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-fuchsia-400">
                Active Tasks
              </span>
            </h1>
          </div>
          <div className="relative">
            <LuSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" size={15} />
            <input
              type="text"
              placeholder="Search tasks..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-64 bg-[#0a0a0a] border border-white/8 rounded-2xl py-3 pl-11 pr-4 text-sm text-white focus:outline-none focus:border-fuchsia-500/50 focus:ring-1 focus:ring-fuchsia-500/30 transition-all placeholder:text-gray-700"
            />
          </div>
        </div>

        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl flex items-center gap-3 text-red-400 text-sm font-medium"
          >
            <LuCircleAlert /> <span>Error: {error}</span>
          </motion.div>
        )}

        <div className="glass-card border-white/5 bg-white/[0.02] overflow-hidden rounded-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-white/5 bg-white/[0.015]">
                  <th className="px-8 py-5 text-[10px] font-black text-gray-600 uppercase tracking-widest">Task</th>
                  <th className="px-8 py-5 text-[10px] font-black text-gray-600 uppercase tracking-widest">Creator</th>
                  <th className="px-8 py-5 text-[10px] font-black text-gray-600 uppercase tracking-widest text-center">Payout</th>
                  <th className="px-8 py-5 text-[10px] font-black text-gray-600 uppercase tracking-widest text-center">Deadline</th>
                  <th className="px-8 py-5 text-[10px] font-black text-gray-600 uppercase tracking-widest text-center">Status</th>
                  <th className="px-8 py-5 text-[10px] font-black text-gray-600 uppercase tracking-widest text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {loading ? (
                  <tr>
                    <td colSpan="6" className="py-20 text-center">
                      <div className="w-8 h-8 border-4 border-fuchsia-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                      <p className="text-xs font-black text-gray-600 uppercase tracking-widest">Loading tasks...</p>
                    </td>
                  </tr>
                ) : (
                  <AnimatePresence>
                    {filtered.map((task, index) => (
                      <motion.tr
                        key={task._id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.04 }}
                        className="group hover:bg-white/[0.03] transition-all"
                      >
                        <td className="px-8 py-5">
                          <div>
                            <h3 className="text-sm font-bold text-white group-hover:text-fuchsia-400 transition-colors">
                              {task.task?.task_title || task.task_title}
                            </h3>
                            <p className="text-xs text-gray-600 line-clamp-1 mt-0.5 font-medium">
                              {task.task?.task_detail || task.task_detail}
                            </p>
                          </div>
                        </td>
                        <td className="px-8 py-5">
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-full bg-violet-500/15 flex items-center justify-center text-violet-400">
                              <LuUser size={12} />
                            </div>
                            <span className="text-xs font-medium text-gray-500">
                              {task.created_by?.displayName || task.task?.created_by?.displayName || "Unknown"}
                            </span>
                          </div>
                        </td>
                        <td className="px-8 py-5 text-center">
                          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-cyan-500/10 text-cyan-400 font-mono text-xs font-black border border-cyan-500/20">
                            <LuCoins size={12} /> {task.amount}
                          </div>
                        </td>
                        <td className="px-8 py-5 text-center">
                          <div className="flex items-center justify-center gap-1.5 text-gray-500 text-xs font-medium">
                            <LuCalendar size={13} className="opacity-50" />
                            {task.task?.completion_date || task.completion_date}
                          </div>
                        </td>
                        <td className="px-8 py-5 text-center">
                          <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider border ${getStatusStyle(task.task?.status || task.status)}`}>
                            {task.task?.status || task.status || "active"}
                          </span>
                        </td>
                        <td className="px-8 py-5 text-right">
                          <button
                            onClick={() => handleDeleteTask(task._id)}
                            className="p-2.5 rounded-xl bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white transition-all hover:shadow-lg hover:shadow-red-500/20"
                          >
                            <LuTrash2 size={15} />
                          </button>
                        </td>
                      </motion.tr>
                    ))}
                  </AnimatePresence>
                )}
              </tbody>
            </table>

            {!loading && filtered.length === 0 && (
              <div className="py-24 text-center">
                <div className="w-16 h-16 rounded-3xl bg-white/[0.03] border border-white/5 flex items-center justify-center text-gray-700 mx-auto mb-6">
                  <LuLayers size={30} />
                </div>
                <h3 className="text-lg font-bold text-gray-500 font-outfit">No tasks found</h3>
                <p className="text-sm text-gray-600 mt-2">No tasks match your current search.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManageTask;