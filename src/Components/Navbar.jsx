import React, { useContext, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { 
    LuLogIn, LuUser, LuLogOut, LuPlus, LuList, 
    LuCreditCard, LuDollarSign, LuSettings, 
    LuClipboardList, LuCoins, LuLayoutDashboard,
    LuMenu, LuX
} from "react-icons/lu";
import { AuthContext } from '../providers/AuthProviders';
import Swal from 'sweetalert2';
import { useQuery } from '@tanstack/react-query';
import { motion, AnimatePresence } from "framer-motion";
import useAxiosSecure from "../hooks/useAxiosSecure";

const Navbar = () => {
    const { Quser, Logout } = useContext(AuthContext);
    const location = useLocation();
    const navigate = useNavigate();
    const token = localStorage.getItem("access-token");
    const axiosSecure = useAxiosSecure();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const { data: userData } = useQuery({
        queryKey: ['user', Quser?.email],
        queryFn: async () => {
            const response = await axiosSecure.get(`/users?email=${Quser.email}`, {
                headers: { authorization: `Bearer ${token}` }
            });
            return response.data;
        },
        enabled: !!Quser?.email,
        staleTime: 5 * 60 * 1000
    });

    const isActive = (path) => location.pathname === path;

    const handleLogout = () => {
        Logout().then(() => {
            Swal.fire({
                title: "Logged Out",
                text: "See you soon!",
                icon: "success",
                showConfirmButton: false,
                timer: 1500,
                background: '#0a0a0a',
                color: '#fff'
            });
            navigate("/signIn");
        });
    };

    const navItemClasses = (path) => `
        flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-300 font-medium
        ${isActive(path) 
            ? "bg-white/15 text-white shadow-inner border border-white/10" 
            : "text-gray-400 hover:text-white hover:bg-white/5"}
    `;

    const renderNavigation = () => {
        if (!userData) return null;
        
        switch (userData?.role) {
            case 'Worker':
                return (
                    <div className="flex flex-col lg:flex-row gap-1">
                        <Link to="/dashboard-worker" onClick={() => setMobileMenuOpen(false)} className={navItemClasses("/dashboard-worker")}>
                            <LuLayoutDashboard size={18} /> Dashboard
                        </Link>
                        <Link to="/tasklist" onClick={() => setMobileMenuOpen(false)} className={navItemClasses("/tasklist")}>
                            <LuList size={18} /> Tasks
                        </Link>
                        <Link to="/submissions" onClick={() => setMobileMenuOpen(false)} className={navItemClasses("/submissions")}>
                            <LuClipboardList size={18} /> Submissions
                        </Link>
                        <Link to="/withdrawals" onClick={() => setMobileMenuOpen(false)} className={navItemClasses("/withdrawals")}>
                            <LuDollarSign size={18} /> Payouts
                        </Link>
                    </div>
                );
            case 'Buyer':
                return (
                    <div className="flex flex-col lg:flex-row gap-1">
                        <Link to="/dashboard-buyer" onClick={() => setMobileMenuOpen(false)} className={navItemClasses("/dashboard-buyer")}>
                            <LuLayoutDashboard size={18} /> Dashboard
                        </Link>
                        <Link to="/addtask" onClick={() => setMobileMenuOpen(false)} className={navItemClasses("/addtask")}>
                            <LuPlus size={18} /> Post Task
                        </Link>
                        <Link to="/mytasks" onClick={() => setMobileMenuOpen(false)} className={navItemClasses("/mytasks")}>
                            <LuList size={18} /> My Tasks
                        </Link>
                        <Link to="/purchase" onClick={() => setMobileMenuOpen(false)} className={navItemClasses("/purchase")}>
                            <LuCreditCard size={18} /> Buy Coins
                        </Link>
                        <Link to="/payments" onClick={() => setMobileMenuOpen(false)} className={navItemClasses("/payments")}>
                            <LuDollarSign size={18} /> History
                        </Link>
                    </div>
                );
            case 'Admin':
                return (
                    <div className="flex flex-col lg:flex-row gap-1">
                        <Link to="/admin-dashboard/users" className={navItemClasses("/admin-dashboard/users")}>
                            <LuUser size={18} /> Users
                        </Link>
                        <Link to="/admin-dashboard/tasks" className={navItemClasses("/admin-dashboard/tasks")}>
                            <LuSettings size={18} /> Tasks
                        </Link>
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <header className="glass-nav border-b border-white/5">
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2 group">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-earner-primary to-earner-secondary flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                            <LuCoins className="text-white text-2xl" />
                        </div>
                        <span className="text-2xl font-extrabold font-outfit tracking-tight bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                            TaskHub
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:flex items-center gap-1">
                        {renderNavigation()}
                    </nav>

                    {/* Right Side - Actions/Profile */}
                    <div className="hidden lg:flex items-center gap-4">
                        {Quser ? (
                            <div className="flex items-center gap-4">
                                <div className="flex items-center gap-3 bg-white/5 border border-white/10 pl-1 pr-4 py-1 rounded-full backdrop-blur-md">
                                    <img 
                                        src={Quser?.photoURL || "https://ui-avatars.com/api/?name=" + Quser?.displayName} 
                                        alt="Profile" 
                                        className="w-10 h-10 rounded-full border-2 border-earner-primary/50" 
                                    />
                                    <div className="flex flex-col">
                                        <span className="text-sm font-semibold text-white leading-tight">{Quser?.displayName}</span>
                                        <div className="flex items-center gap-1 text-[10px] uppercase tracking-wider font-bold text-earner-primary">
                                            <LuCoins size={10} /> {userData?.coins || 0} Coins
                                        </div>
                                    </div>
                                </div>
                                <button 
                                    onClick={handleLogout}
                                    className="p-3 rounded-xl bg-white/5 text-gray-400 hover:text-red-400 hover:bg-red-400/10 transition-all border border-white/5"
                                    title="Logout"
                                >
                                    <LuLogOut size={20} />
                                </button>
                            </div>
                        ) : (
                            <div className="flex items-center gap-3">
                                <Link to="/signIn" className="px-5 py-2.5 rounded-xl text-gray-300 font-medium hover:text-white transition-colors">
                                    Login
                                </Link>
                                <Link 
                                    to="/signup" 
                                    className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-earner-primary to-earner-secondary text-white font-bold shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/40 hover:-translate-y-0.5 transition-all"
                                >
                                    Sign Up
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button 
                        className="lg:hidden p-2 text-gray-400 hover:text-white"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        {mobileMenuOpen ? <LuX size={28} /> : <LuMenu size={28} />}
                    </button>
                </div>
            </div>

            {/* Mobile Sidebar/Menu */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div 
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        className="fixed inset-0 top-20 bg-[#080808]/98 backdrop-blur-xl z-50 lg:hidden p-6 overflow-y-auto"
                    >
                        <div className="flex flex-col h-full">
                            <div className="flex-1 space-y-6">
                                {Quser && (
                                    <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
                                        <img src={Quser?.photoURL} alt="" className="w-14 h-14 rounded-full" />
                                        <div>
                                            <h4 className="text-lg font-bold text-white">{Quser?.displayName}</h4>
                                            <p className="text-earner-primary font-medium">{userData?.role}</p>
                                        </div>
                                    </div>
                                )}
                                <div className="space-y-2">
                                    {renderNavigation()}
                                </div>
                            </div>
                            
                            <div className="pt-6 border-t border-white/10">
                                {Quser ? (
                                    <button 
                                        onClick={handleLogout}
                                        className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl bg-red-500/10 text-red-500 font-bold border border-red-500/20"
                                    >
                                        <LuLogOut size={20} /> Logout
                                    </button>
                                ) : (
                                    <div className="grid grid-cols-2 gap-4">
                                        <Link to="/signIn" className="py-4 rounded-2xl bg-white/5 text-center font-bold">Login</Link>
                                        <Link to="/signup" className="py-4 rounded-2xl bg-earner-primary text-center font-bold">Sign Up</Link>
                                    </div>
                                )}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Navbar;