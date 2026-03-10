import React from 'react';
import { motion } from 'framer-motion';

const GlobalBackground = () => {
    return (
        <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden bg-[#0a0a0a]">
            {/* Grainy Noise Overlay */}
            <div className="absolute inset-0 opacity-20 mix-blend-overlay">
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
            </div>
            
            {/* Floating particles */}
            {[...Array(15)].map((_, i) => (
                <motion.div
                    key={i}
                    initial={{
                        x: Math.random() * 100,
                        y: Math.random() * 100,
                        opacity: 0
                    }}
                    animate={{
                        x: [null, Math.random() * 100 - 50],
                        y: [null, Math.random() * 100 - 50],
                        opacity: [0, 0.3, 0]
                    }}
                    transition={{
                        duration: Math.random() * 15 + 10,
                        repeat: Infinity,
                        repeatType: "reverse"
                    }}
                    className="absolute w-1.5 h-1.5 rounded-full bg-fuchsia-500/50 shadow-[0_0_10px_rgba(217,70,239,0.8)]"
                    style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`
                    }}
                />
            ))}
        </div>
    );
};

export default GlobalBackground;
