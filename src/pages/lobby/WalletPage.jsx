import { useState } from "react";
import LobbyLayout from "../../components/layout/LobbyLayout";
import { Wallet, Plus, ArrowUpRight, ArrowDownLeft, TrendingUp, Info, AlertTriangle, Clock, HelpCircle } from "lucide-react";

export default function WalletPage() {
    const [balance] = useState({
        total: 150.00,
        deposit: 50.00,
        winnings: 100.00,
        bonus: 25.00,
    });

    const [kycStatus] = useState("VERIFIED"); // MOCK: PENDING, VERIFIED, REJECTED
    const MIN_WITHDRAW = 100;
    const MAX_ADD_AMOUNT = 2000;

    const [addAmount, setAddAmount] = useState("");
    const [showAddMoney, setShowAddMoney] = useState(false);

    const handleAddAmountChange = (e) => {
        const val = e.target.value;
        if (Number(val) > MAX_ADD_AMOUNT) return;
        setAddAmount(val);
    };

    return (
        <LobbyLayout>
            <div className="max-w-2xl mx-auto px-4 py-8 pb-24">
                <h1 className="text-2xl font-bold mb-6 flex items-center gap-2">
                    <Wallet className="text-yellow-500" /> My Wallet
                </h1>

                {/* Total Balance Card */}
                <div className="bg-gradient-to-br from-[#1E1E28] to-[#16161E] rounded-2xl border border-white/10 p-6 relative overflow-hidden shadow-2xl">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-500/10 rounded-full blur-[60px]" />

                    <div className="relative z-10 flex justify-between items-start mb-6">
                        <div>
                            <p className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-1 flex items-center gap-1">
                                Total Playable Cash <HelpCircle size={12} className="text-gray-500" />
                            </p>
                            <h2 className="text-4xl font-black text-white tracking-tight">₹{balance.total.toFixed(2)}</h2>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <button
                            onClick={() => setShowAddMoney(true)}
                            className="px-4 py-3 bg-green-600 hover:bg-green-500 text-white font-bold rounded-xl shadow-lg shadow-green-600/20 transform transition-transform active:scale-95 flex items-center justify-center gap-2"
                        >
                            <Plus size={18} /> Add Cash
                        </button>
                        <button
                            disabled={balance.winnings < MIN_WITHDRAW || kycStatus !== "VERIFIED"}
                            className={`px-4 py-3 font-bold rounded-xl border flex items-center justify-center gap-2 transition-all ${balance.winnings >= MIN_WITHDRAW && kycStatus === "VERIFIED"
                                    ? "bg-white/10 hover:bg-white/20 text-white border-white/10 shadow-lg"
                                    : "bg-gray-800 text-gray-500 border-gray-700 cursor-not-allowed"
                                }`}
                        >
                            <ArrowUpRight size={18} /> Withdraw
                        </button>
                    </div>

                    {/* Validation Messages */}
                    <div className="mt-4 space-y-2">
                        {balance.winnings < MIN_WITHDRAW && (
                            <p className="text-[10px] text-red-400 flex items-center gap-1 bg-red-500/10 p-2 rounded">
                                <AlertTriangle size={12} /> Minimum withdrawal amount is ₹{MIN_WITHDRAW}
                            </p>
                        )}
                        {kycStatus !== "VERIFIED" && (
                            <p className="text-[10px] text-orange-400 flex items-center gap-1 bg-orange-500/10 p-2 rounded">
                                <AlertTriangle size={12} /> KYC Verification required for withdrawals.
                            </p>
                        )}
                    </div>
                </div>

                {/* Sub-Balances Detail */}
                <div className="grid grid-cols-2 gap-4 mt-4">
                    <div className="bg-[#1E1E28] p-4 rounded-xl border border-white/5">
                        <div className="flex items-center gap-2 mb-2">
                            <span className="p-1.5 rounded-lg bg-blue-500/10 text-blue-400"><ArrowDownLeft size={16} /></span>
                            <span className="text-xs font-bold text-gray-400 uppercase">Unutilized</span>
                        </div>
                        <p className="text-lg font-bold text-white">₹{balance.deposit.toFixed(2)}</p>
                        <p className="text-[10px] text-gray-500 mt-1">Cannot be withdrawn</p>
                    </div>
                    <div className="bg-[#1E1E28] p-4 rounded-xl border border-white/5 border-l-4 border-l-green-500">
                        <div className="flex items-center gap-2 mb-2">
                            <span className="p-1.5 rounded-lg bg-green-500/10 text-green-400"><TrendingUp size={16} /></span>
                            <span className="text-xs font-bold text-gray-400 uppercase">Winnings</span>
                        </div>
                        <p className="text-lg font-bold text-white">₹{balance.winnings.toFixed(2)}</p>
                        <p className="text-[10px] text-green-400 mt-1">Available to Withdraw</p>
                    </div>
                </div>

                {/* Important Notes */}
                <div className="mt-6 bg-blue-500/5 border border-blue-500/10 rounded-xl p-4">
                    <h3 className="text-xs font-bold text-blue-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                        <Info size={14} /> Key Information
                    </h3>
                    <ul className="space-y-2 text-xs text-gray-400">
                        <li className="flex items-start gap-2">
                            <span className="w-1 h-1 rounded-full bg-blue-500 mt-1.5" />
                            Withdrawals are processed instantly via UPI or IMPS (Max 24hrs).
                        </li>
                        <li className="flex items-start gap-2">
                            <span className="w-1 h-1 rounded-full bg-blue-500 mt-1.5" />
                            Bonus cash can only be used for game entry fees (up to 10%).
                        </li>
                        <li className="flex items-start gap-2">
                            <span className="w-1 h-1 rounded-full bg-blue-500 mt-1.5" />
                            Platform commission is deducted from pot amount per match.
                        </li>
                    </ul>
                </div>

                {/* Add Money Modal Overlay (Mock) */}
                {showAddMoney && (
                    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-4">
                        <div className="bg-[#1E1E28] w-full max-w-sm rounded-2xl p-6 border border-white/10 animate-fade-in-up">
                            <h3 className="text-xl font-bold text-white mb-4">Add Money</h3>

                            <div className="space-y-4">
                                <div>
                                    <label className="text-xs text-gray-400 uppercase font-bold block mb-2">Amount (₹)</label>
                                    <input
                                        type="number"
                                        value={addAmount}
                                        onChange={handleAddAmountChange}
                                        className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white text-lg font-bold focus:border-green-500 focus:outline-none transition-colors"
                                        placeholder="Enter amount"
                                        max="2000"
                                    />
                                    <div className="flex gap-2 mt-3">
                                        {[100, 200, 500, 1000].map(amt => (
                                            <button
                                                key={amt}
                                                onClick={() => setAddAmount(amt)}
                                                className="flex-1 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-xs font-bold text-white transition-colors"
                                            >
                                                ₹{amt}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {Number(addAmount) >= MAX_ADD_AMOUNT && (
                                    <p className="text-xs text-orange-400 bg-orange-500/10 p-3 rounded-lg flex items-start gap-2">
                                        <AlertTriangle size={14} className="shrink-0 mt-0.5" />
                                        <span>For amounts above ₹2000, please contact Admin Support for verification.</span>
                                    </p>
                                )}

                                <div className="pt-4 flex gap-3">
                                    <button
                                        onClick={() => setShowAddMoney(false)}
                                        className="flex-1 py-3 rounded-xl bg-white/5 text-gray-400 font-bold text-sm"
                                    >
                                        Cancel
                                    </button>
                                    <button className="flex-1 py-3 rounded-xl bg-green-600 text-white font-bold text-sm shadow-lg shadow-green-600/20">
                                        Pay Now
                                    </button>
                                </div>

                                <p className="text-[10px] text-center text-gray-500 flex items-center justify-center gap-1">
                                    <Lock size={10} /> 100% Secure Payment via Razorpay/PhonePe
                                </p>
                            </div>
                        </div>
                    </div>
                )}

            </div>
        </LobbyLayout>
    );
}

// Helper Icon
function Lock({ size, className }) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
        >
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
            <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
        </svg>
    )
}
