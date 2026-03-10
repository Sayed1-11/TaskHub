import React, { useState, useEffect, useContext } from "react";
import { motion } from "framer-motion";
import { useNavigate, useParams, Link } from "react-router-dom";
import { toast } from "react-hot-toast";
import { AuthContext } from "../providers/AuthProviders";
import Swal from "sweetalert2";
import useAxiosSecure from "../hooks/useAxiosSecure";
import { LuArrowLeft, LuCoins, LuUsers, LuCalendar, LuInfo, LuUser, LuSend, LuFileText, LuArrowRight } from "react-icons/lu";
import { IoCheckmarkCircle } from "react-icons/io5";

const TaskDetails = () => {
  const navigate = useNavigate();
  const { Quser, setLoading } = useContext(AuthContext);
  const [submissionDetails, setSubmissionDetails] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [task, setTask] = useState(null);
  const axiosSecure = useAxiosSecure();
  const { id } = useParams();

  useEffect(() => {
    const fetchTask = async () => {
      try {
        const token = localStorage.getItem("access-token");
        const res = await axiosSecure.get(`/tasks/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setTask(res.data[0]);
      } catch (err) {
        console.error("Fetch error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchTask();
  }, [id, axiosSecure, setLoading]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const submissionData = {
      task_id: task?._id,
      task_title: task?.task?.task_title,
      payable_amount: task?.task?.payable_amount,
      worker_email: Quser?.email,
      submission_details: submissionDetails,
      worker_name: Quser?.displayName,
      Buyer_name: task?.task?.created_by?.displayName,
      Buyer_email: task?.task?.created_by?.email,
      current_date: new Date().toISOString(),
      status: "pending",
    };

    try {
      const token = localStorage.getItem("access-token");
      const response = await axiosSecure.post("/submissions", { submissionData }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      if (response.data) {
        Swal.fire({
          title: "Mission Submitted!",
          text: "Your work has been sent for review.",
          icon: "success",
          background: "#020617",
          color: "#fff",
          confirmButtonColor: "#6366f1"
        });
        setSubmissionDetails("");
        setTimeout(() => navigate("/"), 1000);
      }
    } catch (error) {
      toast.error("Submission failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!task) return (
    <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a]">
      <div className="w-10 h-10 border-4 border-fuchsia-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );

  return (
    <div className="min-h-[100vh] bg-[#0a0a0a] pb-20 overflow-x-hidden relative selection:bg-fuchsia-500/30 selection:text-fuchsia-100">
      <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-fuchsia-600/10 blur-[150px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[50%] h-[50%] bg-violet-600/10 blur-[150px] rounded-full pointer-events-none"></div>

      {/* Header Area */}
      <div className="py-12 bg-[#0a0a0a]/60 border-b border-white/5 backdrop-blur-xl sticky top-0 z-40">
        <div className="container mx-auto px-6">
          <Link to="/tasklist" className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8 group text-sm font-bold w-max">
            <LuArrowLeft className="group-hover:-translate-x-1 transition-transform" /> Back to Missions
          </Link>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="px-4 py-1.5 rounded-full bg-gradient-to-r from-fuchsia-500/20 to-violet-500/20 border border-fuchsia-500/30 text-fuchsia-400 text-[10px] font-black uppercase tracking-widest shadow-[0_0_15px_rgba(217,70,239,0.2)]">
                  Active Mission
                </span>
                <span className="text-gray-500 font-mono text-xs font-bold">ID: {task._id.slice(-8)}</span>
              </div>
              <h1 className="text-3xl md:text-5xl font-extrabold font-outfit text-white tracking-tight leading-tight">
                {task?.task?.task_title}
              </h1>
            </div>
            <div className="flex items-center gap-4 bg-white/5 backdrop-blur-md p-5 rounded-2xl border border-white/10 shadow-2xl shrink-0">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 flex items-center justify-center text-cyan-400 border border-cyan-500/20 shadow-[0_0_20px_rgba(6,182,212,0.15)]">
                <LuCoins size={28} />
              </div>
              <div>
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Reward Potential</p>
                <div className="flex items-baseline gap-1.5">
                  <p className="text-3xl font-black text-white font-mono bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-400">
                    {task?.task?.payable_amount}
                  </p>
                  <span className="text-sm text-cyan-400/80 font-bold uppercase tracking-wider">Coins</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Info */}
          <div className="lg:col-span-2 space-y-12">
            <section>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500/20 to-fuchsia-500/20 flex items-center justify-center text-violet-400 border border-violet-500/20">
                  <LuInfo size={20} />
                </div>
                <h2 className="text-2xl font-bold text-white font-outfit">Mission Overview</h2>
              </div>
              <div className="glass-card p-8 sm:p-10 border-white/10 bg-white/[0.02] text-gray-300 leading-relaxed text-lg italic whitespace-pre-wrap shadow-2xl rounded-3xl relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-violet-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>
                "{task?.task?.task_detail}"
              </div>
            </section>

            <section>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500/20 to-teal-500/20 flex items-center justify-center text-emerald-400 border border-emerald-500/20">
                  <IoCheckmarkCircle size={20} />
                </div>
                <h2 className="text-2xl font-bold text-white font-outfit">Review Requirements</h2>
              </div>
              <div className="glass-card p-8 sm:p-10 border-white/10 bg-white/[0.02] shadow-2xl rounded-3xl">
                <p className="text-gray-400 mb-6 font-medium text-lg">To successfully complete this mission, follow these steps precisely:</p>
                <div className="p-6 rounded-2xl bg-[#0a0a0a] border border-white/5 text-gray-200 font-medium leading-relaxed leading-7">
                  {task?.task?.submission_info || "Consult the mission details for specific submission instructions."}
                </div>
              </div>
            </section>

            {/* Submission Form */}
            <section className="pt-4">
              <div className="glass-card p-8 sm:p-10 border-white/10 bg-gradient-to-br from-white/[0.04] to-transparent shadow-2xl rounded-[2rem] relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-fuchsia-500/20 blur-[60px] pointer-events-none"></div>
                <div className="mb-8 relative">
                  <h2 className="text-3xl font-black text-white font-outfit mb-3 flex items-center gap-3">
                    <LuSend className="text-fuchsia-500" /> Deliver Results
                  </h2>
                  <p className="text-gray-400 text-sm font-medium">Provide the requested proof of work below for the buyer to review.</p>
                </div>
                <form onSubmit={handleSubmit} className="space-y-8 relative">
                  <div>
                    <label className="block text-[11px] font-black text-gray-500 uppercase tracking-widest mb-3">Field Report & Proof</label>
                    <textarea
                      value={submissionDetails}
                      onChange={(e) => setSubmissionDetails(e.target.value)}
                      className="w-full bg-[#0a0a0a]/50 border border-white/10 rounded-2xl px-6 py-5 text-white placeholder:text-gray-600 focus:outline-none focus:border-fuchsia-500/50 focus:ring-1 focus:ring-fuchsia-500/50 transition-all min-h-[220px] text-lg resize-y shadow-inner"
                      placeholder="Detail your process, provide links, or paste text results here..."
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-5 rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-black text-lg hover:from-violet-500 hover:to-fuchsia-500 disabled:opacity-50 disabled:grayscale transition-all shadow-[0_0_30px_rgba(217,70,239,0.3)] hover:shadow-[0_0_40px_rgba(217,70,239,0.5)] flex items-center justify-center gap-3 group relative overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-white/20 translate-y-[100%] group-hover:translate-y-[0%] transition-transform duration-300"></div>
                    <span className="relative flex items-center gap-3">
                      {isSubmitting ? (
                        <span className="animate-spin w-6 h-6 border-2 border-white/50 border-t-white rounded-full" />
                      ) : (
                        <>
                          Transmit Mission Data <LuArrowRight className="group-hover:translate-x-1.5 transition-transform" />
                        </>
                      )}
                    </span>
                  </button>
                </form>
              </div>
            </section>
          </div>

          {/* Sidebar Info */}
          <div className="space-y-8">
            <div className="glass-card p-8 border-white/10 bg-white/[0.02] sticky top-32 rounded-3xl shadow-2xl">
              <div className="flex items-center gap-3 mb-8 pb-6 border-b border-white/5">
                <LuFileText className="text-violet-500" size={24} />
                <h3 className="text-sm font-black text-gray-300 uppercase tracking-widest">Metadata</h3>
              </div>

              <div className="space-y-8">
                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-[1rem] bg-white/5 flex items-center justify-center text-gray-400 shrink-0 border border-white/5 shadow-inner">
                    <LuUsers size={22} />
                  </div>
                  <div className="min-w-0 pt-0.5 max-w-full overflow-hidden">
                    <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1 truncate">Settlement Slots</p>
                    <p className="text-white font-bold text-lg truncate">{task?.task?.required_workers} Contractors</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-[1rem] bg-white/5 flex items-center justify-center text-gray-400 shrink-0 border border-white/5 shadow-inner">
                    <LuCalendar size={22} />
                  </div>
                  <div className="min-w-0 pt-0.5 max-w-full overflow-hidden">
                    <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1 truncate">Expiration Target</p>
                    <p className="text-white font-bold text-lg truncate">{new Date(task?.task?.completion_date).toLocaleDateString()}</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-[1rem] bg-violet-600/10 flex items-center justify-center text-violet-400 shrink-0 border border-violet-500/20 shadow-inner">
                    <LuFileText size={22} />
                  </div>
                  <div className="min-w-0 pt-0.5 max-w-full overflow-hidden">
                    <p className="text-[10px] font-black text-violet-500/80 uppercase tracking-widest mb-1 truncate">Initiated On</p>
                    <p className="text-violet-100 font-bold text-lg truncate">{new Date(task?.created_at).toLocaleDateString()}</p>
                  </div>
                </div>
              </div>

              <div className="mt-10 pt-10 border-t border-white/5">
                <div className="flex items-center gap-3 mb-6">
                  <LuUser className="text-fuchsia-500" size={20} />
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Project Principal</p>
                </div>

                <div className="flex items-center gap-4 bg-[#0a0a0a]/50 p-4 rounded-2xl border border-white/5 w-full overflow-hidden">
                  <img
                    src={task?.task?.created_by?.photoURL}
                    alt=""
                    className="w-12 h-12 rounded-full border-2 border-fuchsia-500/30 object-cover shrink-0"
                  />
                  <div className="min-w-0 flex-1 overflow-hidden">
                    <p className="text-white font-bold truncate text-sm">{task?.task?.created_by?.displayName}</p>
                    <p className="text-[11px] text-gray-500 truncate mt-0.5 font-medium">{task?.task?.created_by?.email}</p>
                  </div>
                </div>
              </div>

              {task?.task?.task_image_url && (
                <div className="mt-10 pt-10 border-t border-white/5">
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Visual Reference</p>
                  <div className="rounded-2xl border border-white/10 shadow-2xl overflow-hidden aspect-video bg-black/50 group">
                    <img
                      src={task.task.task_image_url}
                      alt="Task Reference"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskDetails;
