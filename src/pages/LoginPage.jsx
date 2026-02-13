import ModernSignIn from "../components/ui/ModernSignIn";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function LoginPage() {
    return (
        <div className="min-h-screen relative flex items-center justify-center p-4 overflow-hidden bg-[#0A0A1A] grid-bg grid-bg-hero">

            {/* Background Professional Overlays */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0A0A1A]/40 to-[#0A0A1A] pointer-events-none" />

            {/* Ambient Orbs */}
            <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />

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

            {/* Sign In Component */}
            <ModernSignIn />

        </div>
    );
}
