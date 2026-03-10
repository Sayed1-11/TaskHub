import React from 'react';
import { motion } from "framer-motion";
import { FaQuoteLeft, FaStar } from "react-icons/fa";
import { LuArrowRight, LuMessageSquare } from "react-icons/lu";

const testimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    role: 'Business Owner',
    content: 'TaskHub has been a game-changer for my startup. The quality of micro-tasks completed is consistently high and the cost is unbeatable.',
    rating: 5,
    image: 'https://randomuser.me/api/portraits/women/44.jpg'
  },
  {
    id: 2,
    name: 'Michael Chen',
    role: 'Top Rated Earner',
    content: 'I have tried many platforms, but none offer the same level of transparency and instant payouts as TaskHub. Truly professional.',
    rating: 5,
    image: 'https://randomuser.me/api/portraits/men/32.jpg'
  },
  {
    id: 3,
    name: 'Emma Rodriguez',
    role: 'Project Manager',
    content: 'The interface is so intuitive! Managing 100+ small tasks used to be a nightmare, but now it is literally a one-click process.',
    rating: 5,
    image: 'https://randomuser.me/api/portraits/women/63.jpg'
  }
];

const Testimonials = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute bottom-0 right-0 w-[50%] h-[50%] bg-fuchsia-600/8 blur-[150px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-fuchsia-500/20 to-violet-500/20 border border-fuchsia-500/30 text-fuchsia-400 text-[10px] font-black uppercase tracking-widest mb-5 shadow-[0_0_15px_rgba(217,70,239,0.15)]"
          >
            <LuMessageSquare size={12} /> Wall of Love
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-extrabold font-outfit text-white mb-4"
          >
            Trusted by <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-fuchsia-400">Thousands</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 font-medium"
          >
            Don't just take our word for it. Here's what our global community of earners and business owners has to say.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-8 flex flex-col h-full hover:border-fuchsia-500/20 hover:bg-white/[0.04] transition-all group rounded-2xl border-white/5"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <FaStar key={i} className="text-yellow-400" size={14} />
                ))}
              </div>

              {/* Quote */}
              <div className="relative mb-8 flex-1">
                <FaQuoteLeft className="absolute -top-3 -left-1 text-fuchsia-500/10 text-5xl group-hover:text-fuchsia-500/20 transition-colors" />
                <p className="relative text-gray-300 font-medium leading-relaxed italic">
                  "{testimonial.content}"
                </p>
              </div>

              {/* Author */}
              <div className="mt-auto flex items-center gap-4 pt-6 border-t border-white/5">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-fuchsia-500/20"
                />
                <div>
                  <h4 className="font-bold text-white font-outfit">{testimonial.name}</h4>
                  <p className="text-[10px] font-black text-gray-600 uppercase tracking-widest">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-16 text-center"
        >
          <button className="inline-flex items-center gap-2 text-fuchsia-400 font-bold hover:gap-4 transition-all group">
            Read all 2,000+ reviews <LuArrowRight className="group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;