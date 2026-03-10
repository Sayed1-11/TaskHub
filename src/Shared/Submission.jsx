import React, { useState, useEffect, useContext } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { AuthContext } from '../providers/AuthProviders';
import useAxiosSecure from '../hooks/useAxiosSecure';
import { toast } from 'react-hot-toast';
import { LuClipboardList, LuCoins, LuCalendar, LuUser, LuArrowRight, LuCircleCheck, LuClock, LuCircleX } from 'react-icons/lu';

const statusConfig = {
  approved: { label: 'Approved', className: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20', icon: <LuCircleCheck size={12} /> },
  rejected: { label: 'Rejected', className: 'bg-red-500/10 text-red-400 border border-red-500/20', icon: <LuCircleX size={12} /> },
  pending:  { label: 'Pending',  className: 'bg-amber-500/10 text-amber-400 border border-amber-500/20', icon: <LuClock size={12} /> },
};

const Submission = () => {
    const { Quser } = useContext(AuthContext);
    const [submissions, setSubmissions] = useState([]);
    const [loading, setLoading] = useState(true);
    const axiosSecure = useAxiosSecure();

    useEffect(() => {
        const fetchSubmissions = async () => {
            try {
                const token = localStorage.getItem("access-token");
                const response = await axiosSecure.get(`/submissions?worker_email=${Quser?.email}`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                if (response.data) {
                    setSubmissions(response.data.result);
                } else {
                    toast.error(response.data.message || 'Failed to fetch submissions');
                }
            } catch (error) {
                console.error('Error fetching submissions:', error);
                toast.error('Failed to fetch submissions');
            } finally {
                setLoading(false);
            }
        };
        if (Quser?.email) fetchSubmissions();
    }, [Quser?.email]);

    return (
        <section className="py-16 min-h-screen selection:bg-fuchsia-500/30 selection:text-fuchsia-100">
            <div className="container mx-auto px-6">

                {/* Page Header */}
                <div className="mb-12">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-fuchsia-500/20 to-violet-500/20 border border-fuchsia-500/30 text-fuchsia-400 text-[10px] font-black uppercase tracking-widest mb-5 shadow-[0_0_15px_rgba(217,70,239,0.15)]"
                    >
                        <LuClipboardList size={12} /> My Work Log
                    </motion.div>
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                        <div>
                            <h1 className="text-4xl md:text-5xl font-extrabold font-outfit text-white tracking-tight">
                                My <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-fuchsia-400">Submissions</span>
                            </h1>
                            <p className="text-gray-400 mt-3 font-medium">Track the status of all your submitted work.</p>
                        </div>
                        {!loading && (
                            <div className="flex items-center gap-3 bg-white/[0.03] border border-white/5 px-5 py-3 rounded-2xl shrink-0">
                                <LuClipboardList className="text-fuchsia-500" size={20} />
                                <div>
                                    <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Total</p>
                                    <p className="text-xl font-black text-white">{submissions.length}</p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Loading */}
                {loading ? (
                    <div className="flex justify-center items-center h-64">
                        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-fuchsia-500"></div>
                    </div>
                ) : submissions.length === 0 ? (
                    <div className="text-center py-24 glass-card rounded-3xl border border-white/5">
                        <LuClipboardList size={56} className="mx-auto text-gray-600 mb-5" />
                        <p className="text-xl font-bold text-white mb-2">No submissions yet</p>
                        <p className="text-gray-500 mb-8 font-medium">Find a task and start earning coins.</p>
                        <Link to="/tasklist" className="px-8 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-bold hover:shadow-[0_0_20px_rgba(217,70,239,0.4)] transition-all inline-flex items-center gap-2">
                            Browse Tasks <LuArrowRight />
                        </Link>
                    </div>
                ) : (
                    <div className="space-y-5">
                        {submissions.map((submission, index) => {
                            const status = submission.submissionData.status || 'pending';
                            const cfg = statusConfig[status] || statusConfig.pending;
                            return (
                                <motion.div
                                    key={submission._id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                    className="glass-card rounded-2xl p-6 border border-white/5 hover:border-fuchsia-500/25 transition-all hover:bg-white/[0.04] group"
                                >
                                    <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
                                        <div className="flex-1 min-w-0">
                                            <h3 className="text-lg font-bold font-outfit text-white mb-1 truncate">
                                                {submission.submissionData.task_title}
                                            </h3>
                                            <p className="text-xs font-semibold text-gray-500 mb-3 flex items-center gap-1.5">
                                                <LuCalendar size={12} />
                                                {new Date(submission.submissionData.current_date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                                            </p>
                                            <p className="text-sm text-gray-400 line-clamp-2 leading-relaxed mb-4">{submission.submissionData.submission_details}</p>
                                            <div className="flex flex-wrap gap-2">
                                                <span className={`px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider flex items-center gap-1.5 ${cfg.className}`}>
                                                    {cfg.icon} {cfg.label}
                                                </span>
                                                <span className="px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 flex items-center gap-1.5">
                                                    <LuCoins size={12} /> {submission.submissionData.payable_amount} Coins
                                                </span>
                                            </div>
                                        </div>
                                        <div className="flex flex-col items-end gap-3 shrink-0">
                                            <div className="text-right">
                                                <p className="text-[10px] font-black text-gray-600 uppercase tracking-widest mb-1">Buyer</p>
                                                <p className="text-sm font-bold text-fuchsia-400 flex items-center gap-1.5">
                                                    <LuUser size={13} /> {submission.submissionData.Buyer_name}
                                                </p>
                                            </div>
                                            <Link
                                                to={`/tasklist/${submission.submissionData.task_id}`}
                                                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 text-sm font-bold transition-all group-hover:border-white/10"
                                            >
                                                View Task <LuArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                                            </Link>
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                )}
            </div>
        </section>
    );
};

export default Submission;