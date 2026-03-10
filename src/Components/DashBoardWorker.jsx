import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../providers/AuthProviders';
import useAxiosSecure from '../hooks/useAxiosSecure';
import { motion } from 'framer-motion';
import { LuLayoutDashboard, LuClock, LuCoins, LuHash, LuUser, LuCalendar } from 'react-icons/lu';
import { IoCheckmarkCircle } from "react-icons/io5";

const DashBoardWorker = () => {
  const [totalSubmissions, setTotalSubmissions] = useState(0);
  const [pendingSubmissions, setPendingSubmissions] = useState(0);
  const [totalEarnings, setTotalEarnings] = useState(0);
  const [approvedSubmissions, setApprovedSubmissions] = useState([]);
  const [pendingSubmissionsList, setPendingSubmissionsList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('approved');

  const { Quser } = useContext(AuthContext);
  const token = localStorage.getItem("access-token");
  const axiosSecure = useAxiosSecure();

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        if (!Quser?.email) return;
        setLoading(true);
        const response = await axiosSecure.get(`/submissions?worker_email=${Quser.email}`, {
          headers: { authorization: `Bearer ${token}` },
        });

        const data = response.data.result;
        const total = data.length;
        const pending = data.filter(sub => sub.submissionData.status === 'pending').length;
        const earnings = data
          .filter(sub => sub.submissionData.status === 'approved')
          .reduce((sum, sub) => sum + (sub.submissionData.payable_amount || 0), 0);

        const approved = data.filter(sub => sub.submissionData.status === 'approved');
        const pendingList = data.filter(sub => sub.submissionData.status === 'pending');

        setTotalSubmissions(total);
        setPendingSubmissions(pending);
        setTotalEarnings(earnings);
        setApprovedSubmissions(approved);
        setPendingSubmissionsList(pendingList);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, [Quser?.email, axiosSecure, token]);

  if (loading) return (
    <div className="min-h-[400px] flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-fuchsia-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-gray-400 font-medium animate-pulse text-sm uppercase tracking-widest">Hydrating Dashboard...</p>
      </div>
    </div>
  );

  if (error) return (
    <div className="min-h-[400px] flex items-center justify-center px-6">
      <div className="glass-card p-8 border-red-500/20 max-w-md text-center rounded-3xl">
        <h2 className="text-xl font-bold text-red-400 mb-2 font-outfit">Sync Failed</h2>
        <p className="text-gray-400 text-sm mb-6">{error}</p>
        <button onClick={() => window.location.reload()} className="px-6 py-2 rounded-xl bg-white/10 text-white font-bold hover:bg-white/20 transition-all">
          Retry Sync
        </button>
      </div>
    </div>
  );

  const stats = [
    { label: 'Total Tasks', value: totalSubmissions, icon: <LuHash />, color: 'bg-violet-500/10 text-violet-400 border border-violet-500/20', glow: 'shadow-[0_0_20px_rgba(139,92,246,0.1)]' },
    { label: 'Awaiting Review', value: pendingSubmissions, icon: <LuClock />, color: 'bg-amber-500/10 text-amber-400 border border-amber-500/20', glow: '' },
    { label: 'Total Revenue', value: `${totalEarnings.toLocaleString()} Coins`, icon: <LuCoins />, color: 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20', glow: 'shadow-[0_0_20px_rgba(6,182,212,0.1)]' }
  ];

  return (
    <div className="min-h-screen pb-20 selection:bg-fuchsia-500/30 selection:text-fuchsia-100">
      {/* Page Header */}
      <div className="py-16 border-b border-white/5">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-fuchsia-500/20 to-violet-500/20 border border-fuchsia-500/30 text-fuchsia-400 text-[10px] font-black uppercase tracking-widest mb-5 shadow-[0_0_15px_rgba(217,70,239,0.15)]"
              >
                <LuLayoutDashboard size={12} /> Worker Console
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-3xl md:text-4xl font-extrabold font-outfit text-white mb-2"
              >
                Welcome back, <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-fuchsia-400">{Quser?.displayName?.split(' ')[0] || 'Earner'}</span>
              </motion.h1>
              <p className="text-gray-500 font-medium">Here is an overview of your recent activity and earnings.</p>
            </div>
            <motion.button
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-bold shadow-[0_0_20px_rgba(217,70,239,0.2)] hover:shadow-[0_0_30px_rgba(217,70,239,0.4)] transition-all"
            >
              Explore New Tasks
            </motion.button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 -mt-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className={`glass-card p-6 border-white/5 bg-white/[0.02] flex items-center justify-between rounded-2xl ${stat.glow}`}
            >
              <div>
                <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">{stat.label}</p>
                <p className="text-2xl font-black text-white font-outfit tracking-tight">{stat.value}</p>
              </div>
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl ${stat.color}`}>
                {stat.icon}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Submissions Section */}
        <div className="glass-card border-white/5 bg-white/[0.02] overflow-hidden rounded-2xl">
          <div className="px-8 pt-8 flex flex-col sm:flex-row items-center justify-between gap-6 border-b border-white/5 pb-8">
            <h2 className="text-xl font-bold text-white font-outfit flex items-center gap-3">
              <IoCheckmarkCircle className="text-fuchsia-400" /> Application History
            </h2>
            <div className="flex bg-[#0a0a0a]/50 p-1.5 rounded-xl border border-white/5">
              <button
                onClick={() => setActiveTab('approved')}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${activeTab === 'approved' ? 'bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-[0_0_10px_rgba(217,70,239,0.3)]' : 'text-gray-500 hover:text-gray-300'}`}
              >
                Approved ({approvedSubmissions.length})
              </button>
              <button
                onClick={() => setActiveTab('pending')}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${activeTab === 'pending' ? 'bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-[0_0_10px_rgba(217,70,239,0.3)]' : 'text-gray-500 hover:text-gray-300'}`}
              >
                Pending ({pendingSubmissionsList.length})
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-white/5 bg-white/5">
                  <th className="px-8 py-4 text-xs font-bold text-gray-500 uppercase tracking-widest">Task Details</th>
                  <th className="px-8 py-4 text-xs font-bold text-gray-500 uppercase tracking-widest">Revenue</th>
                  <th className="px-8 py-4 text-xs font-bold text-gray-500 uppercase tracking-widest">Company</th>
                  <th className="px-8 py-4 text-xs font-bold text-gray-500 uppercase tracking-widest">Status</th>
                  <th className="px-8 py-4 text-xs font-bold text-gray-500 uppercase tracking-widest text-right">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {(activeTab === 'approved' ? approvedSubmissions : pendingSubmissionsList).map((sub, idx) => (
                  <motion.tr
                    key={sub._id || sub.submissionData._id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: idx * 0.05 }}
                    className="group hover:bg-white/5 transition-colors"
                  >
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-fuchsia-500/10 flex items-center justify-center text-fuchsia-400 border border-fuchsia-500/20">
                          <LuLayoutDashboard size={18} />
                        </div>
                        <span className="text-sm font-bold text-white font-outfit truncate max-w-[200px]">
                          {sub.submissionData.task_title}
                        </span>
                      </div>
                    </td>
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-1.5 text-cyan-400 font-black font-mono">
                        <LuCoins size={14} />
                        <span>{sub.submissionData.payable_amount}</span>
                      </div>
                    </td>
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-2 text-xs font-bold text-gray-400">
                        <LuUser size={14} />
                        <span>{sub.submissionData.Buyer_name}</span>
                      </div>
                    </td>
                    <td className="px-8 py-5">
                      <span className={`px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest ${sub.submissionData.status === 'approved' ? 'bg-green-500/20 text-green-400' : 'bg-amber-500/20 text-amber-400'
                        }`}>
                        {sub.submissionData.status}
                      </span>
                    </td>
                    <td className="px-8 py-5 text-right">
                      <div className="flex items-center justify-end gap-2 text-xs font-bold text-gray-500">
                        <LuCalendar size={14} />
                        <span>{new Date(sub.submissionData.current_date).toLocaleDateString()}</span>
                      </div>
                    </td>
                  </motion.tr>
                ))}
                {(activeTab === 'approved' ? approvedSubmissions : pendingSubmissionsList).length === 0 && (
                  <tr>
                    <td colSpan="5" className="px-8 py-20 text-center">
                      <LuClock className="mx-auto text-gray-700 mb-4" size={40} />
                      <p className="text-gray-500 font-bold uppercase tracking-widest text-xs">No records found for this category</p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashBoardWorker;
