import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LuTrash2, LuUser, LuShield, LuMail, LuCoins, LuChevronDown, LuSearch, LuCircleAlert } from "react-icons/lu";
import useAxiosSecure from "../hooks/useAxiosSecure";
import Swal from "sweetalert2";

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const axiosSecure = useAxiosSecure();

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem("access-token");
        const res = await axiosSecure.get(`/users`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUsers(res.data || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, [axiosSecure]);

  const handleRemoveUser = async (userId) => {
    const result = await Swal.fire({
      title: "Remove User?",
      text: "This will permanently delete the user account.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ef4444",
      cancelButtonColor: "#374151",
      confirmButtonText: "Delete",
      background: "#0a0a0a",
      color: "#fff",
    });

    if (result.isConfirmed) {
      try {
        const token = localStorage.getItem("access-token");
        await axiosSecure.delete(`/users/${userId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUsers(prev => prev.filter(user => user._id !== userId));
        Swal.fire({ title: "Removed!", icon: "success", timer: 1500, showConfirmButton: false, background: "#0a0a0a", color: "#fff" });
      } catch (err) {
        Swal.fire({ title: "Error", text: "Failed to remove user.", icon: "error", background: "#0a0a0a", color: "#fff" });
      }
    }
  };

  const handleRoleUpdate = async (userId, newRole) => {
    try {
      const token = localStorage.getItem("access-token");
      await axiosSecure.patch(`/users/${userId}`, { role: newRole }, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUsers(prev => prev.map(user => user._id === userId ? { ...user, role: newRole } : user));
      Swal.fire({ title: "Role Updated", text: `Role set to: ${newRole}`, icon: "success", timer: 1500, showConfirmButton: false, background: "#0a0a0a", color: "#fff" });
    } catch (err) {
      Swal.fire({ title: "Error", text: "Failed to update role.", icon: "error", background: "#0a0a0a", color: "#fff" });
    }
  };

  const getRoleBadge = (role) => {
    switch (role) {
      case 'Admin': return 'bg-fuchsia-500/15 text-fuchsia-400 border-fuchsia-500/25';
      case 'Buyer': return 'bg-violet-500/15 text-violet-400 border-violet-500/25';
      case 'Worker': return 'bg-cyan-500/15 text-cyan-400 border-cyan-500/25';
      default: return 'bg-white/5 text-gray-400 border-white/10';
    }
  };

  const filteredUsers = users.filter(user =>
    user.Name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.email?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen pb-20 px-8 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[40%] h-[40%] bg-violet-600/6 blur-[160px] rounded-full pointer-events-none" />

      <div className="relative z-10 pt-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-fuchsia-500/20 to-violet-500/20 border border-fuchsia-500/30 text-fuchsia-400 text-[10px] font-black uppercase tracking-widest mb-5 shadow-[0_0_15px_rgba(217,70,239,0.15)]"
            >
              <LuShield size={12} /> User Management
            </motion.div>
            <h1 className="text-4xl font-extrabold text-white font-outfit tracking-tight">
              System{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-fuchsia-400">
                Personnel
              </span>
            </h1>
            <p className="text-gray-500 font-medium mt-2">{users.length} registered accounts</p>
          </div>
          <div className="relative">
            <LuSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" size={15} />
            <input
              type="text"
              placeholder="Search users..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-64 bg-[#0a0a0a] border border-white/8 rounded-2xl py-3 pl-11 pr-4 text-sm text-white focus:outline-none focus:border-fuchsia-500/50 focus:ring-1 focus:ring-fuchsia-500/30 transition-all placeholder:text-gray-700"
            />
          </div>
        </div>

        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl flex items-center gap-3 text-red-400 text-sm font-medium"
          >
            <LuCircleAlert /> <span>Error: {error}</span>
          </motion.div>
        )}

        <div className="glass-card border-white/5 bg-white/[0.02] overflow-hidden rounded-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-white/5 bg-white/[0.015]">
                  <th className="px-8 py-5 text-[10px] font-black text-gray-600 uppercase tracking-widest">User</th>
                  <th className="px-8 py-5 text-[10px] font-black text-gray-600 uppercase tracking-widest">Email</th>
                  <th className="px-8 py-5 text-[10px] font-black text-gray-600 uppercase tracking-widest text-center">Balance</th>
                  <th className="px-8 py-5 text-[10px] font-black text-gray-600 uppercase tracking-widest text-center">Role</th>
                  <th className="px-8 py-5 text-[10px] font-black text-gray-600 uppercase tracking-widest text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {loading ? (
                  <tr>
                    <td colSpan="5" className="py-20 text-center">
                      <div className="w-8 h-8 border-4 border-fuchsia-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                      <p className="text-xs font-black text-gray-600 uppercase tracking-widest">Loading users...</p>
                    </td>
                  </tr>
                ) : (
                  <AnimatePresence>
                    {filteredUsers.map((user, index) => (
                      <motion.tr
                        key={user._id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.03 }}
                        className="group hover:bg-white/[0.03] transition-all"
                      >
                        <td className="px-8 py-5">
                          <div className="flex items-center gap-3">
                            <div className="relative shrink-0">
                              {user.photo ? (
                                <img
                                  src={user.photo}
                                  alt={user.Name}
                                  className="w-10 h-10 rounded-xl object-cover border-2 border-white/5 group-hover:border-fuchsia-500/30 transition-all"
                                />
                              ) : (
                                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/8 flex items-center justify-center text-gray-600">
                                  <LuUser size={18} />
                                </div>
                              )}
                              <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 border-2 border-[#0a0a0a] rounded-full" />
                            </div>
                            <div>
                              <h3 className="text-sm font-bold text-white group-hover:text-fuchsia-400 transition-colors">
                                {user.Name || "Unnamed User"}
                              </h3>
                              <p className="text-[10px] text-gray-700 font-black tracking-widest uppercase mt-0.5">
                                ID: {user._id.slice(-6)}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-8 py-5">
                          <div className="flex items-center gap-2 text-gray-500 text-xs font-medium">
                            <LuMail size={13} className="opacity-50 shrink-0" />
                            {user.email}
                          </div>
                        </td>
                        <td className="px-8 py-5 text-center">
                          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-amber-500/10 text-amber-400 font-mono text-xs font-black border border-amber-500/20">
                            <LuCoins size={11} /> {user.balance || 0}
                          </div>
                        </td>
                        <td className="px-8 py-5 text-center">
                          <div className="relative inline-block">
                            <select
                              value={user.role}
                              onChange={(e) => handleRoleUpdate(user._id, e.target.value)}
                              className={`appearance-none bg-[#0a0a0a] border rounded-xl pl-3 pr-7 py-1.5 text-[10px] font-black uppercase tracking-widest focus:outline-none hover:opacity-80 transition-all cursor-pointer ${getRoleBadge(user.role)}`}
                            >
                              <option value="Admin">Admin</option>
                              <option value="Buyer">Buyer</option>
                              <option value="Worker">Worker</option>
                            </select>
                            <LuChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none opacity-50" size={10} />
                          </div>
                        </td>
                        <td className="px-8 py-5 text-right">
                          <button
                            onClick={() => handleRemoveUser(user._id)}
                            className="p-2.5 rounded-xl bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white transition-all hover:shadow-lg hover:shadow-red-500/20"
                          >
                            <LuTrash2 size={15} />
                          </button>
                        </td>
                      </motion.tr>
                    ))}
                  </AnimatePresence>
                )}
              </tbody>
            </table>

            {!loading && filteredUsers.length === 0 && (
              <div className="py-24 text-center">
                <div className="w-16 h-16 rounded-3xl bg-white/[0.03] border border-white/5 flex items-center justify-center text-gray-700 mx-auto mb-6">
                  <LuUser size={30} />
                </div>
                <h3 className="text-lg font-bold text-gray-500 font-outfit">No users found</h3>
                <p className="text-sm text-gray-600 mt-2">Try adjusting your search.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserManagement;