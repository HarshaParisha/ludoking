import { WHY_CHOOSE_US } from "../../constants";
import { useInView } from "../../hooks/useInView";
import SectionHeading from "../ui/SectionHeading";
import {
    Shield,
    Zap,
    Users,
    Trophy,
    Smartphone,
    Headphones,
} from "lucide-react";

const iconMap = {
    Shield,
    Zap,
    Users,
    Trophy,
    Smartphone,
    HeadphonesIcon: Headphones,
};

const cardColors = [
    { gradient: "from-purple-500 to-indigo-600", glow: "purple-500" },
    { gradient: "from-yellow-500 to-amber-500", glow: "yellow-500" },
    { gradient: "from-cyan-400 to-blue-500", glow: "cyan-400" },
    { gradient: "from-pink-500 to-rose-500", glow: "pink-500" },
    { gradient: "from-green-400 to-emerald-500", glow: "green-400" },
    { gradient: "from-orange-400 to-red-500", glow: "orange-400" },
];

export default function WhyChooseUs() {
    const [ref, isInView] = useInView({ threshold: 0.1 });

    return (
        <section
            id="why-choose-us"
            className="relative py-24 lg:py-32 overflow-hidden grid-bg"
            ref={ref}
        >
            <div className="section-divider absolute top-0 left-0 right-0 h-px" />
            <div className="absolute top-1/3 -right-32 w-64 h-64 bg-purple-600/5 rounded-full blur-3xl" />
            <div className="absolute bottom-1/3 -left-32 w-64 h-64 bg-yellow-500/5 rounded-full blur-3xl" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className={isInView ? "animate-fade-in-up" : "opacity-0"}>
                    <SectionHeading
                        badge="Why Choose Us"
                        title="Built for Winners,"
                        highlight="Trusted by Millions"
                        description="We've created the most secure, fair, and rewarding Ludo gaming experience. Here's why players trust us with their game."
                    />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {WHY_CHOOSE_US.map((feature, idx) => {
                        const Icon = iconMap[feature.icon];
                        const color = cardColors[idx % cardColors.length];

                        return (
                            <div
                                key={feature.title}
                                className={`group relative rounded-2xl p-6 sm:p-7 bg-[var(--color-bg-card)] border border-[var(--color-border-subtle)] hover:border-[var(--color-border-glow)] transition-colors duration-300 ${isInView ? "animate-fade-in-up" : "opacity-0"
                                    }`}
                                style={{
                                    animationDelay: `${idx * 0.1}s`,
                                }}
                            >
                                {/* Hover glow */}
                                <div
                                    className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${color.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
                                />

                                {/* Icon */}
                                <div
                                    className={`relative w-12 h-12 rounded-xl bg-gradient-to-br ${color.gradient} flex items-center justify-center mb-4 shadow-lg`}
                                    style={{
                                        boxShadow: `0 8px 24px rgba(139, 92, 246, 0.15)`,
                                    }}
                                >
                                    {Icon && <Icon size={24} className="text-white" />}
                                </div>

                                {/* Content */}
                                <h3 className="text-lg font-bold font-[family-name:var(--font-heading)] text-white mb-2 group-hover:text-purple-300 transition-colors">
                                    {feature.title}
                                </h3>
                                <p className="text-[13px] text-[var(--color-text-secondary)] leading-relaxed">
                                    {feature.description}
                                </p>

                                {/* Bottom accent line */}
                                <div className="absolute bottom-0 left-6 right-6 h-0.5 rounded-full overflow-hidden">
                                    <div
                                        className={`h-full bg-gradient-to-r ${color.gradient} transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500`}
                                    />
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
