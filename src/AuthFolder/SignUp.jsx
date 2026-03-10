import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import Swal from "sweetalert2";
import { AuthContext } from "../providers/AuthProviders";
import { FaGoogle } from "react-icons/fa";
import { LuUser, LuMail, LuLock, LuImage, LuArrowRight, LuCoins, LuBriefcase } from "react-icons/lu";
import { motion } from "framer-motion";
import useAxiosSecure from "../hooks/useAxiosSecure";

const SignUp = () => {
  const { createNewUser, setUser, setLoading } = useContext(AuthContext);
  const { register, handleSubmit, formState: { errors } } = useForm();
  const axiosSecure = useAxiosSecure();
  const navigate = useNavigate();

  const handleSignUp = (data) => {
    data.role = 'Admin';
    createNewUser(data).then((result) => {
      const user = result.user;
      setUser(user);
      setLoading(false);
      let balance = data.role === "Worker" ? 10 : data.role === "Buyer" ? 50 : 0;
      const { password, ...rest } = data;
      axiosSecure.post('https://taskhubserverside.onrender.com/users', { ...rest, balance });

      Swal.fire({
        title: "Registration Successful!",
        icon: "success",
        showConfirmButton: false,
        timer: 1500,
        background: '#0a0a0a',
        color: '#fff'
      });
      setTimeout(() => {
        navigate(data.role === "Admin" ? "/admin-dashboard" : '/');
      }, 1500);
    });
  };

  const inputCls = "w-full pl-11 pr-4 py-3.5 bg-[#0a0a0a]/80 border border-white/10 rounded-xl focus:outline-none focus:border-fuchsia-500/60 focus:ring-1 focus:ring-fuchsia-500/40 text-white placeholder:text-gray-700 transition-all font-medium";
  const labelCls = "block mb-2 text-[11px] font-black text-gray-500 uppercase tracking-widest";

  return (
    <section className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden selection:bg-fuchsia-500/30">
      {/* Background glows */}
      <div className="absolute -top-[20%] -right-[10%] w-[60%] h-[60%] bg-fuchsia-600/10 blur-[160px] rounded-full pointer-events-none" />
      <div className="absolute -bottom-[20%] -left-[10%] w-[60%] h-[60%] bg-violet-600/10 blur-[160px] rounded-full pointer-events-none" />

      <div className="relative w-full max-w-6xl grid lg:grid-cols-2 gap-8 items-center z-10 py-10">

        {/* Left — Form Panel */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full order-2 lg:order-1"
        >
          <div className="bg-white/[0.03] backdrop-blur-sm border border-white/10 rounded-3xl p-8 md:p-10 shadow-2xl">
            {/* Logo for mobile */}
            <Link to="/" className="flex lg:hidden items-center gap-2 mb-8 w-fit">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-fuchsia-600 flex items-center justify-center">
                <LuCoins className="text-white text-sm" />
              </div>
              <span className="text-xl font-extrabold font-outfit text-white">Task<span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-fuchsia-400">Hub</span></span>
            </Link>

            <div className="mb-8">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-fuchsia-500/20 to-violet-500/20 border border-fuchsia-500/30 text-fuchsia-400 text-[10px] font-black uppercase tracking-widest mb-4 shadow-[0_0_15px_rgba(217,70,239,0.15)]">
                Sign Up
              </div>
              <h2 className="text-3xl font-extrabold font-outfit text-white">Create your account</h2>
              <p className="text-gray-500 mt-2 font-medium">
                Already have an account?{' '}
                <Link to="/signIn" className="text-fuchsia-400 hover:text-fuchsia-300 font-bold transition-colors">
                  Sign in
                </Link>
              </p>
            </div>

            <form onSubmit={handleSubmit(handleSignUp)} className="space-y-5">
              {/* Full Name */}
              <div>
                <label htmlFor="Name" className={labelCls}>Full Name</label>
                <div className="relative">
                  <LuUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" size={15} />
                  <input type="text" id="Name" {...register("Name", { required: "Name is required" })}
                    className={inputCls} placeholder="John Doe" />
                </div>
                {errors.Name && <p className="mt-1.5 text-xs text-red-400 font-semibold">{errors.Name.message}</p>}
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className={labelCls}>Email Address</label>
                <div className="relative">
                  <LuMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" size={15} />
                  <input type="email" id="email" {...register("email", { required: "Email is required" })}
                    className={inputCls} placeholder="your@email.com" />
                </div>
                {errors.email && <p className="mt-1.5 text-xs text-red-400 font-semibold">{errors.email.message}</p>}
              </div>

              {/* Photo URL */}
              <div>
                <label htmlFor="photo" className={labelCls}>Photo URL</label>
                <div className="relative">
                  <LuImage className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" size={15} />
                  <input type="text" id="photo" {...register("photo", { required: "Photo URL is required" })}
                    className={inputCls} placeholder="https://example.com/photo.jpg" />
                </div>
                {errors.photo && <p className="mt-1.5 text-xs text-red-400 font-semibold">{errors.photo.message}</p>}
              </div>

              {/* Role */}
              <div>
                <label htmlFor="role" className={labelCls}>Select Role</label>
                <select id="role" {...register("role", { required: "Role is required" })}
                  className="w-full px-4 py-3.5 bg-[#0a0a0a]/80 border border-white/10 rounded-xl focus:outline-none focus:border-fuchsia-500/60 focus:ring-1 focus:ring-fuchsia-500/40 text-white transition-all font-medium"
                >
                  <option value="" disabled className="bg-[#0a0a0a]">Select your role</option>
                  <option value="Worker" className="bg-[#0a0a0a]">🛠 Worker — Earn coins by completing tasks</option>
                  <option value="Buyer" className="bg-[#0a0a0a]">💼 Buyer — Post tasks and get them done</option>
                </select>
                {errors.role && <p className="mt-1.5 text-xs text-red-400 font-semibold">{errors.role.message}</p>}
              </div>

              {/* Password */}
              <div>
                <label htmlFor="password" className={labelCls}>Password</label>
                <div className="relative">
                  <LuLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" size={15} />
                  <input type="password" id="password"
                    {...register("password", {
                      required: "Password is required",
                      minLength: { value: 6, message: "Min. 6 characters" },
                      validate: (v) => {
                        if (!/[A-Z]/.test(v)) return "Must include an uppercase letter";
                        if (!/[a-z]/.test(v)) return "Must include a lowercase letter";
                        if (!/\d/.test(v)) return "Must include a number";
                        return true;
                      }
                    })}
                    className={inputCls} placeholder="••••••••" />
                </div>
                {errors.password && <p className="mt-1.5 text-xs text-red-400 font-semibold">{errors.password.message}</p>}
              </div>

              <motion.button
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full py-4 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-black text-lg hover:from-violet-500 hover:to-fuchsia-500 transition-all shadow-[0_0_25px_rgba(217,70,239,0.3)] hover:shadow-[0_0_35px_rgba(217,70,239,0.5)] flex items-center justify-center gap-2 group relative overflow-hidden mt-2"
              >
                <div className="absolute inset-0 bg-white/10 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300" />
                <span className="relative flex items-center gap-2">Create Account <LuArrowRight className="group-hover:translate-x-0.5 transition-transform" /></span>
              </motion.button>
            </form>
          </div>
        </motion.div>

        {/* Right — Brand Panel */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="hidden lg:flex flex-col justify-center px-12 py-16 order-2"
        >
          <Link to="/" className="flex items-center gap-2.5 mb-12 group w-fit">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 to-fuchsia-600 flex items-center justify-center shadow-[0_0_20px_rgba(217,70,239,0.4)]">
              <LuCoins className="text-white text-xl" />
            </div>
            <span className="text-2xl font-extrabold font-outfit tracking-tight text-white">
              Task<span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-fuchsia-400">Hub</span>
            </span>
          </Link>

          <h1 className="text-5xl font-extrabold font-outfit text-white leading-tight mb-6">
            Start earning or<br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-fuchsia-400">scale your business</span>
          </h1>
          <p className="text-gray-400 font-medium leading-relaxed mb-12 max-w-sm">
            Join thousands of workers and buyers on the fastest growing micro-task platform. It's free to start.
          </p>

          {[
            { icon: <LuCoins size={16} className="text-cyan-400" />, color: 'bg-cyan-500/10 border-cyan-500/20', text: 'Workers get 10 coins free on sign up' },
            { icon: <LuBriefcase size={16} className="text-violet-400" />, color: 'bg-violet-500/10 border-violet-500/20', text: 'Buyers get 50 coins to kickstart tasks' },
          ].map(({ icon, color, text }, i) => (
            <div key={i} className="flex items-center gap-3 mb-4">
              <div className={`w-8 h-8 rounded-lg border ${color} flex items-center justify-center shrink-0`}>
                {icon}
              </div>
              <span className="text-gray-400 font-semibold text-sm">{text}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default SignUp;