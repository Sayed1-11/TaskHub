import React, { useContext, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../providers/AuthProviders";
import useAxiosSecure from "../hooks/useAxiosSecure";
import {
  LuCirclePlus, LuWallet, LuBriefcase, LuUsers, LuCoins,
  LuCalendar, LuImage, LuFileText, LuArrowRight, LuCircleAlert,
} from "react-icons/lu";

const inputCls = "w-full bg-[#0a0a0a] border border-white/8 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-fuchsia-500/50 focus:ring-1 focus:ring-fuchsia-500/30 transition-all font-medium placeholder:text-gray-700";
const labelCls = "text-[10px] font-black text-gray-600 uppercase tracking-widest flex items-center gap-2 mb-2";

const AddTask = () => {
  const navigate = useNavigate();
  const { Quser } = useContext(AuthContext);
  const token = localStorage.getItem("access-token");
  const axiosSecure = useAxiosSecure();

  const [taskData, setTaskData] = useState({
    task_title: "", task_detail: "", required_workers: 1,
    payable_amount: 1, completion_date: "", submission_info: "", task_image_url: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [userBalance, setUserBalance] = useState(0);
  const [totalCost, setTotalCost] = useState(0);
  const [balanceError, setBalanceError] = useState("");

  useEffect(() => {
    const cost = taskData.payable_amount * taskData.required_workers;
    setTotalCost(cost);
    setBalanceError(cost > userBalance ? `Insufficient funds: Need ${cost - userBalance} more coins.` : "");
  }, [taskData.payable_amount, taskData.required_workers, userBalance]);

  useEffect(() => {
    if (Quser?.email) {
      axiosSecure.get(`/users?email=${Quser.email}`, { headers: { authorization: `Bearer ${token}` } })
        .then((res) => setUserBalance(res.data?.balance || 0))
        .catch(console.error);
    }
  }, [Quser, axiosSecure, token]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTaskData((prev) => ({
      ...prev,
      [name]: ["required_workers", "payable_amount"].includes(name) ? parseFloat(value) || 0 : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (totalCost > userBalance) return;
    setIsSubmitting(true);
    try {
      if (new Date(taskData.completion_date) < new Date()) throw new Error("Deadline must be in the future");
      await axiosSecure.post("/tasks", {
        task: taskData, userId: Quser.uid, amount: totalCost,
        created_by: { uid: Quser.uid, displayName: Quser.displayName || "Anonymous", email: Quser.email, photoURL: Quser.photoURL || "" },
        created_at: new Date().toISOString(), status: "active",
      }, { headers: { authorization: `Bearer ${token}` } });

      await axiosSecure.patch(`/users?email=${Quser.email}`, { balance: userBalance - totalCost }, { headers: { authorization: `Bearer ${token}` } });

      Swal.fire({ title: "Mission Deployed!", text: `${totalCost} coins escrowed for this task.`, icon: "success", background: "#0a0a0a", color: "#fff", confirmButtonColor: "#9333ea" });
      navigate("/mytasks");
    } catch (error) {
      Swal.fire({ title: "Deployment Failed", text: error.message, icon: "error", background: "#0a0a0a", color: "#fff", confirmButtonColor: "#9333ea" });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!Quser) return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="glass-card p-10 border-white/5 text-center max-w-sm rounded-3xl">
        <LuCircleAlert className="mx-auto text-fuchsia-400 mb-4" size={48} />
        <h2 className="text-xl font-bold text-white mb-2 font-outfit">Authorization Required</h2>
        <p className="text-gray-500 text-sm mb-8">You must be logged in to deploy missions.</p>
        <button onClick={() => navigate("/signin")} className="w-full py-4 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-bold rounded-2xl hover:from-violet-500 hover:to-fuchsia-500 transition-all">Sign In to Continue</button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen pb-20 relative overflow-hidden selection:bg-fuchsia-500/30">
      <div className="absolute top-0 right-0 w-[40%] h-[40%] bg-fuchsia-600/8 blur-[160px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 pt-16">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Main Form */}
          <div className="flex-1">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
              <div className="mb-10">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-fuchsia-500/20 to-violet-500/20 border border-fuchsia-500/30 text-fuchsia-400 text-[10px] font-black uppercase tracking-widest mb-5 shadow-[0_0_15px_rgba(217,70,239,0.15)]">
                  <LuCirclePlus size={12} /> Mission Control
                </div>
                <h1 className="text-4xl font-extrabold text-white font-outfit mb-4 tracking-tight">
                  Deploy New <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-fuchsia-400">Mission</span>
                </h1>
                <p className="text-gray-500 font-medium">Define your requirements and connect with precision workers worldwide.</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="glass-card p-8 border-white/5 bg-white/[0.02] space-y-8 rounded-2xl">
                  {/* Basic Info */}
                  <div className="grid grid-cols-1 gap-6">
                    <div>
                      <label className={labelCls}><LuBriefcase className="text-violet-400" /> Mission Designation</label>
                      <input type="text" name="task_title" value={taskData.task_title} onChange={handleChange}
                        placeholder="e.g., Enterprise Data Verification" className={inputCls} required />
                    </div>
                    <div>
                      <label className={labelCls}><LuFileText className="text-fuchsia-400" /> Operation Specs</label>
                      <textarea name="task_detail" value={taskData.task_detail} onChange={handleChange}
                        placeholder="Detail the specific actions and outcomes required..." rows="5"
                        className={`${inputCls} resize-none`} required />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className={labelCls}><LuUsers className="text-violet-400" /> Target Workforce</label>
                      <input type="number" name="required_workers" value={taskData.required_workers} onChange={handleChange}
                        min="1" className={`${inputCls} font-mono font-bold`} required />
                    </div>
                    <div>
                      <label className={labelCls}><LuCoins className="text-cyan-400" /> Payout / Unit (Coins)</label>
                      <input type="number" name="payable_amount" value={taskData.payable_amount} onChange={handleChange}
                        min="1" className={`${inputCls} font-mono font-bold text-cyan-400`} required />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className={labelCls}><LuCalendar className="text-fuchsia-400" /> Final Deadline</label>
                      <input type="date" name="completion_date" value={taskData.completion_date} onChange={handleChange}
                        className={`${inputCls} font-mono`} required />
                    </div>
                    <div>
                      <label className={labelCls}><LuImage className="text-violet-400" /> Visual Ref URL</label>
                      <input type="url" name="task_image_url" value={taskData.task_image_url} onChange={handleChange}
                        placeholder="https://..." className={`${inputCls} text-sm font-mono`} />
                    </div>
                  </div>

                  <div>
                    <label className={labelCls}><LuFileText className="text-fuchsia-400" /> Submission Verification Info</label>
                    <input type="text" name="submission_info" value={taskData.submission_info} onChange={handleChange}
                      placeholder="e.g., Provide terminal log screenshot..." className={`${inputCls} text-sm`} required />
                  </div>
                </div>

                <div className="flex justify-end">
                  <button type="submit" disabled={isSubmitting || !!balanceError}
                    className="w-full md:w-auto px-12 py-5 rounded-3xl bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-black disabled:opacity-50 disabled:grayscale transition-all shadow-[0_0_25px_rgba(217,70,239,0.3)] hover:shadow-[0_0_40px_rgba(217,70,239,0.5)] hover:from-violet-500 hover:to-fuchsia-500 flex items-center justify-center gap-3 group"
                  >
                    {isSubmitting
                      ? <span className="animate-spin w-5 h-5 border-2 border-white/30 border-t-white rounded-full" />
                      : <><span className="relative flex items-center gap-2">Initialize Deployment <LuArrowRight className="group-hover:translate-x-1 transition-transform" /></span></>
                    }
                  </button>
                </div>
              </form>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="w-full lg:w-96 order-first lg:order-last">
            <div className="sticky top-12 space-y-6">
              <div className="glass-card p-8 border-white/5 bg-white/[0.02] rounded-2xl border-l-2 border-l-fuchsia-500/50 shadow-[0_0_30px_rgba(217,70,239,0.05)]">
                <h3 className="text-[10px] font-black text-gray-600 uppercase tracking-widest mb-6">Financial Overview</h3>
                <div className="space-y-4 pb-6 border-b border-white/5">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-500 text-sm font-medium">Available Balance</span>
                    <span className="text-white font-black font-mono">{userBalance.toFixed(2)} <span className="text-gray-600 font-normal text-xs">C</span></span>
                  </div>
                  <div className="flex justify-between items-center text-red-400">
                    <span className="text-sm font-medium">Escrow Amount</span>
                    <span className="font-black font-mono">-{totalCost.toFixed(2)}</span>
                  </div>
                </div>
                <div className="pt-6">
                  <div className="flex justify-between items-center mb-6">
                    <span className="text-white font-bold">Remaining Credit</span>
                    <span className={`text-2xl font-black font-mono ${totalCost > userBalance ? 'text-red-500' : 'text-fuchsia-400'}`}>
                      {(userBalance - totalCost).toFixed(2)}
                    </span>
                  </div>
                  <AnimatePresence>
                    {balanceError && (
                      <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                        className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 flex items-start gap-3">
                        <LuCircleAlert className="text-red-500 shrink-0 mt-0.5" size={16} />
                        <p className="text-[10px] font-bold text-red-400 uppercase tracking-widest">{balanceError}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              <div className="glass-card p-6 border-white/5 bg-white/[0.01] rounded-2xl">
                <h4 className="text-[10px] font-black text-gray-600 uppercase tracking-widest mb-4">Deployment Tips</h4>
                <ul className="space-y-3">
                  {[
                    'Higher unit payouts attract top-tier verified workers.',
                    'Detailed specs reduce submission rejection rates.',
                    'Escrowed funds are only released upon your approval.',
                  ].map((tip, i) => (
                    <li key={i} className="text-xs text-gray-600 leading-relaxed flex items-start gap-2">
                      <span className="text-fuchsia-500 mt-0.5">•</span> {tip}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddTask;
