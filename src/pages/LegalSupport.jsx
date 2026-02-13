import { useState, useEffect } from "react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import { Shield, RefreshCw, FileText, Mail, ChevronDown, ChevronUp } from "lucide-react";

const SECTIONS = [
    {
        id: "privacy",
        title: "Privacy Policy",
        subtitle: "How we handle your data",
        icon: Shield,
        color: "text-yellow-500",
        bg: "bg-yellow-500/10",
        content: (
            <div className="space-y-4 text-sm text-[var(--color-text-secondary)] leading-relaxed">
                <h4 className="font-semibold text-white">Use of Personal Information</h4>
                <p>LudoKing Arena may use your information to:</p>
                <ul className="list-disc pl-5 space-y-1">
                    <li>Provide support and respond to inquiries</li>
                    <li>Send essential service updates</li>
                    <li>Offer marketing communications (with your consent) via SMS, Email, WhatsApp, or Voice Call</li>
                    <li>Comply with legal obligations or regulatory requests</li>
                </ul>
                <p>For more details, please note that we value your trust and are committed to protecting your personal data in accordance with applicable laws.</p>
            </div>
        ),
    },
    {
        id: "refund",
        title: "Refund Policy",
        subtitle: "Cancellations and returns",
        icon: RefreshCw, // Refresh icon serving as Refund symbol
        color: "text-red-400",
        bg: "bg-red-400/10",
        content: (
            <div className="space-y-4 text-sm text-[var(--color-text-secondary)] leading-relaxed">
                <p>We strive to ensure a fair and transparent gaming experience. Please read our refund and cancellation policy carefully.</p>

                <div className="space-y-2">
                    <strong className="text-white block">1. Battle Cancellations</strong>
                    <p>If a battle is cancelled due to technical issues or if a match is not found, the entry fee will be automatically refunded to your wallet instantly.</p>
                </div>

                <div className="space-y-2">
                    <strong className="text-white block">2. Withdrawal Failures</strong>
                    <p>In case a withdrawal request fails or is rejected by the admin, the amount will be credited back to your wallet immediately.</p>
                </div>

                <div className="space-y-2">
                    <strong className="text-white block">3. Disputes</strong>
                    <p>If you believe a transaction was made in error, please raise a dispute within 24 hours of the transaction. Our support team will review the case and process a refund if the claim is valid.</p>
                </div>
            </div>
        ),
    },
    {
        id: "terms",
        title: "Terms & Conditions",
        subtitle: "Rules of usage",
        icon: FileText,
        color: "text-blue-400",
        bg: "bg-blue-400/10",
        content: (
            <div className="space-y-6 text-sm text-[var(--color-text-secondary)] leading-relaxed">
                <div>
                    <h4 className="font-bold text-white mb-2">Introduction</h4>
                    <p>These Terms and Conditions of Use ("Terms"), together with our Privacy Policy ("Privacy Policy"), constitute a legally binding agreement ("Agreement") between You ("User" or "Player") and LudoKing Arena ("LudoKing Arena", "We", "Us", or "Our"). By accessing, registering, or using our Platform, you agree to be bound by these Terms and our Privacy Policy. If you do not agree with these Terms, please do not use the Platform.</p>
                </div>

                <div>
                    <h4 className="font-bold text-white mb-2">2. User Eligibility & Approval</h4>
                    <ul className="list-disc pl-5 space-y-1">
                        <li>You are at least 18 years of age and legally capable of entering into a binding agreement.</li>
                        <li>You are not a resident of: Andhra Pradesh, Assam, Nagaland, Odisha, Sikkim, Tamil Nadu, Telangana.</li>
                        <li>You are not legally barred from accessing or using games of skill under applicable law.</li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold text-white mb-2">3. Nature of Games</h4>
                    <p>LudoKing Arena hosts skill-based games in accordance with Section 12 of the Public Gambling Act, 1867. Games like Ludo, Chess, and Puzzle Challenges are primarily skill-based, where success depends on strategy and decision-making.</p>
                </div>

                <div>
                    <h4 className="font-bold text-white mb-2">4. Game Rules & Fair Play</h4>
                    <ul className="list-disc pl-5 space-y-1">
                        <li><strong>Recording Requirement:</strong> All players must record gameplay as a measure against cheating.</li>
                        <li><strong>Anti-Cheating:</strong> Zero-tolerance policy for bots or automation. Offenders face permanent bans.</li>
                        <li><strong>Disputes:</strong> Submit recording to support if a game fails to start. Without proof, games may be marked as lost.</li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold text-white mb-2">5. Deposits & Withdrawals</h4>
                    <p><strong>Deposits:</strong> Added via "Buy Chips". Suspicious transactions may block access.</p>
                    <p className="mt-1"><strong>Withdrawals:</strong> Processed within 1-5 business days. Incorrect details are not eligible for refunds.</p>
                    <p className="mt-1 text-xs text-white/50">Commission: A flat 5% commission applies on challenge amounts.</p>
                </div>

                <div>
                    <h4 className="font-bold text-white mb-2">6. Limitation of Liability</h4>
                    <p>LudoKing Arena is not responsible for technical connectivity failures on the user's side or incorrect withdrawals caused by inaccurate bank details.</p>
                </div>

                <div>
                    <h4 className="font-bold text-white mb-2">7. Governing Law</h4>
                    <p>This Agreement shall be governed by the laws of India. Disputes are subject to the exclusive jurisdiction of the courts of Delhi, India.</p>
                </div>

                <div className="bg-white/5 p-3 rounded-lg border border-white/10">
                    <h4 className="font-bold text-white text-xs uppercase mb-2">Summary</h4>
                    <ul className="list-disc pl-4 space-y-1 text-xs">
                        <li><strong>Eligibility:</strong> 18+ only. No users from prohibited states.</li>
                        <li><strong>Fair Play:</strong> Zero tolerance for cheating/collusion.</li>
                        <li><strong>Account:</strong> You are responsible for your credentials.</li>
                    </ul>
                </div>
            </div>
        ),
    },
    {
        id: "contact",
        title: "Contact Us",
        subtitle: "Get in touch",
        icon: Mail,
        color: "text-green-400",
        bg: "bg-green-400/10",
        content: (
            <div className="space-y-4 text-sm text-[var(--color-text-secondary)]">
                <p>Have questions or need assistance? Our support team is here to help.</p>

                <div className="grid gap-3 sm:grid-cols-2">
                    <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                        <span className="text-xs text-[var(--color-text-muted)] uppercase tracking-wider block mb-1">Email Support</span>
                        <a href="mailto:support@ludokingarena.com" className="text-white hover:text-green-400 transition-colors font-medium">
                            support@ludokingarena.com
                        </a>
                    </div>

                    <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                        <span className="text-xs text-[var(--color-text-muted)] uppercase tracking-wider block mb-1">Phone Support</span>
                        <a href="tel:+919876543210" className="text-white hover:text-green-400 transition-colors font-medium">
                            +91 98765 43210
                        </a>
                    </div>
                </div>

                <p className="text-xs text-[var(--color-text-muted)] pt-2">
                    Support hours: Monday - Saturday, 10:00 AM - 7:00 PM IST
                </p>
            </div>
        ),
    },
];

export default function LegalSupport() {
    const [openSection, setOpenSection] = useState("privacy");

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const toggleSection = (id) => {
        setOpenSection(openSection === id ? null : id);
    };

    return (
        <>
            <Header />
            <main className="min-h-screen pt-28 pb-20 px-4 sm:px-6 lg:px-8 grid-bg grid-bg-dots relative overflow-hidden">
                {/* Background Overlays */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[var(--color-bg-primary)]/40 to-[var(--color-bg-primary)] pointer-events-none" />

                <div className="max-w-3xl mx-auto relative z-10">
                    {/* Page Header */}
                    <div className="flex items-center gap-4 mb-8">
                        <div className="w-12 h-12 rounded-xl bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center">
                            <Shield size={24} className="text-yellow-500" />
                        </div>
                        <h1 className="text-3xl font-black font-[family-name:var(--font-heading)] uppercase tracking-wide text-white">
                            Legal <span className="text-white/30">&</span> Support
                        </h1>
                    </div>

                    {/* Accordion Container */}
                    <div className="space-y-4">
                        {SECTIONS.map((section) => {
                            const Icon = section.icon;
                            const isOpen = openSection === section.id;

                            return (
                                <div
                                    key={section.id}
                                    className={`rounded-2xl transition-all duration-300 border ${isOpen
                                        ? "bg-[var(--color-bg-card)] border-[var(--color-border-glow)] shadow-lg shadow-black/20"
                                        : "bg-[var(--color-bg-card)]/50 border-[var(--color-border-subtle)] hover:border-white/20"
                                        }`}
                                >
                                    <button
                                        onClick={() => toggleSection(section.id)}
                                        className="w-full flex items-center justify-between p-5 text-left"
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${section.bg} ${section.color}`}>
                                                <Icon size={20} />
                                            </div>
                                            <div>
                                                <h3 className="text-base font-bold text-white font-[family-name:var(--font-heading)]">
                                                    {section.title}
                                                </h3>
                                                <p className="text-xs text-[var(--color-text-muted)]">
                                                    {section.subtitle}
                                                </p>
                                            </div>
                                        </div>
                                        <div className={`transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}>
                                            <ChevronDown size={20} className="text-[var(--color-text-muted)]" />
                                        </div>
                                    </button>

                                    <div
                                        className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? "max-h-[1200px] opacity-100" : "max-h-0 opacity-0"
                                            }`}
                                    >
                                        <div className="p-5 pt-0 pb-6 border-t border-white/5 mt-2">
                                            <div className="pt-4">
                                                {section.content}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
