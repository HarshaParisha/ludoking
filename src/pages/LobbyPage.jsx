import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import LobbyLayout from "../components/layout/LobbyLayout";
import {
    Play, Wallet, Share2, MessageCircle, ChevronRight,
    Trophy, User, Star, Gamepad2, AlertCircle
} from "lucide-react";

export default function LobbyPage() {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState("all");
    const [balance, setBalance] = useState({ total: 150, deposit: 50, winnings: 100, bonus: 20 });

    return (
        <LobbyLayout>
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">

                {/* ANNOUNCEMENT STRIP */}
                <div className="w-full bg-gradient-to-r from-purple-900/40 to-indigo-900/40 border-y border-white/5 py-2 px-4 flex items-center gap-3 overflow-hidden whitespace-nowrap marquee-container">
                    <span className="text-yellow-400 font-bold text-xs uppercase tracking-wider animate-pulse">Running:</span>
                    <div className="flex-1 overflow-hidden relative h-5">
                        <div className="absolute animate-marquee whitespace-nowrap flex items-center gap-8 text-xs font-medium text-white/80">
                            <span>Commission: 5% on all tables!</span>
                            <span>Referral: Flat 2% bonus on every deposit!</span>
                            <span>Support: 24/7 WhatsApp Help Available.</span>
                            <span>Daily Tournament Prize Pool: ₹50,000!</span>
                        </div>
                    </div>
                </div>

                {/* HERO / WELCOME BANNER */}
                <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#1E1E28] to-[#16161E] border border-white/5 shadow-2xl">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-[80px]" />
                    <div className="relative p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
                        <div>
                            <span className="text-xs font-bold text-yellow-500 bg-yellow-500/10 px-2 py-1 rounded mb-2 inline-block">
                                PROMO
                            </span>
                            <h2 className="text-2xl sm:text-3xl font-black text-white mb-2 leading-tight">
                                Play <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Ludo Classic</span>
                            </h2>
                            <p className="text-sm text-gray-400 mb-6 max-w-sm">
                                Experience the thrill of real-time battles. Instant withdrawals, fair play, and massive winnings await!
                            </p>
                            <button
                                onClick={() => navigate('/game')}
                                className="px-6 py-3 bg-gradient-to-r from-yellow-500 to-orange-500 text-black font-bold rounded-xl shadow-lg shadow-orange-500/20 hover:scale-105 transition-transform flex items-center gap-2"
                            >
                                <Play size={18} fill="currentColor" />
                                Play Now
                            </button>
                        </div>
                        <div className="relative w-40 h-40 sm:w-48 sm:h-48 flex-shrink-0 animate-float">
                            {/* Placeholder for Game Graphic */}
                            <div className="w-full h-full rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center transform rotate-3 shadow-2xl border-4 border-white/10">
                                <Gamepad2 size={64} className="text-white/20" />
                                <span className="absolute text-5xl font-black text-white drop-shadow-lg">LUDO</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* WALLET OVERVIEW (Quick Access) */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div onClick={() => navigate('/lobby/wallet')} className="bg-[#1E1E28] p-4 rounded-xl border border-white/5 flex flex-col items-center justify-center text-center hover:bg-white/5 transition-colors cursor-pointer group">
                        <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                            <Wallet size={20} className="text-green-400" />
                        </div>
                        <span className="text-[10px] text-gray-400 uppercase tracking-wide">Deposit</span>
                        <span className="text-lg font-bold text-white">₹{balance.deposit}</span>
                    </div>
                    <div onClick={() => navigate('/lobby/wallet')} className="bg-[#1E1E28] p-4 rounded-xl border border-white/5 flex flex-col items-center justify-center text-center hover:bg-white/5 transition-colors cursor-pointer group">
                        <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                            <Trophy size={20} className="text-blue-400" />
                        </div>
                        <span className="text-[10px] text-gray-400 uppercase tracking-wide">Winnings</span>
                        <span className="text-lg font-bold text-white">₹{balance.winnings}</span>
                    </div>
                    <div onClick={() => navigate('/lobby/history')} className="bg-[#1E1E28] p-4 rounded-xl border border-white/5 flex flex-col items-center justify-center text-center hover:bg-white/5 transition-colors cursor-pointer group">
                        <div className="w-10 h-10 rounded-full bg-purple-500/10 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                            <Star size={20} className="text-purple-400" />
                        </div>
                        <span className="text-[10px] text-gray-400 uppercase tracking-wide">Bonus</span>
                        <span className="text-lg font-bold text-white">₹{balance.bonus}</span>
                    </div>
                    <div onClick={() => navigate('/lobby/refer')} className="bg-gradient-to-br from-green-600 to-emerald-700 p-4 rounded-xl border border-white/10 flex flex-col items-center justify-center text-center shadow-lg hover:brightness-110 transition-all cursor-pointer">
                        <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center mb-2 animate-bounce">
                            <Share2 size={20} className="text-white" />
                        </div>
                        <span className="text-[10px] text-white/80 uppercase tracking-wide">Refer Now</span>
                        <span className="text-xs font-bold text-white">Earn Unlimited</span>
                    </div>
                </div>

                {/* GAME TILES HEADER */}
                <div className="flex items-center justify-between pt-4">
                    <h3 className="text-lg font-bold text-white flex items-center gap-2">
                        <span className="w-1 h-6 rounded-full bg-yellow-500 block" />
                        Live Games
                    </h3>
                    <button className="text-xs font-medium text-purple-400 hover:text-purple-300 flex items-center gap-1">
                        View All <ChevronRight size={14} />
                    </button>
                </div>

                {/* LUDO CLASSIC CARD */}
                <div className="group relative bg-[#1E1E28] rounded-2xl p-1 border border-white/5 overflow-hidden hover:border-purple-500/50 transition-colors">
                    <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-purple-500 to-pink-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

                    <div className="flex items-center gap-4 p-4">
                        {/* Game Icon */}
                        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex-shrink-0 flex items-center justify-center shadow-lg relative overflow-hidden">
                            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20" />
                            <Gamepad2 size={32} className="text-white relative z-10" />
                        </div>

                        {/* Game Info */}
                        <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                                <h4 className="text-base sm:text-lg font-bold text-white truncate">Ludo Classic</h4>
                                <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-green-500/20 text-green-400 border border-green-500/20 uppercase">
                                    Open
                                </span>
                            </div>
                            <div className="flex items-center gap-4 text-xs text-gray-400 mb-3">
                                <span className="flex items-center gap-1">
                                    <User size={12} /> 1.2k Playing
                                </span>
                                <span className="flex items-center gap-1">
                                    <Trophy size={12} /> Pool: ₹50 Lakhs
                                </span>
                            </div>
                        </div>

                        {/* Play Button */}
                        <div>
                            <button
                                onClick={() => navigate('/game')}
                                className="bg-yellow-500 hover:bg-yellow-400 text-black font-bold text-sm px-5 py-2.5 rounded-lg shadow-lg shadow-yellow-500/20 transform transition-all active:scale-95 flex flex-col items-center leading-none gap-1"
                            >
                                <span>PLAY</span>
                                <span className="text-[9px] opacity-80 font-normal">₹10 - ₹5k</span>
                            </button>
                        </div>
                    </div>
                </div>

                {/* SUPPORT TILE (Quick Access) */}
                <div onClick={() => navigate('/lobby/support')} className="bg-[#1E1E28] rounded-xl p-4 border border-white/5 flex items-center justify-between cursor-pointer hover:bg-white/5 transition-colors">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center">
                            <MessageCircle size={20} className="text-green-500" />
                        </div>
                        <div>
                            <h4 className="text-sm font-bold text-white">Need Help?</h4>
                            <p className="text-xs text-gray-400">Chat with 24/7 Support</p>
                        </div>
                    </div>
                    <ChevronRight size={18} className="text-gray-500" />
                </div>

            </div>
        </LobbyLayout>
    );
}
