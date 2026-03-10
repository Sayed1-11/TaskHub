import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../providers/AuthProviders";
import { motion, AnimatePresence } from "framer-motion";
import Swal from "sweetalert2";
import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import useAxiosSecure from "../hooks/useAxiosSecure";
import {
  LuWallet, LuShieldCheck, LuZap, LuGem, LuCrown,
  LuCircleAlert, LuX, LuLock, LuSparkles, LuCoins,
} from "react-icons/lu";
import { LuPackagePlus } from "react-icons/lu";

const Purchase = () => {
  const { Quser } = useContext(AuthContext);
  const email = Quser?.email;
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [processing, setProcessing] = useState(false);
  const stripe = useStripe();
  const elements = useElements();
  const axiosSecure = useAxiosSecure();

  const coinPackages = [
    {
      coins: 10, price: 1, label: "Starter", icon: <LuZap size={22} />,
      gradient: "from-emerald-400 to-teal-500",
      glow: "shadow-emerald-500/20",
      border: "hover:border-emerald-500/30",
      badge: null,
    },
    {
      coins: 150, price: 10, label: "Bronze", icon: <LuPackagePlus size={22} />,
      gradient: "from-amber-500 to-orange-600",
      glow: "shadow-amber-500/20",
      border: "hover:border-amber-500/30",
      badge: null,
    },
    {
      coins: 500, price: 20, label: "Silver", icon: <LuGem size={22} />,
      gradient: "from-violet-500 to-fuchsia-500",
      glow: "shadow-fuchsia-500/20",
      border: "hover:border-fuchsia-500/30",
      badge: "Popular",
    },
    {
      coins: 1000, price: 35, label: "Gold", icon: <LuCrown size={22} />,
      gradient: "from-yellow-400 to-amber-500",
      glow: "shadow-amber-500/20",
      border: "hover:border-yellow-500/30",
      badge: "Best Value",
    },
  ];

  useEffect(() => {
    const fetchUser = async () => {
      try {
        if (!email) return;
        const token = localStorage.getItem("access-token");
        const response = await axiosSecure.get(`/users?email=${email}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUser(response.data);
      } catch (error) {
        console.error("Error fetching user:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, [email, axiosSecure]);

  const handlePurchase = (pkg) => {
    setSelectedPackage(pkg);
    setShowModal(true);
  };

  const handleConfirmPurchase = async () => {
    if (!stripe || !elements) return;
    setProcessing(true);

    try {
      const cardElement = elements.getElement(CardElement);
      if (!cardElement) throw new Error("Payment gateway inactive");

      const { error, paymentMethod } = await stripe.createPaymentMethod({
        type: "card",
        card: cardElement,
      });

      if (error) {
        Swal.fire({ title: "Transaction Failed", text: error.message, icon: "error", background: "#0a0a0a", color: "#fff", confirmButtonColor: "#9333ea" });
        return;
      }

      const token = localStorage.getItem("access-token");
      const response = await axiosSecure.post("/create-payment-intent", {
        paymentMethodId: paymentMethod.id,
        price: selectedPackage.price,
        coins: selectedPackage.coins,
        currency: "usd",
        email: Quser.email,
        userId: user._id,
      }, { headers: { authorization: `Bearer ${token}` } });

      if (response.data) {
        await axiosSecure.post("/checkout", {
          paymentMethodId: paymentMethod.id,
          price: selectedPackage.price,
          coins: selectedPackage.coins,
          currency: "usd",
          email: Quser.email,
          userId: user._id,
          createdat: new Date(),
        }, { headers: { authorization: `Bearer ${token}` } });

        await axiosSecure.patch(`/users?email=${email}`, {
          balance: selectedPackage.coins + user.balance,
        }, { headers: { authorization: `Bearer ${token}` } });

        Swal.fire({
          title: "Coins Acquired!",
          text: `${selectedPackage.coins} coins added to your wallet.`,
          icon: "success",
          background: "#0a0a0a",
          color: "#fff",
          confirmButtonColor: "#9333ea",
        });
        setUser(prev => ({ ...prev, balance: prev.balance + selectedPackage.coins }));
      }
    } catch (error) {
      Swal.fire({ title: "System Error", text: error.message, icon: "error", background: "#0a0a0a", color: "#fff", confirmButtonColor: "#9333ea" });
    } finally {
      setProcessing(false);
      setShowModal(false);
    }
  };

  return (
    <div className="min-h-screen pb-20 relative overflow-hidden selection:bg-fuchsia-500/30">
      {/* Ambient glows */}
      <div className="absolute top-0 right-0 w-[45%] h-[45%] bg-fuchsia-600/8 blur-[160px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[35%] h-[35%] bg-violet-600/6 blur-[140px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 pt-16 relative z-10">

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-fuchsia-500/20 to-violet-500/20 border border-fuchsia-500/30 text-fuchsia-400 text-[10px] font-black uppercase tracking-widest mb-6 shadow-[0_0_15px_rgba(217,70,239,0.15)]"
          >
            <LuCoins size={12} /> Coin Store
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-extrabold font-outfit text-white mb-4 tracking-tight"
          >
            Expand Your{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-fuchsia-400">
              Coin Vault
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-500 font-medium"
          >
            Purchase credits instantly and deploy missions to top-tier workers worldwide.
          </motion.p>
        </div>

        {/* Balance Card */}
        {user && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-sm mx-auto mb-14 glass-card p-6 border-white/5 bg-white/[0.02] flex items-center justify-between rounded-2xl border-l-2 border-l-fuchsia-500/50"
          >
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-fuchsia-500/15 flex items-center justify-center text-fuchsia-400">
                <LuWallet size={22} />
              </div>
              <div>
                <p className="text-[10px] font-black text-gray-600 uppercase tracking-widest mb-0.5">Current Balance</p>
                <p className="text-xl font-black text-white font-mono">
                  {user.balance || 0} <span className="text-xs text-gray-500 font-normal">Coins</span>
                </p>
              </div>
            </div>
            <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]" />
          </motion.div>
        )}

        {/* Package Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {coinPackages.map((pkg, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              whileHover={{ y: -8 }}
              className="group relative"
            >
              {/* Badge */}
              {pkg.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10 px-3 py-1 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white text-[10px] font-black uppercase tracking-widest shadow-lg">
                  {pkg.badge}
                </div>
              )}

              {/* Glow halo */}
              <div className={`absolute inset-0 bg-gradient-to-b from-fuchsia-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl blur-xl`} />

              <div className={`glass-card relative h-full flex flex-col p-8 border-white/5 bg-white/[0.02] ${pkg.border} group-hover:bg-white/[0.04] transition-all text-center rounded-2xl`}>
                {/* Icon */}
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${pkg.gradient} mx-auto mb-6 flex items-center justify-center text-white shadow-lg ${pkg.glow}`}>
                  {pkg.icon}
                </div>

                <p className="text-[10px] font-black text-gray-600 uppercase tracking-widest mb-2">{pkg.label} Pack</p>
                <p className="text-3xl font-black text-white font-outfit mb-1">
                  {pkg.coins} <span className="text-sm text-gray-500 font-normal">Coins</span>
                </p>
                <p className="text-sm font-bold text-fuchsia-400 mb-8">${pkg.price} USD</p>

                <button
                  onClick={() => handlePurchase(pkg)}
                  className="mt-auto w-full py-4 rounded-2xl bg-white/5 border border-white/8 text-white text-sm font-black group-hover:bg-gradient-to-r group-hover:from-violet-600 group-hover:to-fuchsia-600 group-hover:border-transparent transition-all shadow-lg group-hover:shadow-fuchsia-500/25"
                >
                  Buy Now
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Payment Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowModal(false)}
              className="absolute inset-0 bg-black/70 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              className="relative glass-card max-w-md w-full bg-[#0d0d0d] border-white/8 overflow-hidden shadow-2xl rounded-3xl"
            >
              {/* Modal Header */}
              <div className="p-7 border-b border-white/5 flex justify-between items-center">
                <div>
                  <h2 className="text-lg font-black text-white font-outfit">Confirm Purchase</h2>
                  <p className="text-[10px] text-gray-600 font-bold uppercase tracking-widest mt-0.5">
                    Order Ref: #{Math.random().toString(36).substr(2, 6).toUpperCase()}
                  </p>
                </div>
                <button
                  onClick={() => setShowModal(false)}
                  className="text-gray-600 hover:text-white transition-colors p-1.5 rounded-lg hover:bg-white/5"
                >
                  <LuX size={20} />
                </button>
              </div>

              <div className="p-7 space-y-6">
                {/* Order Summary */}
                <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/5 grid grid-cols-2 gap-6">
                  <div>
                    <p className="text-[10px] font-black text-gray-600 uppercase tracking-widest mb-1">You Get</p>
                    <p className="text-lg font-black text-white font-outfit">
                      {selectedPackage?.coins} <span className="text-xs font-normal text-gray-500">Coins</span>
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-gray-600 uppercase tracking-widest mb-1">You Pay</p>
                    <p className="text-lg font-black text-fuchsia-400 font-mono">${selectedPackage?.price}.00</p>
                  </div>
                </div>

                {/* Card Input */}
                <div>
                  <label className="block text-[10px] font-black text-gray-600 uppercase tracking-widest mb-3 flex items-center gap-2">
                    <LuLock size={11} className="text-fuchsia-400" /> Card Details
                  </label>
                  <div className="p-4 rounded-xl bg-[#0a0a0a] border border-white/10 focus-within:border-fuchsia-500/50 transition-all">
                    <CardElement
                      options={{
                        style: {
                          base: {
                            fontSize: "15px",
                            color: "#ffffff",
                            fontFamily: "'Inter', sans-serif",
                            "::placeholder": { color: "#4b5563" },
                          },
                          invalid: { color: "#ef4444" },
                        },
                        hidePostalCode: true,
                      }}
                    />
                  </div>
                </div>

                <p className="text-[10px] text-gray-700 font-bold text-center uppercase tracking-wider">
                  256-bit SSL Secured · Powered by Stripe
                </p>

                <button
                  onClick={handleConfirmPurchase}
                  disabled={!stripe || processing}
                  className="w-full py-5 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-black rounded-2xl shadow-[0_0_25px_rgba(217,70,239,0.3)] hover:shadow-[0_0_40px_rgba(217,70,239,0.5)] hover:from-violet-500 hover:to-fuchsia-500 disabled:opacity-50 disabled:grayscale transition-all flex items-center justify-center gap-3"
                >
                  {processing ? (
                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <><LuShieldCheck size={18} /> Confirm Payment</>
                  )}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Purchase;
