import { useState } from "react";
import LobbyLayout from "../../components/layout/LobbyLayout";
import { Headphones, Mail, MessageCircle, ArrowRight, ChevronDown, ChevronUp } from "lucide-react";

export default function SupportPage() {
    const [openFaq, setOpenFaq] = useState(null);

    const faqs = [
        {
            question: "How to withdraw money?",
            answer: "Go to the Wallet page and click 'Withdraw'. Enter the amount (Min ₹100). The money will be transferred instantly to your linked UPI ID or Bank Account."
        },
        {
            question: "Game not loading?",
            answer: "Please check your internet connection. If the issue persists, try clearing your browser cache or open the game in Chrome Incognito mode. Ensure you are using the latest version of your browser."
        },
        {
            question: "Referral bonus not received?",
            answer: "Referral amount is credited only after your friend makes their first successful deposit of ₹50 or more. You can check the status in the 'Refer History' section."
        },
        {
            question: "Change bank details?",
            answer: "For security reasons, you cannot change your bank details manually once verified. Please contact our support team via WhatsApp with your new bank proof to request a change."
        }
    ];

    const toggleFaq = (index) => {
        setOpenFaq(openFaq === index ? null : index);
    };

    return (
        <LobbyLayout>
            <div className="max-w-2xl mx-auto px-4 py-8 pb-24">
                <h1 className="text-2xl font-bold mb-6 flex items-center gap-2 text-white">
                    <Headphones className="text-green-500" /> Support
                </h1>

                <div className="space-y-6">
                    {/* WhatsApp Tile */}
                    <div className="bg-[#1E1E28] p-6 rounded-2xl border border-white/5 flex items-center justify-between hover:bg-white/5 transition-colors cursor-pointer group shadow-lg">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-green-500/10 flex items-center justify-center text-green-500 shadow-lg shadow-green-500/10 group-hover:scale-110 transition-transform">
                                <MessageCircle size={24} />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-white">WhatsApp Support</h3>
                                <p className="text-sm text-gray-400">Instant Help (10 AM - 7 PM)</p>
                            </div>
                        </div>
                        <ArrowRight size={20} className="text-gray-500 group-hover:text-white transition-colors" />
                    </div>

                    {/* Email Tile */}
                    <div className="bg-[#1E1E28] p-6 rounded-2xl border border-white/5 flex items-center justify-between hover:bg-white/5 transition-colors cursor-pointer group shadow-lg">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500 shadow-lg shadow-blue-500/10 group-hover:scale-110 transition-transform">
                                <Mail size={24} />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-white">Email Us</h3>
                                <p className="text-sm text-gray-400">Response within 24 hours</p>
                            </div>
                        </div>
                        <ArrowRight size={20} className="text-gray-500 group-hover:text-white transition-colors" />
                    </div>

                    {/* Common FAQs */}
                    <div className="pt-8">
                        <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4 ml-1">Common Issues</h3>
                        <div className="space-y-3">
                            {faqs.map((faq, index) => (
                                <div
                                    key={index}
                                    className="bg-[#1E1E28] rounded-xl border border-white/5 overflow-hidden transition-all duration-300"
                                >
                                    <button
                                        onClick={() => toggleFaq(index)}
                                        className="w-full p-4 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
                                    >
                                        <span className="text-sm font-bold text-white max-w-[90%]">{faq.question}</span>
                                        {openFaq === index ? (
                                            <ChevronUp size={18} className="text-gray-400" />
                                        ) : (
                                            <ChevronDown size={18} className="text-gray-400" />
                                        )}
                                    </button>

                                    <div
                                        className={`transition-all duration-300 ease-in-out overflow-hidden ${openFaq === index ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
                                            }`}
                                    >
                                        <div className="p-4 pt-0 text-sm text-gray-400 border-t border-white/5 leading-relaxed bg-black/20">
                                            {faq.answer}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </LobbyLayout>
    );
}
