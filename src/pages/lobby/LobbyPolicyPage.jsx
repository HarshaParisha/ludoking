import { useState } from "react";
import LobbyLayout from "../../components/layout/LobbyLayout";
import { Shield, RefreshCw, FileText, Mail, ChevronDown } from "lucide-react";

// Reusing content from LegalSupport but adapted for Lobby view
const SECTIONS = [
    {
        id: "privacy",
        title: "Privacy Policy",
        subtitle: "How we handle your data",
        icon: Shield,
        color: "text-yellow-500",
        bg: "bg-yellow-500/10",
        content: (
            <div className="space-y-4 text-sm text-gray-400 leading-relaxed">
                <h4 className="font-semibold text-white">Use of Personal Information</h4>
                <p>LudoKing Arena may use your information to:</p>
                <ul className="list-disc pl-5 space-y-1">
                    <li>Provide support and respond to inquiries</li>
                    <li>Send essential service updates</li>
                    <li>Offer marketing communications (with your consent)</li>
                    <li>Comply with legal obligations</li>
                </ul>
            </div>
        ),
    },
    {
        id: "refund",
        title: "Refund Policy",
        subtitle: "Cancellations and returns",
        icon: RefreshCw,
        color: "text-red-400",
        bg: "bg-red-400/10",
        content: (
            <div className="space-y-4 text-sm text-gray-400 leading-relaxed">
                <div className="space-y-2">
                    <strong className="text-white block">1. Battle Cancellations</strong>
                    <p>If a battle is cancelled due to technical issues, the entry fee will be refunded instantly.</p>
                </div>
                <div className="space-y-2">
                    <strong className="text-white block">2. Withdrawal Failures</strong>
                    <p>Failed withdrawals are credited back immediately.</p>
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
            <div className="space-y-4 text-sm text-gray-400 leading-relaxed">
                <p>By using our Platform, you agree to:</p>
                <ul className="list-disc pl-5 space-y-1">
                    <li>Be at least 18 years old.</li>
                    <li>Not reside in prohibited states (Andhra, Assam, etc.).</li>
                    <li>Play fairly without cheats or bots.</li>
                    <li>Verify your identity for withdrawals.</li>
                </ul>
                <p className="text-xs mt-2">Full terms available on website.</p>
            </div>
        ),
    },
];

export default function LobbyPolicyPage() {
    const [openSection, setOpenSection] = useState("privacy");

    const toggleSection = (id) => {
        setOpenSection(openSection === id ? null : id);
    };

    return (
        <LobbyLayout>
            <div className="max-w-3xl mx-auto px-4 py-8">
                <h1 className="text-xl font-bold mb-6 flex items-center gap-2 text-white">
                    <Shield className="text-gray-400" /> Platform Policies
                </h1>

                <div className="space-y-4">
                    {SECTIONS.map((section) => {
                        const Icon = section.icon;
                        const isOpen = openSection === section.id;

                        return (
                            <div
                                key={section.id}
                                className={`rounded-xl transition-all duration-300 border ${isOpen
                                    ? "bg-[#1E1E28] border-white/10"
                                    : "bg-[#1E1E28]/50 border-white/5 hover:border-white/10"
                                    }`}
                            >
                                <button
                                    onClick={() => toggleSection(section.id)}
                                    className="w-full flex items-center justify-between p-4 text-left"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${section.bg} ${section.color}`}>
                                            <Icon size={20} />
                                        </div>
                                        <div>
                                            <h3 className="text-sm font-bold text-white">
                                                {section.title}
                                            </h3>
                                            <p className="text-xs text-gray-500">
                                                {section.subtitle}
                                            </p>
                                        </div>
                                    </div>
                                    <div className={`transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}>
                                        <ChevronDown size={20} className="text-gray-500" />
                                    </div>
                                </button>

                                <div
                                    className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
                                        }`}
                                >
                                    <div className="p-4 pt-0 border-t border-white/5 mt-2">
                                        <div className="pt-2">
                                            {section.content}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </LobbyLayout>
    );
}
