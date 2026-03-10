import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { LuSearch, LuFilter, LuArrowUpDown, LuTrash2, LuEye, LuClipboardList, LuPlus, LuCoins, LuUsers, LuCalendar } from 'react-icons/lu';
import axios from 'axios';
import Swal from 'sweetalert2';
import { AuthContext } from '../providers/AuthProviders';

const MyTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [sortConfig, setSortConfig] = useState({ key: 'createdAt', direction: 'desc' });

  const { Quser } = useContext(AuthContext);
  const email = Quser?.email;

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        if (!email) return;
        const response = await axios.get(`https://taskhubserverside.onrender.com/tasks?email=${email}`);
        setTasks(response.data);
        setLoading(false);
      } catch (error) {
        Swal.fire({ title: 'Error!', text: 'Failed to load tasks', icon: 'error', background: '#0a0a0a', color: '#fff', confirmButtonColor: '#9333ea' });
        setLoading(false);
      }
    };
    fetchTasks();
  }, [email]);

  const handleDelete = async (taskId) => {
    const result = await Swal.fire({
      title: 'Delete Mission?', text: "This action cannot be undone.", icon: 'warning',
      showCancelButton: true, confirmButtonColor: '#ef4444', cancelButtonColor: '#6b7280',
      confirmButtonText: 'Delete', background: '#0a0a0a', color: '#fff'
    });
    if (result.isConfirmed) {
      try {
        await axios.delete(`https://taskhubserverside.onrender.com/tasks/${taskId}`);
        setTasks(tasks.filter(task => task._id !== taskId));
        Swal.fire({ title: 'Deleted!', icon: 'success', background: '#0a0a0a', color: '#fff', showConfirmButton: false, timer: 1500 });
      } catch {
        Swal.fire({ title: 'Error!', text: 'Failed to delete task.', icon: 'error', background: '#0a0a0a', color: '#fff' });
      }
    }
  };

  const filteredTasks = tasks.filter(task => {
    const title = task?.task?.task_title || task?.task_title || "";
    const detail = task?.task?.task_detail || task?.task_detail || "";
    const matchesSearch = title.toLowerCase().includes(searchTerm.toLowerCase()) || detail.toLowerCase().includes(searchTerm.toLowerCase());
    const completionDate = task?.task?.completion_date || task?.completion_date;
    const matchesStatus = filterStatus === 'all'
      || (filterStatus === 'active' && new Date(completionDate) > new Date())
      || (filterStatus === 'completed' && new Date(completionDate) <= new Date());
    return matchesSearch && matchesStatus;
  });

  const sortedTasks = [...filteredTasks].sort((a, b) => {
    if (a[sortConfig.key] < b[sortConfig.key]) return sortConfig.direction === 'asc' ? -1 : 1;
    if (a[sortConfig.key] > b[sortConfig.key]) return sortConfig.direction === 'asc' ? 1 : -1;
    return 0;
  });

  const getRemainingTime = (completionDate) => {
    const diff = new Date(completionDate) - new Date();
    if (diff <= 0) return { label: 'Expired', cls: 'text-red-400 bg-red-500/10 border-red-500/20' };
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const isUrgent = days < 3;
    return { label: `${days}d ${hours}h`, cls: isUrgent ? 'text-amber-400 bg-amber-500/10 border-amber-500/20' : 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' };
  };

  const selectCls = "w-full px-4 py-3 bg-white/[0.03] border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-fuchsia-500/50 transition-all appearance-none font-medium";

  return (
    <div className="min-h-screen pb-20 selection:bg-fuchsia-500/30">
      <div className="absolute top-0 left-0 w-[40%] h-[40%] bg-violet-600/6 blur-[160px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 pt-16 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-fuchsia-500/20 to-violet-500/20 border border-fuchsia-500/30 text-fuchsia-400 text-[10px] font-black uppercase tracking-widest mb-5 shadow-[0_0_15px_rgba(217,70,239,0.15)]">
              <LuClipboardList size={12} /> Mission Log
            </div>
            <h1 className="text-4xl font-extrabold font-outfit text-white mb-2">
              My <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-fuchsia-400">Tasks</span>
            </h1>
            <p className="text-gray-500 font-medium">Manage all the missions you've deployed.</p>
          </div>
          <Link to="/addtask"
            className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-bold shadow-[0_0_20px_rgba(217,70,239,0.2)] hover:shadow-[0_0_30px_rgba(217,70,239,0.4)] transition-all"
          >
            <LuPlus size={18} /> New Mission
          </Link>
        </div>

        {/* Filter Bar */}
        <div className="glass-card p-5 border-white/5 bg-white/[0.02] rounded-2xl mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <LuSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" size={15} />
              <input type="text" placeholder="Search missions..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-white/[0.03] border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-fuchsia-500/50 transition-all placeholder:text-gray-700 font-medium" />
            </div>
            <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className={selectCls}>
              <option value="all" className="bg-[#0a0a0a]">All Missions</option>
              <option value="active" className="bg-[#0a0a0a]">Active</option>
              <option value="completed" className="bg-[#0a0a0a]">Completed</option>
            </select>
            <select value={`${sortConfig.key}-${sortConfig.direction}`}
              onChange={(e) => { const [key, direction] = e.target.value.split('-'); setSortConfig({ key, direction }); }}
              className={selectCls}>
              <option value="createdAt-desc" className="bg-[#0a0a0a]">Newest First</option>
              <option value="createdAt-asc" className="bg-[#0a0a0a]">Oldest First</option>
              <option value="completion_date-asc" className="bg-[#0a0a0a]">Deadline (Soonest)</option>
              <option value="payable_amount-desc" className="bg-[#0a0a0a]">Highest Pay</option>
            </select>
          </div>
        </div>

        {/* Content */}
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="w-12 h-12 border-4 border-fuchsia-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : sortedTasks.length === 0 ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="glass-card py-20 text-center border-dashed border-white/10 rounded-2xl">
            <LuClipboardList size={48} className="mx-auto text-gray-700 mb-6" />
            <h3 className="text-xl font-bold text-white mb-2 font-outfit">No missions found</h3>
            <p className="text-gray-500 mb-8 text-sm">You haven't created any tasks yet or no tasks match your filters.</p>
            <Link to="/addtask" className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-bold rounded-xl transition-all shadow-[0_0_15px_rgba(217,70,239,0.2)]">
              <LuPlus /> Deploy First Mission
            </Link>
          </motion.div>
        ) : (
          <>
            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              {[
                { label: 'Total Missions', value: tasks.length, color: 'bg-violet-500/10 text-violet-400 border-violet-500/20' },
                { label: 'Active', value: tasks.filter(t => new Date(t?.task?.completion_date || t?.completion_date) > new Date()).length, color: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' },
                { label: 'Total Escrowed', value: `${tasks.reduce((s, t) => s + (t.amount || 0), 0)} C`, color: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20' },
              ].map(({ label, value, color }, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                  className={`glass-card p-5 rounded-2xl border flex items-center justify-between ${color}`}>
                  <p className="text-[10px] font-black uppercase tracking-widest opacity-70">{label}</p>
                  <p className="text-2xl font-black font-outfit">{value}</p>
                </motion.div>
              ))}
            </div>

            {/* Table */}
            <div className="glass-card border-white/5 bg-white/[0.02] overflow-hidden rounded-2xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-white/5 bg-white/[0.02]">
                      <th className="px-6 py-4 text-[10px] font-black text-gray-600 uppercase tracking-widest">Mission</th>
                      <th className="px-6 py-4 text-[10px] font-black text-gray-600 uppercase tracking-widest text-center">Workers</th>
                      <th className="px-6 py-4 text-[10px] font-black text-gray-600 uppercase tracking-widest text-center">Payout</th>
                      <th className="px-6 py-4 text-[10px] font-black text-gray-600 uppercase tracking-widest text-center">Deadline</th>
                      <th className="px-6 py-4 text-[10px] font-black text-gray-600 uppercase tracking-widest text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    <AnimatePresence>
                      {sortedTasks.map((task, idx) => {
                        const t = task?.task || task;
                        const remaining = getRemainingTime(t.completion_date);
                        return (
                          <motion.tr key={task._id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: idx * 0.04 }}
                            className="group hover:bg-white/[0.03] transition-colors">
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-4">
                                <img src={t.task_image_url || 'https://images.unsplash.com/photo-1484417824417-c548646e7f1e?q=80&w=100'}
                                  alt={t.task_title} className="w-12 h-12 object-cover rounded-xl border border-white/10" />
                                <div>
                                  <p className="font-bold text-white font-outfit truncate max-w-[200px]">{t.task_title}</p>
                                  <p className="text-xs text-gray-600 truncate max-w-[200px]">{t.task_detail}</p>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4 text-center">
                              <span className="inline-flex items-center gap-1.5 text-violet-400 font-bold text-sm">
                                <LuUsers size={13} /> {t.required_workers}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-center">
                              <span className="inline-flex items-center gap-1.5 text-cyan-400 font-black font-mono text-sm">
                                <LuCoins size={13} /> {t.payable_amount}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-center">
                              <span className={`inline-flex px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest border ${remaining.cls}`}>
                                {remaining.label}
                              </span>
                              <p className="text-[10px] text-gray-700 mt-1">{new Date(t.completion_date).toLocaleDateString()}</p>
                            </td>
                            <td className="px-6 py-4 text-right">
                              <div className="flex items-center justify-end gap-2">
                                <Link to={`/tasklist/${task._id}`} className="p-2 rounded-lg bg-white/5 text-gray-500 hover:text-violet-400 hover:bg-violet-500/10 transition-all border border-transparent hover:border-violet-500/20" title="View">
                                  <LuEye size={16} />
                                </Link>
                                <button onClick={() => handleDelete(task._id)} className="p-2 rounded-lg bg-white/5 text-gray-500 hover:text-red-400 hover:bg-red-500/10 transition-all border border-transparent hover:border-red-500/20" title="Delete">
                                  <LuTrash2 size={16} />
                                </button>
                              </div>
                            </td>
                          </motion.tr>
                        );
                      })}
                    </AnimatePresence>
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default MyTasks;