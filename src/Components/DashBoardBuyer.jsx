import { useContext, useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { LuCheck, LuX, LuEye, LuLoader, LuInbox, LuUser, LuCoins, LuCalendar, LuImage, LuFileText } from "react-icons/lu";
import { motion, AnimatePresence } from "framer-motion";
import Swal from "sweetalert2";
import { AuthContext } from "../providers/AuthProviders";
import useAxiosSecure from "../hooks/useAxiosSecure";

const DashBoardBuyer = () => {
  const queryClient = useQueryClient();
  const [selectedSubmission, setSelectedSubmission] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { Quser } = useContext(AuthContext);
  const axiosSecure = useAxiosSecure();
  const token = localStorage.getItem("access-token");

  const {
    data: submissions,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["pending", Quser?.email],
    queryFn: async () => {
      const response = await axiosSecure.get(
        `/submissions?Buyer_email=${Quser.email}&status=pending`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      return response.data.result;
    },
    enabled: !!Quser?.email,
  });

  const approveSubmission = useMutation({
    mutationFn: async (submissionId) => {
      await axiosSecure.patch(`/submissions/${submissionId}`, { status: 'approve' }, {
        headers: { Authorization: `Bearer ${token}` }
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["pending"]);
      showSuccessAlert("Approved!", "The task has been successfully marked as complete.");
    }
  });

  const rejectSubmission = useMutation({
    mutationFn: async (submissionId) => {
      await axiosSecure.patch(`/submissions/${submissionId}`, { status: 'reject' }, {
        headers: { Authorization: `Bearer ${token}` }
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["pending"]);
      showSuccessAlert("Rejected!", "The submission has been rejected.");
    }
  });

  const showSuccessAlert = (title, text) => {
    Swal.fire({
      title, text, icon: "success",
      background: "#0a0a0a", color: "#fff",
      confirmButtonColor: "#9333ea"
    });
  };

  const handleApprove = (submissionId) => {
    Swal.fire({
      title: "Approve Submission?",
      text: "This will transfer coins to the worker's balance.",
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#9333ea",
      cancelButtonColor: "#ef4444",
      confirmButtonText: "Confirm Approval",
      background: "#0a0a0a", color: "#fff",
    }).then((result) => {
      if (result.isConfirmed) approveSubmission.mutate(submissionId);
    });
  };

  const handleReject = (submissionId) => {
    Swal.fire({
      title: "Reject Submission?",
      text: "Funds will remain in your pending escrow.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ef4444",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Confirm Rejection",
      background: "#0a0a0a", color: "#fff",
    }).then((result) => {
      if (result.isConfirmed) rejectSubmission.mutate(submissionId);
    });
  };

  if (isLoading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-fuchsia-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-gray-400 font-medium animate-pulse text-sm uppercase tracking-widest">Loading Submissions...</p>
      </div>
    </div>
  );

  if (isError) return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="glass-card p-8 border-red-500/20 max-w-md text-center rounded-3xl">
        <h2 className="text-xl font-bold text-red-100 mb-2 font-outfit">Fetch Error</h2>
        <p className="text-red-400/80 text-sm mb-6">{error.message}</p>
        <button onClick={() => window.location.reload()} className="px-6 py-2 rounded-xl bg-white/10 text-white font-bold hover:bg-white/20 transition-all">
          Retry Sync
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen pb-20 selection:bg-fuchsia-500/30 selection:text-fuchsia-100">
      <div className="py-16 border-b border-white/5">
        <div className="container mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-fuchsia-500/20 to-violet-500/20 border border-fuchsia-500/30 text-fuchsia-400 text-[10px] font-black uppercase tracking-widest mb-5 shadow-[0_0_15px_rgba(217,70,239,0.15)]"
          >
            <LuInbox size={12} /> Quality Assurance
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl font-extrabold font-outfit text-white mb-2"
          >
            Pending <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-fuchsia-400">Reviews</span>
          </motion.h1>
          <p className="text-gray-500 font-medium">Review task submissions and approve high-quality work.</p>
        </div>
      </div>

      <div className="container mx-auto px-6 mt-12">
        {submissions?.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="glass-card py-20 text-center border-dashed border-white/10"
          >
            <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-600">
                <LuInbox size={40} />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Inbox Empty</h3>
            <p className="text-gray-500 max-w-xs mx-auto">You don't have any pending submissions to review right now.</p>
          </motion.div>
        ) : (
          <div className="glass-card border-white/5 bg-white/[0.02] overflow-hidden rounded-2xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-white/5 bg-white/5">
                    <th className="px-8 py-4 text-xs font-bold text-gray-500 uppercase tracking-widest">Worker</th>
                    <th className="px-8 py-4 text-xs font-bold text-gray-500 uppercase tracking-widest">Task Title</th>
                    <th className="px-8 py-4 text-xs font-bold text-gray-500 uppercase tracking-widest">Cost</th>
                    <th className="px-8 py-4 text-xs font-bold text-gray-500 uppercase tracking-widest text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {submissions.map((sub, idx) => (
                    <motion.tr 
                      key={sub._id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: idx * 0.05 }}
                      className="group hover:bg-white/5 transition-colors"
                    >
                      <td className="px-8 py-5">
                        <div className="flex items-center gap-3">
                          <img 
                            src={sub.worker?.photoURL || "https://randomuser.me/api/portraits/lego/1.jpg"} 
                            alt="" 
                            className="w-10 h-10 rounded-full border-2 border-fuchsia-500/20"
                          />
                          <div>
                            <p className="text-sm font-bold text-white font-outfit">{sub.submissionData?.worker_name}</p>
                            <p className="text-[10px] text-gray-500 font-mono">{sub.submissionData?.worker_email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-5">
                        <span className="text-sm font-bold text-gray-300 truncate max-w-[250px] block">
                          {sub.submissionData?.task_title}
                        </span>
                      </td>
                      <td className="px-8 py-5">
                        <div className="flex items-center gap-1.5 text-cyan-400 font-black font-mono">
                          <LuCoins size={14} />
                          <span>{sub.submissionData?.payable_amount}</span>
                        </div>
                      </td>
                      <td className="px-8 py-5">
                        <div className="flex items-center justify-end gap-2">
                          <button 
                            onClick={() => { setSelectedSubmission(sub); setIsModalOpen(true); }}
                            className="p-2 rounded-lg bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 transition-all tooltip"
                            data-tip="Inspect"
                          >
                            <LuEye size={18} />
                          </button>
                          <button 
                            onClick={() => handleApprove(sub._id)}
                            className="p-2 rounded-lg bg-green-500/10 text-green-500 hover:bg-green-500 hover:text-white transition-all shadow-lg shadow-green-500/0 hover:shadow-green-500/20"
                          >
                            <LuCheck size={18} />
                          </button>
                          <button 
                            onClick={() => handleReject(sub._id)}
                            className="p-2 rounded-lg bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-all shadow-lg shadow-red-500/0 hover:shadow-red-500/20"
                          >
                            <LuX size={18} />
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Modal - Details */}
      <AnimatePresence>
        {isModalOpen && selectedSubmission && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl bg-[#0a0a0a] border border-white/10 rounded-3xl overflow-hidden shadow-2xl"
            >
              <div className="p-8 border-b border-white/5 flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-black text-white font-outfit mb-1">{selectedSubmission.submissionData?.task_title}</h3>
                  <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">Submission Inspector</p>
                </div>
                <button onClick={() => setIsModalOpen(false)} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white transition-all">
                  <LuX size={20} />
                </button>
              </div>

              <div className="p-8 max-h-[60vh] overflow-y-auto custom-scrollbar">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                  <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                    <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">Contractor</p>
                    <div className="flex items-center gap-2">
                        <LuUser className="text-violet-400" size={14} />
                        <span className="text-sm font-bold text-white">{selectedSubmission.submissionData?.worker_name}</span>
                    </div>
                  </div>
                  <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                    <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">Cost Settlement</p>
                    <div className="flex items-center gap-2">
                        <LuCoins className="text-yellow-500" size={14} />
                        <span className="text-sm font-bold text-white">{selectedSubmission.submissionData?.payable_amount} Coins</span>
                    </div>
                  </div>
                </div>

                <div className="mb-8">
                  <h4 className="text-xs font-black text-gray-500 uppercase tracking-widest mb-3 flex items-center gap-2">
                    <LuFileText className="text-fuchsia-400" /> Submission Details
                  </h4>
                  <div className="bg-[#0a0a0a] p-6 rounded-2xl text-gray-300 text-sm leading-relaxed whitespace-pre-wrap border border-white/5 italic">
                    {selectedSubmission.submissionData?.submission_details || "Self-explanatory submission."}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-black text-gray-500 uppercase tracking-widest mb-3 flex items-center gap-2">
                    <LuImage className="text-fuchsia-400" /> Proof of Work
                  </h4>
                  {selectedSubmission.submissionData?.proof_url ? (
                    <div className="relative group rounded-2xl overflow-hidden border border-white/5 shadow-xl">
                        <img 
                          src={selectedSubmission.submissionData.proof_url} 
                          alt="Proof" 
                          className="w-full h-auto object-cover max-h-[400px]"
                        />
                        <a 
                          href={selectedSubmission.submissionData.proof_url} 
                          target="_blank" 
                          rel="noreferrer"
                          className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity"
                        >
                            <span className="px-4 py-2 bg-white text-black text-xs font-black rounded-full">Open Original Image</span>
                        </a>
                    </div>
                  ) : (
                    <div className="bg-white/5 py-12 text-center rounded-2xl border border-dashed border-white/10">
                        <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">No visual proof provided</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="p-8 bg-[#0a0a0a]/50 border-t border-white/5 flex gap-4">
                <button 
                  onClick={() => { handleReject(selectedSubmission._id); setIsModalOpen(false); }}
                  className="flex-1 py-4 bg-red-500/10 text-red-500 font-bold rounded-2xl hover:bg-red-500 hover:text-white transition-all outline outline-1 outline-red-500/20"
                >
                  Reject Work
                </button>
                <button 
                  onClick={() => { handleApprove(selectedSubmission._id); setIsModalOpen(false); }}
                  className="flex-2 py-4 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-bold rounded-2xl hover:from-violet-500 hover:to-fuchsia-500 transition-all shadow-[0_0_20px_rgba(217,70,239,0.3)]"
                >
                  Approve &amp; Settle
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default DashBoardBuyer;
