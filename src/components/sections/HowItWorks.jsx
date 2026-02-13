import { useNavigate } from "react-router-dom";
import { HOW_IT_WORKS_STEPS } from "../../constants";
import { useInView } from "../../hooks/useInView";
import SectionHeading from "../ui/SectionHeading";
import Button from "../ui/Button";
import {
    UserPlus,
    Wallet,
    Dice6,
    IndianRupee,
    ArrowRight,
} from "lucide-react";

const iconMap = { UserPlus, Wallet, Dice6, IndianRupee };

const stepColors = [
    "from-cyan-400 to-blue-500",
    "from-yellow-400 to-amber-500",
    "from-purple-400 to-indigo-500",
    "from-green-400 to-emerald-500",
];

export default function HowItWorks() {
    const navigate = useNavigate();
    const [ref, isInView] = useInView({ threshold: 0.1 });

    const handleCreateAccount = () => {
        const user = localStorage.getItem("ludo_user");
        if (user) {
            navigate("/lobby");
        } else {
            navigate("/signup");
        }
    };

    return (
        <section
            id="how-it-works"
            ref={ref}
            className="relative py-24 lg:py-32 bg-[var(--color-bg-primary)] overflow-hidden grid-bg grid-bg-dots"
        >
            <div className="section-divider absolute top-0 left-0 right-0 h-px" />

            {/* Ambient glows */}
            <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-purple-600/5 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-cyan-500/5 rounded-full blur-3xl" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className={isInView ? "animate-fade-in-up" : "opacity-0"}>
                    <SectionHeading
                        badge="How It Works"
                        title="Start Winning in"
                        highlight="4 Simple Steps"
                        description="Getting started is quick and effortless. Follow these steps and start earning real cash within minutes."
                    />
                </div>

                {/* Steps Grid */}
                <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* Connecting line (desktop) */}
                    <div className="hidden lg:block absolute top-[60px] left-[12%] right-[12%] h-0.5">
                        <div className="w-full h-full bg-gradient-to-r from-cyan-500/30 via-purple-500/30 to-green-500/30 rounded-full" />
                    </div>

                    {HOW_IT_WORKS_STEPS.map((item, idx) => {
                        const Icon = iconMap[item.icon];
                        const gradient = stepColors[idx];

                        return (
                            <div
                                key={item.step}
                                className={`relative ${isInView ? "animate-fade-in-up" : "opacity-0"
                                    }`}
                                style={{ animationDelay: `${idx * 0.15}s` }}
                            >
                                <div className="flex flex-col items-center text-center group">
                                    {/* Step Circle */}
                                    <div className="relative mb-6">
                                        {/* Outer ring */}
                                        <div
                                            className={`w-[100px] h-[100px] rounded-full border-2 border-dashed flex items-center justify-center`}
                                            style={{
                                                borderColor: `rgba(139, 92, 246, 0.2)`,
                                            }}
                                        >
                                            {/* Inner circle */}
                                            <div
                                                className={`w-20 h-20 rounded-full bg-gradient-to-br ${gradient} flex items-center justify-center shadow-lg`}
                                                style={{
                                                    boxShadow: `0 8px 32px rgba(139, 92, 246, 0.2)`,
                                                }}
                                            >
                                                {Icon && (
                                                    <Icon
                                                        size={26}
                                                        className="text-white drop-shadow-lg"
                                                    />
                                                )}
                                            </div>
                                        </div>

                                        {/* Step number */}
                                        <span className="absolute -top-1 -right-1 w-8 h-8 rounded-full bg-[var(--color-bg-primary)] border-2 border-purple-500/50 flex items-center justify-center text-xs font-bold text-purple-400">
                                            {item.step}
                                        </span>
                                    </div>

                                    {/* Content */}
                                    <h3 className="text-lg font-bold font-[family-name:var(--font-heading)] text-white mb-2">
                                        {item.title}
                                    </h3>
                                    <p className="text-[13px] text-[var(--color-text-secondary)] leading-relaxed max-w-xs">
                                        {item.description}
                                    </p>
                                </div>

                                {/* Arrow between steps (mobile) */}
                                {idx < HOW_IT_WORKS_STEPS.length - 1 && (
                                    <div className="flex justify-center py-4 lg:hidden">
                                        <ArrowRight
                                            size={20}
                                            className="text-purple-500/40 rotate-90"
                                        />
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>

                {/* Bottom CTA */}
                <div
                    className={`mt-16 text-center ${isInView ? "animate-fade-in-up" : "opacity-0"
                        }`}
                    style={{ animationDelay: "0.6s" }}
                >
                    <Button onClick={handleCreateAccount} variant="gold" size="lg">
                        Create Free Account
                        <ArrowRight size={18} />
                    </Button>
                    <p className="text-xs text-[var(--color-text-muted)] mt-4">
                        No deposit required to start • Free practice games available
                    </p>
                </div>
            </div>
        </section>
    );
}
