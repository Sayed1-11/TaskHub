import React, { useContext, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AuthContext } from '../providers/AuthProviders';
import useAxiosSecure from '../hooks/useAxiosSecure';
import {
  LuHistory, LuSearch, LuDownload, LuArrowUpRight,
  LuCoins, LuFileText, LuWallet,
} from "react-icons/lu";
import { IoCheckmarkCircle } from "react-icons/io5";

const PaymentHistory = () => {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const { Quser } = useContext(AuthContext);
  const email = Quser?.email;
  const axiosSecure = useAxiosSecure();

  useEffect(() => {
    const fetchPayments = async () => {
      try {
        const token = localStorage.getItem("access-token");
        const response = await axiosSecure.get(`/checkout?email=${email}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setPayments(response.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchPayments();
  }, [email, axiosSecure]);

  const filtered = payments.filter(p =>
    p._id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-10 h-10 border-4 border-fuchsia-500 border-t-transparent rounded-full animate-spin" />
    </div>
  );

  return (
    <div className="min-h-screen pb-20 relative overflow-hidden selection:bg-fuchsia-500/30">
      {/* Ambient glows */}
      <div className="absolute top-0 right-0 w-[40%] h-[40%] bg-fuchsia-600/8 blur-[160px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[30%] h-[30%] bg-violet-600/6 blur-[140px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 pt-16 relative z-10">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-fuchsia-500/20 to-violet-500/20 border border-fuchsia-500/30 text-fuchsia-400 text-[10px] font-black uppercase tracking-widest mb-5 shadow-[0_0_15px_rgba(217,70,239,0.15)]"
            >
              <LuHistory size={12} /> Financial Audit
            </motion.div>
            <h1 className="text-4xl font-extrabold text-white font-outfit tracking-tight">
              Transaction{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-fuchsia-400">
                History
              </span>
            </h1>
            <p className="text-gray-500 font-medium mt-2">A complete record of all your coin purchases.</p>
          </div>
          <button className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white text-sm font-bold shadow-[0_0_20px_rgba(217,70,239,0.2)] hover:shadow-[0_0_30px_rgba(217,70,239,0.4)] transition-all">
            <LuDownload size={16} /> Export CSV
          </button>
        </div>

        {/* Search & Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-5 mb-8">
          <div className="lg:col-span-2 relative">
            <LuSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" size={15} />
            <input
              type="text"
              placeholder="Search by Transaction ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#0a0a0a] border border-white/8 rounded-2xl py-4 pl-11 pr-4 text-white placeholder:text-gray-700 focus:outline-none focus:border-fuchsia-500/50 focus:ring-1 focus:ring-fuchsia-500/30 transition-all text-sm font-mono"
            />
          </div>

          <div className="glass-card p-4 border-white/5 bg-white/[0.02] flex items-center justify-between rounded-2xl">
            <div>
              <p className="text-[10px] font-black text-gray-600 uppercase tracking-widest">Total Spent</p>
              <p className="text-lg font-black text-white font-mono mt-0.5">
                ${payments.reduce((acc, curr) => acc + curr.price, 0).toFixed(2)}
              </p>
            </div>
            <div className="w-10 h-10 rounded-lg bg-fuchsia-500/10 flex items-center justify-center text-fuchsia-400">
              <IoCheckmarkCircle size={20} />
            </div>
          </div>

          <div className="glass-card p-4 border-white/5 bg-white/[0.02] flex items-center justify-between rounded-2xl">
            <div>
              <p className="text-[10px] font-black text-gray-600 uppercase tracking-widest">Coins Acquired</p>
              <p className="text-lg font-black text-white font-mono mt-0.5">
                {payments.reduce((acc, curr) => acc + curr.coins, 0)}{" "}
                <span className="text-xs font-normal text-gray-600">C</span>
              </p>
            </div>
            <div className="w-10 h-10 rounded-lg bg-violet-500/10 flex items-center justify-center text-violet-400">
              <LuCoins size={20} />
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="glass-card border-white/5 bg-white/[0.02] overflow-hidden rounded-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/5 bg-white/[0.02]">
                  <th className="px-8 py-5 text-[10px] font-black text-gray-600 uppercase tracking-widest">Transaction ID</th>
                  <th className="px-8 py-5 text-[10px] font-black text-gray-600 uppercase tracking-widest">Coins</th>
                  <th className="px-8 py-5 text-[10px] font-black text-gray-600 uppercase tracking-widest">Amount Paid</th>
                  <th className="px-8 py-5 text-[10px] font-black text-gray-600 uppercase tracking-widest">Date</th>
                  <th className="px-8 py-5 text-[10px] font-black text-gray-600 uppercase tracking-widest text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                <AnimatePresence>
                  {filtered.map((payment, index) => (
                    <motion.tr
                      key={payment._id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.04 }}
                      className="group hover:bg-white/[0.03] transition-all"
                    >
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-3">
                          <div className="w-2 h-2 rounded-full bg-fuchsia-500 shadow-[0_0_8px_rgba(217,70,239,0.5)] shrink-0" />
                          <span className="text-sm font-mono text-gray-500 group-hover:text-white transition-colors">
                            {payment._id.toUpperCase()}
                          </span>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-2">
                          <LuCoins className="text-fuchsia-400" size={14} />
                          <span className="text-sm font-black text-white">
                            {payment.coins}{" "}
                            <span className="text-[10px] text-gray-600 font-normal uppercase">Coins</span>
                          </span>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <span className="text-sm font-black text-violet-400 font-mono">
                          ${payment.price.toFixed(2)}{" "}
                          <span className="text-[10px] text-gray-600 font-normal uppercase opacity-70">{payment.currency}</span>
                        </span>
                      </td>
                      <td className="px-8 py-6">
                        <p className="text-sm text-gray-500 font-medium">
                          {payment.createdat ? new Date(payment.createdat).toLocaleDateString() : 'N/A'}
                          <span className="block text-[10px] text-gray-700 uppercase tracking-tight mt-1">
                            {payment.createdat
                              ? new Date(payment.createdat).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                              : ''}
                          </span>
                        </p>
                      </td>
                      <td className="px-8 py-6 text-right">
                        <button className="p-2 rounded-lg bg-white/5 border border-transparent text-gray-600 hover:text-fuchsia-400 hover:bg-fuchsia-500/10 hover:border-fuchsia-500/20 transition-all">
                          <LuArrowUpRight size={16} />
                        </button>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
          </div>

          {filtered.length === 0 && !loading && (
            <div className="py-24 text-center">
              <LuFileText className="mx-auto text-gray-800 mb-6" size={48} />
              <h3 className="text-lg font-bold text-gray-500 font-outfit">No transactions yet</h3>
              <p className="text-sm text-gray-600 mt-2">
                Your purchase history will appear here once you buy coins.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PaymentHistory;
