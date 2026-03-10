import React, { useState, useEffect, useContext } from "react";
import { motion } from "framer-motion";
import { toast } from "react-hot-toast";
import { AuthContext } from "../providers/AuthProviders";
import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import Swal from "sweetalert2";
import useAxiosSecure from "../hooks/useAxiosSecure";
import { LuCoins, LuCreditCard, LuArrowRight, LuWallet } from "react-icons/lu";

const WithDrawls = () => {
  const { Quser } = useContext(AuthContext);
  const email = Quser?.email;
  const [totalCoins, setTotalCoins] = useState(0);
  const [withdrawalData, setWithdrawalData] = useState({
    coinToWithdraw: 0,
    withdrawAmount: 0,
    accountNumber: "",
  });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const stripe = useStripe();
  const elements = useElements();
  const [user, setUser] = useState(null);
  const axiosSecure = useAxiosSecure();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        if (!email) return;
        const token = localStorage.getItem("access-token");
        const response = await axiosSecure.get(`/users?email=${email}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUser(response.data);
        setTotalCoins(response.data.balance);
      } catch (error) {
        console.error('Error fetching user:', error);
        Swal.fire({ title: 'Error!', text: 'Failed to load user data', icon: 'error' });
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, [email]);

  const handleCoinChange = (e) => {
    const coins = parseInt(e.target.value) || 0;
    setWithdrawalData({ ...withdrawalData, coinToWithdraw: coins, withdrawAmount: coins / 20 });
  };

  const handleWithdrawalSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;
    if (withdrawalData.coinToWithdraw > totalCoins) { toast.error("You cannot withdraw more coins than you have"); return; }
    if (withdrawalData.coinToWithdraw < 200) { toast.error("Minimum withdrawal amount is 200 coins ($10)"); return; }

    setSubmitting(true);
    const cardElement = elements.getElement(CardElement);
    const { error } = await stripe.createPaymentMethod({ type: "card", card: cardElement });

    if (error) {
      Swal.fire({ title: 'Payment Failed', text: error.message, icon: 'error' });
      setSubmitting(false);
      return;
    }

    try {
      const token = localStorage.getItem("access-token");
      const response = await axiosSecure.post('/create-payment-intent', {
        price: withdrawalData.withdrawAmount,
        email: Quser.email,
        userId: user._id,
        status: "pending",
      }, { headers: { Authorization: `Bearer ${token}` } });
      console.log("paymentIntent", response);
      Swal.fire({ title: 'Withdrawal Requested!', text: 'Your request is being processed.', icon: 'success', background: '#0a0a0a', color: '#fff', confirmButtonColor: '#9333ea' });
    } catch (err) {
      toast.error("Request failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="py-16 min-h-screen selection:bg-fuchsia-500/30 selection:text-fuchsia-100">
      <div className="container mx-auto px-6">

        {/* Page Header */}
        <div className="mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-fuchsia-500/20 to-violet-500/20 border border-fuchsia-500/30 text-fuchsia-400 text-[10px] font-black uppercase tracking-widest mb-5 shadow-[0_0_15px_rgba(217,70,239,0.15)]"
          >
            <LuWallet size={12} /> Payout Center
          </motion.div>
          <h1 className="text-4xl md:text-5xl font-extrabold font-outfit text-white tracking-tight">
            Withdraw <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-fuchsia-400">Earnings</span>
          </h1>
          <p className="text-gray-400 mt-3 font-medium">Convert your earned coins into real money.</p>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-fuchsia-500"></div>
          </div>
        ) : (
          <div className="max-w-2xl mx-auto space-y-6">

            {/* Balance Card */}
            <div className="glass-card rounded-3xl p-8 border border-white/5 shadow-2xl">
              <h2 className="text-[11px] font-black text-gray-500 uppercase tracking-widest mb-6">Your Balance</h2>
              <div className="flex items-center justify-around gap-6">
                <div className="text-center">
                  <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mx-auto mb-3 shadow-[0_0_20px_rgba(245,158,11,0.1)]">
                    <LuCoins size={26} />
                  </div>
                  <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">Total Coins</p>
                  <p className="text-3xl font-black text-white font-mono">{totalCoins}</p>
                </div>
                <div className="w-px h-16 bg-white/5"></div>
                <div className="text-center">
                  <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mx-auto mb-3 shadow-[0_0_20px_rgba(6,182,212,0.1)]">
                    <LuWallet size={26} />
                  </div>
                  <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">Withdrawable</p>
                  <p className="text-3xl font-black bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-400">
                    ${(totalCoins / 20).toFixed(2)}
                  </p>
                </div>
              </div>
              <p className="text-[10px] text-gray-600 mt-6 text-center font-semibold uppercase tracking-widest border-t border-white/5 pt-4">
                Minimum: 200 coins ($10) &nbsp;·&nbsp; Rate: 20 coins = $1
              </p>
            </div>

            {/* Withdrawal Form */}
            <div className="glass-card rounded-3xl p-8 border border-white/5 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-fuchsia-500/10 blur-[60px] pointer-events-none"></div>
              <h2 className="text-[11px] font-black text-gray-500 uppercase tracking-widest mb-8">Withdrawal Details</h2>

              <form onSubmit={handleWithdrawalSubmit} className="space-y-6 relative">
                <div>
                  <label htmlFor="coinToWithdraw" className="block text-[11px] font-black text-gray-500 uppercase tracking-widest mb-3">
                    Coins to Withdraw
                  </label>
                  <input
                    type="number"
                    id="coinToWithdraw"
                    min="0"
                    max={totalCoins}
                    value={withdrawalData.coinToWithdraw}
                    onChange={handleCoinChange}
                    className="w-full bg-[#0a0a0a]/80 border border-white/10 rounded-xl px-5 py-4 text-white placeholder:text-gray-700 focus:outline-none focus:border-fuchsia-500/50 focus:ring-1 focus:ring-fuchsia-500/50 transition-all font-mono text-lg"
                    placeholder="e.g. 500"
                  />
                </div>

                <div>
                  <label htmlFor="withdrawAmount" className="block text-[11px] font-black text-gray-500 uppercase tracking-widest mb-3">
                    You Will Receive ($)
                  </label>
                  <input
                    type="text"
                    id="withdrawAmount"
                    value={`$${withdrawalData.withdrawAmount.toFixed(2)}`}
                    readOnly
                    className="w-full bg-white/[0.02] border border-white/5 rounded-xl px-5 py-4 cursor-not-allowed font-mono text-xl font-bold text-gray-400"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-black text-gray-500 uppercase tracking-widest mb-3 flex items-center gap-2">
                    <LuCreditCard size={12} /> Card Details
                  </label>
                  <div className="w-full bg-[#0a0a0a]/80 border border-white/10 rounded-xl px-5 py-5 focus-within:border-fuchsia-500/50 focus-within:ring-1 focus-within:ring-fuchsia-500/50 transition-all">
                    <CardElement
                      options={{
                        style: {
                          base: {
                            fontSize: "16px",
                            color: "#ffffff",
                            fontFamily: "Inter, sans-serif",
                            "::placeholder": { color: "#6b7280" },
                            backgroundColor: "transparent",
                          },
                          invalid: { color: "#f43f5e" },
                        },
                        hidePostalCode: true,
                      }}
                    />
                  </div>
                </div>

                {totalCoins >= 200 ? (
                  <button
                    type="submit"
                    disabled={withdrawalData.coinToWithdraw < 200 || submitting}
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-black text-lg hover:from-violet-500 hover:to-fuchsia-500 disabled:opacity-50 disabled:grayscale transition-all shadow-[0_0_25px_rgba(217,70,239,0.3)] hover:shadow-[0_0_35px_rgba(217,70,239,0.5)] flex items-center justify-center gap-3 group relative overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-white/10 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300"></div>
                    <span className="relative flex items-center gap-2">
                      {submitting ? <span className="animate-spin w-5 h-5 border-2 border-white/30 border-t-white rounded-full" /> : <><LuWallet /> Request Withdrawal <LuArrowRight className="group-hover:translate-x-1 transition-transform" /></>}
                    </span>
                  </button>
                ) : (
                  <div className="text-center py-4 bg-red-500/10 rounded-xl border border-red-500/20 text-red-400 font-bold text-sm">
                    Insufficient coins — You need at least 200 coins ($10) to withdraw
                  </div>
                )}
              </form>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default WithDrawls;
