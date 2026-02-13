import LobbyLayout from "../../components/layout/LobbyLayout";
import { Download, Smartphone, Star, Shield, Zap, Plus, ExternalLink } from "lucide-react";
import logo from "../../assets/images/logo.png";

export default function AppDownloadPage() {
    const installGuide = [
        { step: 1, text: "Open this page in Google Chrome", icon: "🌐" },
        { step: 2, text: "Tap on browser menu (⋮)", icon: "⋮" },
        { step: 3, text: "Select 'Add to Home Screen' or 'Install App'", icon: <Plus size={16} /> },
        { step: 4, text: "Wait for installation to finish!", icon: <Download size={16} /> },
    ];

    return (
        <LobbyLayout>
            <div className="max-w-xl mx-auto px-4 py-8 pb-24">

                <h1 className="text-2xl font-bold mb-6 flex items-center gap-2 text-white">
                    <Smartphone className="text-blue-500" /> Install App
                </h1>

                {/* App Card */}
                <div className="bg-[#1E1E28] rounded-3xl border border-white/5 p-6 shadow-2xl relative overflow-hidden text-center mb-8">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-[60px]" />
                    <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-500/10 rounded-full blur-[60px]" />

                    <div className="relative z-10 flex flex-col items-center">
                        <div className="w-24 h-24 mb-4 rounded-3xl bg-gradient-to-br from-indigo-500 to-purple-600 shadow-xl flex items-center justify-center p-3 animate-float">
                            <img src={logo} alt="LudoKing" className="w-full h-full object-contain drop-shadow-lg" />
                        </div>

                        <h2 className="text-2xl font-black text-white mb-1 tracking-tight">LudoKing Arena</h2>
                        <p className="text-xs font-medium text-purple-400 bg-purple-500/10 px-3 py-1 rounded-full mb-4 border border-purple-500/20">Official Android App • v1.2.5</p>

                        <div className="flex justify-center gap-4 mb-6 w-full max-w-xs">
                            <div className="flex flex-col items-center">
                                <span className="font-bold text-white text-lg">4.8</span>
                                <span className="text-[10px] text-gray-500 uppercase tracking-wider font-bold">Rating</span>
                            </div>
                            <div className="w-px bg-white/10 h-8 self-center" />
                            <div className="flex flex-col items-center">
                                <span className="font-bold text-white text-lg">1M+</span>
                                <span className="text-[10px] text-gray-500 uppercase tracking-wider font-bold">Users</span>
                            </div>
                            <div className="w-px bg-white/10 h-8 self-center" />
                            <div className="flex flex-col items-center">
                                <span className="font-bold text-white text-lg">12MB</span>
                                <span className="text-[10px] text-gray-500 uppercase tracking-wider font-bold">Size</span>
                            </div>
                        </div>

                        <button
                            className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold rounded-xl shadow-lg shadow-blue-600/30 flex items-center justify-center gap-2 transition-transform active:scale-95"
                        >
                            <Download size={20} />
                            Install Now
                        </button>
                        <p className="text-[10px] text-gray-500 mt-3 flex items-center gap-1">
                            <Shield size={10} className="text-green-500" />
                            Verified by Google Play Protect
                        </p>
                    </div>
                </div>

                {/* Installation Guide */}
                <div className="bg-white/5 rounded-2xl p-6 border border-white/5">
                    <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2 uppercase tracking-wide">
                        <ExternalLink size={14} className="text-gray-400" /> How to Install?
                    </h3>
                    <div className="space-y-4">
                        {installGuide.map((step, idx) => (
                            <div key={idx} className="flex items-start gap-4 p-3 rounded-xl bg-black/20 border border-white/5">
                                <div className="w-8 h-8 flex-shrink-0 bg-blue-500/10 rounded-full flex items-center justify-center text-blue-400 font-bold text-sm">
                                    {typeof step.icon === "string" ? step.icon : step.icon}
                                </div>
                                <div>
                                    <span className="text-[10px] uppercase font-bold text-gray-500 block mb-0.5">Step {step.step}</span>
                                    <p className="text-sm font-medium text-gray-300">{step.text}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </LobbyLayout>
    );
}
