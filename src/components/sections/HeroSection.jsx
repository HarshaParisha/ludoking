import { useNavigate } from "react-router-dom";
import { STATS } from "../../constants";
import { useInView } from "../../hooks/useInView";
import Button from "../ui/Button";
import { Play, ArrowRight, Shield, Zap, Medal } from "lucide-react";
import ludoBoard from "../../assets/images/ludo-board.png";

export default function HeroSection() {
    const navigate = useNavigate();
    const [ref, isInView] = useInView({ threshold: 0.1 });

    const handlePlayNow = () => {
        const user = localStorage.getItem("ludo_user");
        if (user) {
            navigate("/lobby");
        } else {
            navigate("/login");
        }
    };

    return (
        <section
            id="home"
            className="relative min-h-screen flex items-center overflow-hidden pt-12 lg:pt-16 grid-bg grid-bg-hero"
            ref={ref}
        >
            {/* Professional Background Gradient Overlays - Optimized for Mobile Performance */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[var(--color-bg-primary)]/40 to-[var(--color-bg-primary)]" />
            <div className="hidden lg:block absolute top-[0%] left-[-10%] w-[50%] aspect-square bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" />
            <div className="hidden lg:block absolute bottom-[10%] -right-[10%] w-[40%] aspect-square bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />

            {/* Minimal Mobile Glows */}
            <div className="lg:hidden absolute top-[10%] left-[-20%] w-[80%] aspect-square bg-purple-600/5 rounded-full blur-[80px] pointer-events-none" />

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-8">
                <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
                    {/* Left Content */}
                    <div
                        className={`${isInView ? "animate-slide-in-left" : "opacity-0"
                            } space-y-6 mb-8 lg:mb-0`}
                    >
                        {/* Status Badge */}
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-[10px] font-bold uppercase tracking-wider">
                            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                            Live Battles 24/7
                        </div>

                        <div className="space-y-2">
                            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-5xl font-black font-[family-name:var(--font-heading)] leading-[1.1] uppercase tracking-tight text-white italic px-1">
                                Play Ludo
                                <br />
                                <span className="gradient-text-gold px-1">Win Real Cash</span>
                            </h1>
                            <p className="text-sm sm:text-base text-[var(--color-text-secondary)] leading-relaxed max-w-xl font-medium">
                                Join India's most trusted fantasy gaming platform. Instant withdrawals, 100% fair gameplay, and 24/7 support.
                            </p>
                        </div>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Button
                                variant="gold"
                                size="lg"
                                onClick={handlePlayNow}
                                className="shadow-2xl shadow-yellow-500/20 hover:scale-[1.03] active:scale-95 transition-all py-3.5 px-8"
                            >
                                <Play size={20} className="fill-gray-900" />
                                PLAY NOW
                            </Button>
                            <Button
                                variant="secondary"
                                size="lg"
                                href="#how-it-works"
                                className="py-3.5 px-8 border-white/5 bg-white/5 hover:bg-white/10"
                            >
                                HOW TO PLAY
                            </Button>
                        </div>

                        {/* Trust Features */}
                        <div className="flex flex-wrap items-center gap-5 pt-4 text-[10px] font-bold text-[var(--color-text-muted)] uppercase tracking-widest">
                            <div className="flex items-center gap-1.5">
                                <Shield size={14} className="text-purple-400" />
                                100% Secure
                            </div>
                            <div className="flex items-center gap-1.5">
                                <Zap size={14} className="text-yellow-400" />
                                Instant Pay
                            </div>
                            <div className="flex items-center gap-1.5">
                                <Medal size={14} className="text-cyan-400" />
                                RNG Certified
                            </div>
                        </div>
                    </div>

                    {/* Right - Hero Image */}
                    <div
                        className={`${isInView ? "animate-slide-in-right" : "opacity-0"
                            } relative flex items-center justify-center`}
                    >
                        {/* Decorative Radial Radiance - Optimized blur for mobile */}
                        <div className="absolute w-[90%] aspect-square rounded-full bg-gradient-to-br from-purple-600/20 via-transparent to-yellow-500/10 blur-[40px] lg:blur-[80px]" />

                        <div className="relative group w-full flex justify-center">
                            {/* Main Ludo Asset - Decreased Size and Padding */}
                            <img
                                src={ludoBoard}
                                alt="LudoKing Arena — Premium Gameplay"
                                className="relative w-full max-w-[420px] lg:max-w-[480px] animate-float drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition-transform duration-500 group-hover:scale-105 rounded-2xl"
                            />

                            {/* Floating UI Elements inspired by reference */}
                            <div className="absolute -top-4 right-0 sm:-right-4 glass rounded-2xl p-3 animate-float shadow-2xl border-white/10 z-10" style={{ animationDelay: "1.5s" }}>
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center shadow-lg">
                                        <Medal size={16} className="text-gray-900" />
                                    </div>
                                    <div>
                                        <p className="text-[8px] text-yellow-500 font-bold uppercase tracking-wider">Top Winner</p>
                                        <p className="text-base font-black text-white leading-none">₹2.5L+</p>
                                    </div>
                                </div>
                            </div>

                            <div className="absolute -bottom-6 left-0 sm:-left-4 glass rounded-2xl p-3 animate-float shadow-2xl border-white/10 z-10" style={{ animationDelay: "0.5s" }}>
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg">
                                        <Shield size={16} className="text-white" />
                                    </div>
                                    <div>
                                        <p className="text-[8px] text-purple-400 font-bold uppercase tracking-wider">Skill Only</p>
                                        <p className="text-xs font-bold text-white leading-none">Safe & Fair</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Simplified Professional Stats Bar */}
                <div
                    className={`mt-12 lg:mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6 ${isInView ? "animate-fade-in-up" : "opacity-0"
                        }`}
                    style={{ animationDelay: "0.4s" }}
                >
                    {STATS.map((stat) => (
                        <div
                            key={stat.label}
                            className="relative group overflow-hidden glass rounded-2xl p-5 hover:bg-white/5 transition-all duration-300"
                        >
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                            <p className="text-xl sm:text-2xl font-black font-[family-name:var(--font-heading)] gradient-text-purple tracking-tighter">
                                {stat.value}
                            </p>
                            <p className="text-[9px] sm:text-xs font-bold text-[var(--color-text-muted)] mt-1 uppercase tracking-widest">
                                {stat.label}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
