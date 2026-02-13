import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, ShieldCheck, Gamepad2, Gift, ArrowLeft } from "lucide-react";
import logo from "../assets/images/logo.png";

export default function SignupPage() {
    const navigate = useNavigate();
    const [phone, setPhone] = useState("");
    const [otp, setOtp] = useState("");
    const [step, setStep] = useState(1); // 1: Phone, 2: OTP
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const user = localStorage.getItem("ludo_user");
        if (user) {
            navigate("/lobby");
        }
    }, [navigate]);

    const handleSendOtp = (e) => {
        e.preventDefault();
        if (phone.length !== 10) return alert("Please enter a valid 10-digit mobile number");
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            setStep(2);
        }, 1000);
    };

    const handleVerifyOtp = (e) => {
        e.preventDefault();
        if (otp.length !== 4) return alert("Please enter 4-digit OTP");
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            localStorage.setItem("ludo_user", JSON.stringify({ phone, id: "LUDO-" + Math.floor(Math.random() * 9000 + 1000) }));
            navigate("/lobby");
        }, 1500);
    };

    return (
        <div className="min-h-screen bg-[#0A0A1A] flex flex-col items-center justify-center p-4 grid-bg grid-bg-hero overflow-hidden relative">

            {/* Background Professional Overlays */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0A0A1A]/40 to-[#0A0A1A] pointer-events-none" />
            <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[140px] pointer-events-none" />

            {/* Back Button */}
            <Link
                to="/"
                className="absolute top-6 left-6 z-20 flex items-center gap-2 text-gray-400 hover:text-white transition-colors group"
            >
                <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                    <ArrowLeft size={18} />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest hidden sm:block">Back to Home</span>
            </Link>

            <div className="w-full max-w-md relative z-10">
                {/* Logo */}
                <div className="flex flex-col items-center mb-8">
                    <img src={logo} alt="LudoKing Arena" className="h-12 w-auto mb-2 drop-shadow-lg" />
                    <h1 className="text-xl font-black text-white italic tracking-tight uppercase">LUDOKING ARENA</h1>
                </div>

                {/* Main Card */}
                <div className="bg-[#0F0F16]/90 backdrop-blur-xl rounded-3xl border border-white/10 p-8 shadow-2xl relative">
                    <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-24 h-24 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl flex items-center justify-center shadow-lg transform rotate-6 animate-float">
                        <Gift size={48} className="text-white" />
                        <div className="absolute -top-2 -right-2 bg-red-600 rounded-full px-2 py-1 text-[10px] font-black text-white">₹100</div>
                    </div>

                    <div className="mt-8 text-center mb-8">
                        <h2 className="text-2xl font-black text-white italic uppercase tracking-tighter font-[family-name:var(--font-heading)]">CREATE FREE ACCOUNT</h2>
                        <p className="text-sm text-gray-400 mt-2 font-medium">Join India's most trusted Ludo platform</p>
                    </div>

                    {step === 1 ? (
                        <form onSubmit={handleSendOtp} className="space-y-6">
                            <div className="relative group">
                                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1 mb-1.5 block">Mobile Number</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <span className="text-gray-500 font-bold">+91</span>
                                    </div>
                                    <input
                                        type="tel"
                                        maxLength={10}
                                        value={phone}
                                        onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                                        placeholder="00000 00000"
                                        className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-14 pr-4 text-white font-bold tracking-widest focus:outline-none focus:border-purple-500/50 transition-all text-lg"
                                        required
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={loading || phone.length !== 10}
                                className="w-full py-4 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl font-black text-white tracking-wider hover:opacity-90 transition-all flex items-center justify-center gap-2 group disabled:opacity-50 uppercase"
                            >
                                {loading ? "SENDING..." : (
                                    <>
                                        SEND OTP <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                                    </>
                                )}
                            </button>
                        </form>
                    ) : (
                        <form onSubmit={handleVerifyOtp} className="space-y-6">
                            <div className="text-center mb-4">
                                <p className="text-xs text-gray-400 font-medium tracking-wide">OTP sent to +91 {phone}</p>
                                <button type="button" onClick={() => setStep(1)} className="text-[10px] text-purple-400 hover:text-purple-300 font-bold uppercase mt-1">Edit Number</button>
                            </div>

                            <div className="relative group">
                                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1 mb-1.5 block text-center">Enter 4-Digit OTP</label>
                                <div className="relative">
                                    <input
                                        type="tel"
                                        maxLength={4}
                                        value={otp}
                                        onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                                        placeholder="• • • •"
                                        className="w-full bg-white/5 border border-white/10 rounded-xl py-4 text-center text-white font-black tracking-[1em] focus:outline-none focus:border-purple-500/50 transition-all text-2xl"
                                        required
                                        autoFocus
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={loading || otp.length !== 4}
                                className="w-full py-4 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl font-black text-white tracking-wider hover:opacity-90 transition-all flex items-center justify-center gap-2 group disabled:opacity-50 uppercase"
                            >
                                {loading ? "VERIFYING..." : "ACTIVATE ACCOUNT"}
                            </button>
                        </form>
                    )}

                    <div className="mt-8 pt-6 border-t border-white/5 space-y-4">
                        <div className="flex flex-col items-center gap-2">
                            <div className="flex items-center gap-2 text-[10px] font-black text-gray-500 tracking-widest">
                                <ShieldCheck size={14} className="text-green-500" /> 100% SECURE & RNG CERTIFIED
                            </div>
                            <p className="text-[9px] text-gray-700 text-center uppercase tracking-tighter font-bold">
                                By joining, you agree to our Terms and identify yourself as 18+ years of age.
                            </p>
                        </div>

                        <div className="text-center text-sm text-gray-400 font-medium">
                            Already have an account?{" "}
                            <Link to="/login" className="text-indigo-400 font-bold hover:text-indigo-300 transition-colors underline">
                                Login Here
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Extra incentive */}
                <div className="mt-8 flex items-center justify-center gap-4 text-gray-600">
                    <div className="flex items-center gap-2">
                        <Gamepad2 size={16} /> <span className="text-[10px] font-bold uppercase tracking-widest">1M+ GAMES</span>
                    </div>
                    <div className="w-1.5 h-1.5 rounded-full bg-white/10" />
                    <div className="flex items-center gap-2">
                        <Gift size={16} /> <span className="text-[10px] font-bold uppercase tracking-widest">₹100 BONUS</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
