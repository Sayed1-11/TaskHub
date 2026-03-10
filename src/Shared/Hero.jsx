import React from "react";
import { motion } from "framer-motion";
import { LuArrowRight, LuCoins, LuBriefcase, LuUsers } from "react-icons/lu";
import { IoCheckmarkCircle } from "react-icons/io5";
import { Link } from "react-router-dom";

const Hero = () => {
    return (
        <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
            {/* Animated Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] bg-fuchsia-600/10 blur-[150px] rounded-full animate-pulse"></div>
                <div className="absolute -bottom-[10%] -right-[10%] w-[50%] h-[50%] bg-violet-600/10 blur-[150px] rounded-full animate-pulse [animation-delay:2s]"></div>
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="max-w-5xl mx-auto text-center">
                    {/* Badge */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-fuchsia-500/20 to-violet-500/20 border border-fuchsia-500/30 text-fuchsia-400 text-[10px] font-black uppercase tracking-widest mb-8 shadow-[0_0_15px_rgba(217,70,239,0.15)]"
                    >
                        <span className="flex h-2 w-2 rounded-full bg-fuchsia-400 animate-ping"></span>
                        <span>New: Enhanced Dashboard for 2026</span>
                    </motion.div>

                    {/* Main Heading */}
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-5xl md:text-7xl font-extrabold font-outfit tracking-tight text-white mb-8 leading-[1.1]"
                    >
                        Master Your Tasks, <br />
                        <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
                            Unlock Your Potential.
                        </span>
                    </motion.h1>

                    {/* Description */}
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-lg md:text-xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed"
                    >
                        The ultimate marketplace where micro-work meets professional scale.
                        Whether you're looking to earn or scale your business, we've got the tools for your success.
                    </motion.p>

                    {/* Dual CTAs */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="flex flex-col sm:flex-row items-center justify-center gap-6"
                    >
                        {/* For Earners */}
                        <Link
                            to="/tasklist"
                            className="group relative flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white font-bold shadow-[0_0_30px_rgba(217,70,239,0.3)] hover:shadow-[0_0_40px_rgba(217,70,239,0.5)] hover:-translate-y-1 transition-all duration-300 min-w-[220px] overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-white/10 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300"></div>
                            <LuCoins size={24} className="group-hover:rotate-12 transition-transform relative" />
                            <div className="text-left relative">
                                <span className="block text-xs uppercase opacity-70">Start Earning</span>
                                <span>Browse Tasks</span>
                            </div>
                            <LuArrowRight className="ml-auto group-hover:translate-x-1 transition-transform relative" />
                        </Link>

                        {/* For Businesses */}
                        <Link
                            to="/addtask"
                            className="group relative flex items-center gap-3 px-8 py-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md text-white font-bold hover:bg-white/10 hover:border-violet-500/30 hover:-translate-y-1 transition-all duration-300 min-w-[220px]"
                        >
                            <LuBriefcase size={24} className="group-hover:rotate-12 transition-transform text-violet-400" />
                            <div className="text-left">
                                <span className="block text-xs uppercase opacity-70 text-violet-400">For Businesses</span>
                                <span>Post a Work</span>
                            </div>
                            <LuArrowRight className="ml-auto group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </motion.div>

                    {/* Trust Signals */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6 }}
                        className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-white/5 pt-12"
                    >
                        <div className="flex flex-col items-center gap-2">
                            <span className="text-2xl font-bold text-white font-outfit">50K+</span>
                            <span className="text-xs uppercase tracking-widest text-gray-500 flex items-center gap-1">
                                <LuUsers size={12} /> Active Users
                            </span>
                        </div>
                        <div className="flex flex-col items-center gap-2">
                            <span className="text-2xl font-bold text-white font-outfit">$1.2M</span>
                            <span className="text-xs uppercase tracking-widest text-gray-500 flex items-center gap-1">
                                <LuCoins size={12} /> Paid Out
                            </span>
                        </div>
                        <div className="flex flex-col items-center gap-2">
                            <span className="text-2xl font-bold text-white font-outfit">200K+</span>
                            <span className="text-xs uppercase tracking-widest text-gray-500 flex items-center gap-1">
                                <IoCheckmarkCircle size={12} /> Tasks Done
                            </span>
                        </div>
                        <div className="flex flex-col items-center gap-2">
                            <span className="text-2xl font-bold text-white font-outfit">99.9%</span>
                            <span className="text-xs uppercase tracking-widest text-gray-500 flex items-center gap-1">
                                <IoCheckmarkCircle size={12} /> Satisfaction
                            </span>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Floating Elements */}
            <div className="hidden lg:block absolute right-[5%] top-[20%] w-24 h-24 glass-card animate-float rotate-12 flex items-center justify-center border-fuchsia-500/20 shadow-[0_0_30px_rgba(217,70,239,0.15)]">
                <LuCoins size={32} className="text-fuchsia-400" />
            </div>
            <div className="hidden lg:block absolute left-[8%] bottom-[15%] w-20 h-20 glass-card animate-float [animation-delay:1s] -rotate-12 flex items-center justify-center border-violet-500/20 shadow-[0_0_30px_rgba(139,92,246,0.15)]">
                <LuBriefcase size={28} className="text-violet-400" />
            </div>
        </section>
    );
};

export default Hero;
