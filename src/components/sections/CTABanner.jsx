import { useNavigate } from "react-router-dom";
import { useInView } from "../../hooks/useInView";
import Button from "../ui/Button";
import { Play, Download } from "lucide-react";

export default function CTABanner() {
    const navigate = useNavigate();
    const [ref, isInView] = useInView({ threshold: 0.2 });

    const handlePlayNow = () => {
        const user = localStorage.getItem("ludo_user");
        if (user) {
            navigate("/lobby");
        } else {
            navigate("/login");
        }
    };

    return (
        <section ref={ref} className="relative py-24 lg:py-32 overflow-hidden bg-[#0a0a1a] grid-bg grid-bg-hero">
            <div className="section-divider absolute top-0 left-0 right-0 h-px" />

            {/* Background effects */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0a0a1a]/60 to-[#0a0a1a]" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-purple-600/10 rounded-full blur-[120px]" />
            </div>

            <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <div className={isInView ? "animate-fade-in-up" : "opacity-0"}>
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-semibold mb-6">
                        <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                        2,847 players online — Join Now
                    </div>

                    <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-black font-[family-name:var(--font-heading)] mb-5 leading-tight">
                        Ready to Roll the Dice
                        <br />
                        <span className="gradient-text-gold">& Win Big?</span>
                    </h2>

                    <p className="text-sm sm:text-base text-[var(--color-text-secondary)] max-w-2xl mx-auto mb-8 leading-relaxed">
                        Download the app or play directly in your browser. Your first game
                        is on us — get ₹100 bonus when you sign up today!
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button variant="gold" size="lg" onClick={handlePlayNow}>
                            <Play size={20} className="fill-gray-900" />
                            Play Now — Get ₹100 Free
                        </Button>
                        <Button href="/download" variant="secondary" size="lg">
                            <Download size={18} />
                            Download App
                        </Button>
                    </div>

                    {/* Trust indicators */}
                    <div className="mt-10 flex flex-wrap justify-center gap-6 text-xs text-[var(--color-text-muted)]">
                        <span className="flex items-center gap-1.5">
                            <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                            RNG Certified
                        </span>
                        <span className="flex items-center gap-1.5">
                            <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                            Instant Withdrawals
                        </span>
                        <span className="flex items-center gap-1.5">
                            <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                            100% Fair Play
                        </span>
                        <span className="flex items-center gap-1.5">
                            <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                            SSL Encrypted
                        </span>
                    </div>
                </div>
            </div>
        </section>
    );
}
