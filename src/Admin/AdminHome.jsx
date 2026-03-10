import React, { useState, useEffect, useContext } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LuUsers, LuCoins, LuChartColumnBig, LuClock,
  LuTrendingUp, LuShieldCheck,
} from "react-icons/lu";
import { IoCheckmarkCircle } from "react-icons/io5";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement,
  LineElement, Title, Tooltip, Legend, Filler
} from "chart.js";
import useAxiosSecure from "../hooks/useAxiosSecure";
import { AuthContext } from "../providers/AuthProviders";
import Swal from "sweetalert2";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

const AdminHome = () => {
  const axiosSecure = useAxiosSecure();
  const { Quser } = useContext(AuthContext);
  const [users, setUsers] = useState([]);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalWorkers: 0, totalBuyers: 0, totalCoins: 0,
    totalPayments: 0, pendingWithdrawals: 0,
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("access-token");
        const [usersRes, paymentsRes] = await Promise.all([
          axiosSecure.get("/users", { headers: { Authorization: `Bearer ${token}` } }),
          axiosSecure.get("/checkout", { headers: { Authorization: `Bearer ${token}` } }),
        ]);

        const allUsers = usersRes.data || [];
        const allPayments = paymentsRes.data || [];
        setUsers(allUsers);
        setPayments(allPayments);

        setStats({
          totalWorkers: allUsers.filter(u => u.role === "Worker").length,
          totalBuyers: allUsers.filter(u => u.role === "Buyer").length,
          totalCoins: allUsers.reduce((s, u) => s + (u.balance || 0), 0),
          totalPayments: allPayments.reduce((s, p) => s + (p.price || 0), 0),
          pendingWithdrawals: allPayments.filter(p => p.status === "pending").length,
        });
      } catch (err) {
        console.error("Dashboard Data Error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [axiosSecure]);

  const handleStatus = async (id, status) => {
    try {
      const token = localStorage.getItem("access-token");
      await axiosSecure.patch(`/checkout/${id}`, { status }, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (status === "Approved") {
        const request = payments.find(p => p._id === id);
        if (request) {
          await axiosSecure.patch(`/users/${request.userId}`,
            { balance: request.coins },
            { headers: { Authorization: `Bearer ${token}` } }
          );
        }
      }

      setPayments(prev => prev.map(p => p._id === id ? { ...p, status } : p));
      setStats(prev => ({ ...prev, pendingWithdrawals: prev.pendingWithdrawals - 1 }));

      Swal.fire({
        title: "Updated!",
        text: `Request ${status.toLowerCase()} successfully.`,
        icon: "success",
        background: "#0a0a0a",
        color: "#fff",
        confirmButtonColor: "#9333ea",
      });
    } catch (err) {
      Swal.fire({ title: "Operation Failed", text: "Please try again.", icon: "error", background: "#0a0a0a", color: "#fff" });
    }
  };

  const chartData = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [{
      label: "Revenue",
      data: [120, 190, 300, 250, 400, 350, 450],
      borderColor: "#d946ef",
      backgroundColor: "rgba(217,70,239,0.08)",
      borderWidth: 2.5,
      tension: 0.45,
      fill: true,
      pointBackgroundColor: "#d946ef",
      pointBorderColor: "#0a0a0a",
      pointBorderWidth: 2,
      pointHoverRadius: 6,
    }],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: "#111",
        titleFont: { family: "Outfit" },
        bodyFont: { family: "Inter" },
        padding: 12,
        cornerRadius: 10,
        borderColor: "rgba(217,70,239,0.2)",
        borderWidth: 1,
      },
    },
    scales: {
      x: { grid: { display: false }, ticks: { color: "#4b5563", font: { size: 10 } } },
      y: { grid: { color: "rgba(255,255,255,0.04)" }, ticks: { color: "#4b5563", font: { size: 10 } } },
    },
  };

  const statCards = [
    { label: "Workers", value: stats.totalWorkers, icon: <LuUsers />, from: "from-violet-500", to: "to-fuchsia-500", glow: "shadow-fuchsia-500/20" },
    { label: "Buyers", value: stats.totalBuyers, icon: <LuUsers />, from: "from-emerald-500", to: "to-teal-500", glow: "shadow-emerald-500/20" },
    { label: "Coin Supply", value: `${stats.totalCoins} C`, icon: <LuCoins />, from: "from-amber-500", to: "to-orange-500", glow: "shadow-amber-500/20" },
    { label: "Gross Revenue", value: `$${stats.totalPayments.toFixed(2)}`, icon: <LuChartColumnBig />, from: "from-blue-500", to: "to-violet-500", glow: "shadow-blue-500/20" },
  ];

  return (
    <div className="min-h-screen pb-20 px-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pt-8">
        <div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-fuchsia-500/20 to-violet-500/20 border border-fuchsia-500/30 text-fuchsia-400 text-[10px] font-black uppercase tracking-widest mb-5 shadow-[0_0_15px_rgba(217,70,239,0.15)]"
          >
            <LuChartColumnBig size={12} /> System Overview
          </motion.div>
          <h1 className="text-4xl font-extrabold text-white font-outfit tracking-tight">
            Admin{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-fuchsia-400">
              Command Center
            </span>
          </h1>
        </div>
        <div className="flex items-center gap-3 glass-card px-5 py-3 border-white/5 bg-white/[0.02] rounded-2xl">
          <div className="text-right">
            <p className="text-[10px] font-black text-gray-600 uppercase tracking-widest">Active Session</p>
            <p className="text-sm font-bold text-white">{Quser?.displayName || "Administrator"}</p>
          </div>
          <div className="w-9 h-9 rounded-xl bg-fuchsia-500/15 flex items-center justify-center text-fuchsia-400">
            <LuShieldCheck size={18} />
          </div>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
        {statCards.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="glass-card p-6 border-white/5 bg-white/[0.02] relative overflow-hidden group hover:border-white/10 transition-all rounded-2xl"
          >
            <div className={`absolute top-0 right-0 w-28 h-28 bg-gradient-to-br ${stat.from} ${stat.to} opacity-8 blur-2xl group-hover:opacity-15 transition-opacity`} />
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] font-black text-gray-600 uppercase tracking-widest">{stat.label}</span>
                <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${stat.from} ${stat.to} flex items-center justify-center text-white text-base shadow-lg ${stat.glow}`}>
                  {stat.icon}
                </div>
              </div>
              <p className="text-3xl font-black text-white font-outfit">
                {loading ? <span className="opacity-30">···</span> : stat.value}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Chart + Service Health */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
        <div className="lg:col-span-2 glass-card p-8 border-white/5 bg-white/[0.02] rounded-2xl">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-base font-black text-white font-outfit">Revenue Analytics</h2>
              <p className="text-[10px] text-gray-600 uppercase tracking-widest font-bold mt-0.5">Weekly platform income</p>
            </div>
            <select className="bg-[#0a0a0a] border border-white/8 rounded-xl px-3 py-1.5 text-[10px] font-black text-gray-500 uppercase tracking-widest focus:outline-none focus:border-fuchsia-500/30 transition-all">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="h-[260px]">
            <Line data={chartData} options={chartOptions} />
          </div>
        </div>

        <div className="glass-card p-8 border-white/5 bg-white/[0.02] flex flex-col rounded-2xl">
          <h2 className="text-base font-black text-white font-outfit mb-6">Service Health</h2>
          <div className="space-y-5 flex-1">
            {[
              { label: "API Connectivity", status: "Operational", cls: "text-emerald-400" },
              { label: "Database Sync", status: "Optimal", cls: "text-emerald-400" },
              { label: "Stripe Gateway", status: "Active", cls: "text-emerald-400" },
              { label: "Background Jobs", status: "Processing", cls: "text-amber-400" },
            ].map((s, i) => (
              <div key={i} className="flex justify-between items-center py-3 border-b border-white/5">
                <span className="text-sm font-medium text-gray-500">{s.label}</span>
                <div className="flex items-center gap-2">
                  <div className={`w-1.5 h-1.5 rounded-full ${s.cls === "text-emerald-400" ? "bg-emerald-400" : "bg-amber-400"} shadow-md`} />
                  <span className={`text-[10px] font-black uppercase tracking-widest ${s.cls}`}>{s.status}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 p-4 rounded-2xl bg-fuchsia-500/5 border border-fuchsia-500/10">
            <p className="text-[10px] font-black text-fuchsia-400 uppercase tracking-widest mb-1">System Status</p>
            <p className="text-xs text-gray-500 font-medium">All systems within normal parameters.</p>
          </div>
        </div>
      </div>

      {/* Withdrawal Requests Table */}
      <div className="glass-card border-white/5 bg-white/[0.02] overflow-hidden rounded-2xl">
        <div className="p-7 border-b border-white/5 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-black text-white font-outfit">Withdrawal Requests</h2>
            <p className="text-[10px] text-gray-600 font-bold uppercase tracking-widest mt-0.5">
              {stats.pendingWithdrawals} pending settlements
            </p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-400">
            <LuClock size={18} />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/5 bg-white/[0.015]">
                <th className="px-8 py-5 text-[10px] font-black text-gray-600 uppercase tracking-widest">Account</th>
                <th className="px-8 py-5 text-[10px] font-black text-gray-600 uppercase tracking-widest">Amount</th>
                <th className="px-8 py-5 text-[10px] font-black text-gray-600 uppercase tracking-widest">Date</th>
                <th className="px-8 py-5 text-[10px] font-black text-gray-600 uppercase tracking-widest text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              <AnimatePresence>
                {payments.filter(p => p.status === "pending").map((request, index) => (
                  <motion.tr
                    key={request._id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="group hover:bg-white/[0.03] transition-all"
                  >
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-fuchsia-500/10 flex items-center justify-center text-fuchsia-400">
                          <LuUsers size={14} />
                        </div>
                        <span className="text-sm font-medium text-gray-400">{request.email}</span>
                      </div>
                    </td>
                    <td className="px-8 py-5">
                      <span className="text-sm font-black text-white font-mono">
                        {request.coins} <span className="text-[10px] text-gray-600 font-normal uppercase">Coins</span>
                      </span>
                    </td>
                    <td className="px-8 py-5">
                      <span className="text-sm text-gray-500 font-medium">
                        {new Date(request.createdat).toLocaleDateString()}
                      </span>
                    </td>
                    <td className="px-8 py-5 text-right">
                      <select
                        onChange={(e) => handleStatus(request._id, e.target.value)}
                        defaultValue="pending"
                        className="bg-[#0a0a0a] border border-white/10 rounded-xl px-3 py-2 text-[10px] font-black text-fuchsia-400 uppercase tracking-widest focus:outline-none hover:border-fuchsia-500/40 transition-all"
                      >
                        <option value="pending" disabled>Authorize</option>
                        <option value="Approved">Approve</option>
                        <option value="Declined">Decline</option>
                      </select>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>

          {stats.pendingWithdrawals === 0 && !loading && (
            <div className="py-20 text-center">
              <IoCheckmarkCircle className="mx-auto text-fuchsia-500/20 mb-4" size={48} />
              <p className="text-sm font-bold text-gray-600 uppercase tracking-widest">All Clear</p>
              <p className="text-xs text-gray-700 mt-1">No pending withdrawal requests.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminHome;
