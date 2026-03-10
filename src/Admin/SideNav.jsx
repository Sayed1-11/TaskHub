import React, { useContext, useState } from "react";
import { LuHouse, LuUsers, LuClipboardList, LuLogOut, LuLayoutDashboard, LuMenu, LuX } from "react-icons/lu";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { AuthContext } from '../providers/AuthProviders';
import useAxiosSecure from "../hooks/useAxiosSecure";
import { useQuery } from '@tanstack/react-query';
import Swal from "sweetalert2";
import { motion, AnimatePresence } from "framer-motion";

const SideNav = () => {
  const axiosSecure = useAxiosSecure();
  const navigate = useNavigate();
  const location = useLocation();
  const { Quser, Logout } = useContext(AuthContext);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { data: userData } = useQuery({
    queryKey: ['user', Quser?.email],
    queryFn: async () => {
      const token = localStorage.getItem('access-token');
      const response = await axiosSecure.get(`/users?email=${Quser.email}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return response.data;
    },
    enabled: !!Quser?.email,
  });

  const handleLogout = () => {
    Logout().then(() => {
      Swal.fire({ title: "Signed Out", icon: "success", background: '#0a0a0a', color: '#fff', confirmButtonColor: '#9333ea' });
      navigate("/signIn");
    });
  };

  const menuItems = [
    { label: "Overview", icon: <LuLayoutDashboard />, path: "/admin-dashboard" },
    { label: "Users", icon: <LuUsers />, path: "/admin-dashboard/users" },
    { label: "Tasks", icon: <LuClipboardList />, path: "/admin-dashboard/tasks" },
  ];

  const NavContent = ({ onLinkClick }) => (
    <>
      {/* Brand */}
      <div className="p-8 pb-10">
        <Link to="/" onClick={onLinkClick} className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 to-fuchsia-600 flex items-center justify-center shadow-lg shadow-fuchsia-500/25 group-hover:scale-110 transition-transform">
            <LuHouse size={20} className="text-white" />
          </div>
          <span className="text-2xl font-black text-white font-outfit tracking-tighter">
            TaskHub<span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-fuchsia-400">.</span>
          </span>
        </Link>
      </div>

      {/* Admin Profile */}
      <div className="px-6 mb-8">
        <div className="rounded-2xl p-4 bg-gradient-to-r from-fuchsia-500/10 to-violet-500/10 border border-fuchsia-500/15 flex items-center gap-3">
          <div className="relative shrink-0">
            <img
              src={userData?.photo || Quser?.photoURL || `https://ui-avatars.com/api/?name=Admin&background=7c3aed&color=fff`}
              alt="Admin"
              className="w-10 h-10 rounded-xl border-2 border-fuchsia-500/30 object-cover"
            />
            <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 border-2 border-[#080808] rounded-full" />
          </div>
          <div className="truncate">
            <p className="font-bold text-white text-sm font-outfit truncate">
              {userData?.Name || Quser?.displayName || "Admin"}
            </p>
            <p className="text-[10px] font-black uppercase tracking-widest bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-fuchsia-400">
              Administrator
            </p>
          </div>
        </div>
      </div>

      {/* Nav Links */}
      <nav className="flex-1 px-4 space-y-1">
        <p className="px-4 text-[10px] font-black text-gray-700 uppercase tracking-widest mb-4">Navigation</p>
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={onLinkClick}
              className={`flex items-center gap-3 px-4 py-3.5 rounded-2xl text-sm font-bold transition-all group ${
                isActive
                  ? "bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-[0_0_20px_rgba(217,70,239,0.25)]"
                  : "text-gray-600 hover:text-white hover:bg-white/5"
              }`}
            >
              <span className={`text-lg ${isActive ? 'text-white' : 'text-gray-700 group-hover:text-fuchsia-400'} transition-colors`}>
                {item.icon}
              </span>
              <span className="font-outfit tracking-wide">{item.label}</span>
              {isActive && <span className="ml-auto w-1.5 h-1.5 rounded-full bg-white/70" />}
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="p-6 border-t border-white/5">
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-3 px-4 py-3.5 rounded-2xl text-sm font-bold bg-white/3 text-gray-600 hover:bg-red-500/15 hover:text-red-400 hover:border-red-500/20 transition-all group border border-white/5"
        >
          <LuLogOut className="text-lg group-hover:translate-x-1 transition-transform" />
          <span className="font-outfit uppercase tracking-widest text-xs">Sign Out</span>
        </button>
      </div>
    </>
  );

  return (
    <>
      {/* ── Mobile Top Bar ── */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-40 bg-[#080808]/95 backdrop-blur-xl border-b border-white/5 flex items-center justify-between px-5 h-16">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-fuchsia-600 flex items-center justify-center">
            <LuHouse size={16} className="text-white" />
          </div>
          <span className="text-lg font-black text-white font-outfit tracking-tight">
            TaskHub<span className="text-fuchsia-400">.</span>
          </span>
        </Link>
        <button
          onClick={() => setMobileOpen(true)}
          className="p-2 rounded-xl bg-white/5 border border-white/8 text-gray-400 hover:text-white transition-all"
        >
          <LuMenu size={22} />
        </button>
      </div>

      {/* ── Mobile Drawer Overlay ── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="lg:hidden fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="lg:hidden fixed inset-y-0 left-0 z-50 w-72 bg-[#080808] border-r border-white/5 flex flex-col overflow-y-auto"
            >
              {/* Close Button */}
              <button
                onClick={() => setMobileOpen(false)}
                className="absolute top-4 right-4 p-2 rounded-xl bg-white/5 text-gray-600 hover:text-white transition-all"
              >
                <LuX size={18} />
              </button>
              <NavContent onLinkClick={() => setMobileOpen(false)} />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ── Desktop Sidebar ── */}
      <div className="hidden lg:flex w-72 bg-[#080808] border-r border-white/5 flex-col h-screen sticky top-0 overflow-y-auto flex-shrink-0">
        <NavContent onLinkClick={() => {}} />
      </div>
    </>
  );
};

export default SideNav;
