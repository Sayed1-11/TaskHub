import { useContext } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import Swal from 'sweetalert2';
import { AuthContext } from "../providers/AuthProviders";
import { FaGoogle } from "react-icons/fa";
import { LuMail, LuLock, LuArrowRight, LuCoins, LuShieldCheck } from "react-icons/lu";
import { motion } from "framer-motion";
import useAxiosSecure from "../hooks/useAxiosSecure";
import { useQueryClient, useQuery } from '@tanstack/react-query';

const Login = () => {
  const { userLogin, GoogleLogin, setUser, setLoading, Quser } = useContext(AuthContext);
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const axiosSecure = useAxiosSecure();
  const { register, handleSubmit, formState: { errors } } = useForm();

  const fetchUserByEmail = async ({ queryKey }) => {
    const [_, email] = queryKey;
    try {
      const token = localStorage.getItem('access-token');
      if (!token) throw new Error('No access token found');
      const response = await axiosSecure.get(`/users?email=${email}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch user data');
    }
  };

  const { data: userData } = useQuery({
    queryKey: ['user', Quser?.email],
    queryFn: fetchUserByEmail,
    enabled: !!Quser?.email,
    staleTime: 5 * 60 * 1000
  });

  const handleGoogleLogin = async () => {
    try {
      setLoading(true);
      const result = await GoogleLogin();
      setUser(result.user);
      showSuccessAlert(result.user);
    } catch (error) {
      showErrorAlert(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (data) => {
    try {
      setLoading(true);
      const result = await userLogin(data);
      setUser(result.user);
      showSuccessAlert(result.user);
    } catch (error) {
      showErrorAlert(error.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  const showSuccessAlert = async (user) => {
    try {
      await Swal.fire({
        title: "Login Successful!",
        icon: "success",
        showConfirmButton: false,
        timer: 1500,
        background: '#0a0a0a',
        color: '#fff'
      });
      let userData;
      try {
        userData = await queryClient.fetchQuery({
          queryKey: ['user', user?.email],
          queryFn: () => fetchUserByEmail({ queryKey: ['user', user?.email] }),
          staleTime: 5 * 60 * 1000
        });
      } catch {
        userData = { email: user.email };
      }
      navigate(userData?.role === 'Admin' ? '/admin-dashboard' : '/');
    } catch {
      navigate('/');
    }
  };

  const showErrorAlert = (message) => {
    Swal.fire({
      title: "Sign In Failed",
      text: message,
      icon: "error",
      background: '#0a0a0a',
      color: '#fff',
      confirmButtonColor: '#9333ea'
    });
  };

  const inputCls = "w-full pl-11 pr-4 py-3.5 bg-[#0a0a0a]/80 border border-white/10 rounded-xl focus:outline-none focus:border-fuchsia-500/60 focus:ring-1 focus:ring-fuchsia-500/40 text-white placeholder:text-gray-700 transition-all font-medium";

  return (
    <section className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden selection:bg-fuchsia-500/30">
      {/* Background glows */}
      <div className="absolute -top-[20%] -left-[10%] w-[60%] h-[60%] bg-fuchsia-600/10 blur-[160px] rounded-full pointer-events-none" />
      <div className="absolute -bottom-[20%] -right-[10%] w-[60%] h-[60%] bg-violet-600/10 blur-[160px] rounded-full pointer-events-none" />

      <div className="relative w-full max-w-6xl grid lg:grid-cols-2 gap-8 items-center z-10">

        {/* Left — Brand Panel */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="hidden lg:flex flex-col justify-center px-12 py-16"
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
            Welcome back to<br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-fuchsia-400">your dashboard</span>
          </h1>
          <p className="text-gray-400 font-medium leading-relaxed mb-12 max-w-sm">
            Sign in to access your tasks, track earnings, and manage everything from one place.
          </p>

          {[
            { icon: <LuShieldCheck size={16} />, text: 'Bank-level 256-bit SSL encryption' },
            { icon: <LuCoins size={16} />, text: 'Instant coin settlements on approval' },
          ].map(({ icon, text }, i) => (
            <div key={i} className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-fuchsia-500/10 border border-fuchsia-500/20 flex items-center justify-center text-fuchsia-400 shrink-0">
                {icon}
              </div>
              <span className="text-gray-400 font-semibold text-sm">{text}</span>
            </div>
          ))}
        </motion.div>

        {/* Right — Form Panel */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="w-full"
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
                Sign In
              </div>
              <h2 className="text-3xl font-extrabold font-outfit text-white">Welcome back</h2>
              <p className="text-gray-500 mt-2 font-medium">
                Don't have an account?{' '}
                <Link to="/signup" className="text-fuchsia-400 hover:text-fuchsia-300 font-bold transition-colors">
                  Create one free
                </Link>
              </p>
            </div>

            {/* Google */}
            <button
              onClick={handleGoogleLogin}
              className="w-full flex items-center justify-center gap-3 px-6 py-3.5 mb-6 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] transition-all border border-white/10 hover:border-white/20 font-bold text-white group"
            >
              <FaGoogle className="text-rose-400" size={18} />
              <span>Continue with Google</span>
            </button>

            <div className="flex items-center gap-4 mb-6">
              <div className="flex-1 h-px bg-white/5" />
              <span className="text-[11px] font-black text-gray-600 uppercase tracking-widest">or email</span>
              <div className="flex-1 h-px bg-white/5" />
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit(handleLogin)} className="space-y-5">
              <div>
                <label htmlFor="email" className="block mb-2 text-[11px] font-black text-gray-500 uppercase tracking-widest">Email Address</label>
                <div className="relative">
                  <LuMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" size={16} />
                  <input type="email" id="email" {...register("email", { required: "Email is required" })}
                    className={inputCls} placeholder="your@email.com" />
                </div>
                {errors.email && <p className="mt-1.5 text-xs text-red-400 font-semibold">{errors.email.message}</p>}
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <label htmlFor="password" className="text-[11px] font-black text-gray-500 uppercase tracking-widest">Password</label>
                  <Link to="#" className="text-[11px] font-bold text-fuchsia-400 hover:text-fuchsia-300 transition-colors">Forgot?</Link>
                </div>
                <div className="relative">
                  <LuLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" size={16} />
                  <input type="password" id="password" {...register("password", { required: "Password is required" })}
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
                <span className="relative flex items-center gap-2">Sign In <LuArrowRight className="group-hover:translate-x-0.5 transition-transform" /></span>
              </motion.button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Login;