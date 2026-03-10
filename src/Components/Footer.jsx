import React from 'react';
import { FaTwitter, FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa';
import { LuCoins, LuMail, LuPhone, LuMapPin, LuArrowRight } from 'react-icons/lu';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="text-gray-400 pt-20 pb-10 border-t border-white/5 relative overflow-hidden selection:bg-fuchsia-500/30">
      {/* Decorative background glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-fuchsia-600/5 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-violet-600/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">

          {/* Brand Section */}
          <div className="space-y-6 lg:col-span-1">
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 to-fuchsia-600 flex items-center justify-center shadow-[0_0_20px_rgba(217,70,239,0.3)] group-hover:shadow-[0_0_30px_rgba(217,70,239,0.5)] transition-all">
                <LuCoins className="text-white text-xl" />
              </div>
              <span className="text-2xl font-extrabold font-outfit tracking-tight text-white">
                Task<span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-fuchsia-400">Hub</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed max-w-xs text-gray-500">
              The world's leading micro-tasking platform. Empowering earners and businesses through seamless digital collaboration.
            </p>
            <div className="flex gap-3">
              {[FaTwitter, FaGithub, FaLinkedin, FaInstagram].map((Icon, idx) => (
                <a
                  key={idx}
                  href="#"
                  className="w-9 h-9 rounded-lg bg-white/[0.03] flex items-center justify-center hover:bg-gradient-to-br hover:from-violet-600 hover:to-fuchsia-600 hover:text-white hover:border-transparent hover:shadow-[0_0_12px_rgba(217,70,239,0.3)] transition-all duration-300 border border-white/10"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-black font-outfit mb-6 uppercase tracking-widest text-[11px]">Platform</h4>
            <ul className="space-y-4 text-sm font-medium">
              {[
                { to: '/tasklist', label: 'Find Tasks' },
                { to: '/addtask', label: 'Post a Task' },
                { to: '/purchase', label: 'Buy Coins' },
                { to: '/withdrawals', label: 'Withdraw Earnings' },
              ].map(({ to, label }) => (
                <li key={label}>
                  <Link to={to} className="hover:text-fuchsia-400 transition-colors flex items-center gap-1.5 group">
                    <span className="w-0 group-hover:w-3 overflow-hidden transition-all duration-300">
                      <LuArrowRight size={12} className="text-fuchsia-400" />
                    </span>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-black font-outfit mb-6 uppercase tracking-widest text-[11px]">Company</h4>
            <ul className="space-y-4 text-sm font-medium">
              {['About Us', 'How it Works', 'Privacy Policy', 'Terms of Service'].map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-violet-400 transition-colors flex items-center gap-1.5 group">
                    <span className="w-0 group-hover:w-3 overflow-hidden transition-all duration-300">
                      <LuArrowRight size={12} className="text-violet-400" />
                    </span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-black font-outfit mb-6 uppercase tracking-widest text-[11px]">Get in Touch</h4>
            <div className="space-y-4 text-sm">
              <div className="flex items-center gap-3 group">
                <div className="w-8 h-8 rounded-lg bg-fuchsia-500/10 border border-fuchsia-500/20 flex items-center justify-center shrink-0">
                  <LuMail className="text-fuchsia-400" size={14} />
                </div>
                <span className="group-hover:text-white transition-colors">support@taskhub.com</span>
              </div>
              <div className="flex items-center gap-3 group">
                <div className="w-8 h-8 rounded-lg bg-violet-500/10 border border-violet-500/20 flex items-center justify-center shrink-0">
                  <LuPhone className="text-violet-400" size={14} />
                </div>
                <span className="group-hover:text-white transition-colors">+880 1712-345678</span>
              </div>
              <div className="flex items-center gap-3 group">
                <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center shrink-0">
                  <LuMapPin className="text-cyan-400" size={14} />
                </div>
                <span className="group-hover:text-white transition-colors">Dhaka, Bangladesh</span>
              </div>
            </div>

            {/* Newsletter mini */}
            <div className="mt-8">
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="flex-1 min-w-0 bg-white/[0.03] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-gray-700 focus:outline-none focus:border-fuchsia-500/50 transition-all"
                />
                <button className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-bold text-sm shadow-[0_0_12px_rgba(217,70,239,0.2)] hover:shadow-[0_0_20px_rgba(217,70,239,0.4)] transition-all shrink-0">
                  Join
                </button>
              </div>
              <p className="text-[10px] text-gray-700 mt-2 uppercase tracking-widest">Get updates &amp; new task alerts</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[10px] font-black uppercase tracking-widest text-gray-700">
            © {currentYear} TaskHub Industries. All Rights Reserved.
          </p>
          <div className="flex gap-2">
            {['Status', 'Cookies', 'Security'].map((item) => (
              <a
                key={item}
                href="#"
                className="px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest text-gray-700 hover:text-fuchsia-400 hover:bg-fuchsia-500/5 border border-transparent hover:border-fuchsia-500/10 transition-all"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;