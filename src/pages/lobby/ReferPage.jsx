import LobbyLayout from "../../components/layout/LobbyLayout";
import { Share2, Copy, Users, CheckCircle, Gift } from "lucide-react";
import { useState } from "react";

export default function ReferEarnPage() {
    const [copied, setCopied] = useState(false);
    const referralCode = "LUDO123";

    const handleCopy = () => {
        navigator.clipboard.writeText(referralCode);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <LobbyLayout>
            <div className="max-w-2xl mx-auto px-4 py-8">
                <h1 className="text-2xl font-bold mb-6 flex items-center gap-2">
                    <Share2 className="text-green-500" /> Refer & Earn
                </h1>

                {/* Top Banner */}
                <div className="relative rounded-2xl bg-gradient-to-r from-green-600 to-emerald-700 overflow-hidden shadow-2xl mb-8 p-8 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="text-white z-10 text-center md:text-left">
                        <p className="text-xs font-bold uppercase tracking-widest text-green-200 mb-2">Unlimited Earnings</p>
                        <h2 className="text-3xl md:text-4xl font-black mb-2 drop-shadow-md">Invite & Get ₹10</h2>
                        <p className="text-sm font-medium text-green-100/90 mb-4 max-w-xs">
                            Earn ₹10 bonus cash for every friend who signs up and adds money.
                        </p>
                        <button className="px-6 py-2.5 bg-white text-green-700 font-bold rounded-full shadow-lg hover:bg-gray-100 transition-colors transform active:scale-95 text-sm uppercase tracking-wide">
                            Invite Now
                        </button>
                    </div>
                    <div className="relative w-32 h-32 flex-shrink-0 animate-float order-first md:order-last">
                        <div className="w-full h-full rounded-full bg-white/20 flex items-center justify-center border-4 border-white/30 backdrop-blur-sm">
                            <Gift size={48} className="text-white drop-shadow-md" />
                        </div>
                    </div>
                </div>

                {/* Referral Code Box */}
                <div className="bg-[#1E1E28] p-6 rounded-2xl border border-white/5 text-center mb-8">
                    <p className="text-sm text-gray-400 mb-3 font-medium uppercase tracking-wide">Your Referral Code</p>
                    <div className="bg-black/30 p-3 rounded-xl border border-white/10 flex items-center justify-between gap-4 max-w-sm mx-auto">
                        <code className="text-2xl font-mono font-bold text-yellow-400 tracking-wider pl-4">
                            {referralCode}
                        </code>
                        <button
                            onClick={handleCopy}
                            className="bg-purple-600 hover:bg-purple-500 text-white p-2.5 rounded-lg transition-colors"
                            title="Copy Code"
                        >
                            {copied ? <CheckCircle size={20} /> : <Copy size={20} />}
                        </button>
                    </div>
                    {copied && <p className="text-xs text-green-400 mt-2 font-medium animate-fade-in-up">Code Copied!</p>}
                </div>

                {/* How It Works Steps */}
                <div className="grid md:grid-cols-3 gap-6">
                    <div className="flex flex-col items-center text-center p-4 bg-[#1E1E28] rounded-xl border border-white/5">
                        <div className="w-12 h-12 rounded-full bg-purple-500/10 flex items-center justify-center mb-3">
                            <Users size={24} className="text-purple-400" />
                        </div>
                        <h3 className="text-sm font-bold text-white mb-1">Invite Friends</h3>
                        <p className="text-xs text-gray-400">Share your unique code via WhatsApp/Telegram.</p>
                    </div>
                    <div className="flex flex-col items-center text-center p-4 bg-[#1E1E28] rounded-xl border border-white/5">
                        <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center mb-3">
                            <CheckCircle size={24} className="text-blue-400" />
                        </div>
                        <h3 className="text-sm font-bold text-white mb-1">Friend Joins</h3>
                        <p className="text-xs text-gray-400">They sign up & add minimum ₹50.</p>
                    </div>
                    <div className="flex flex-col items-center text-center p-4 bg-[#1E1E28] rounded-xl border border-white/5">
                        <div className="w-12 h-12 rounded-full bg-yellow-500/10 flex items-center justify-center mb-3">
                            <Gift size={24} className="text-yellow-400" />
                        </div>
                        <h3 className="text-sm font-bold text-white mb-1">You Earn ₹10</h3>
                        <p className="text-xs text-gray-400">Bonus cash added instantly to your wallet.</p>
                    </div>
                </div>
            </div>
        </LobbyLayout>
    );
}
