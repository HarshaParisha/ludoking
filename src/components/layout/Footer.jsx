import { FOOTER_LINKS } from "../../constants";
import logoImg from "../../assets/images/logo.png";
import {
    Instagram,
    Twitter,
    Youtube,
    MessageCircle,
    Mail,
    Phone,
} from "lucide-react";

const socialLinks = [
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Youtube, href: "#", label: "YouTube" },
    { icon: MessageCircle, href: "#", label: "Telegram" },
];

export default function Footer() {
    return (
        <footer
            id="footer"
            className="relative bg-[#0a0a1a] border-t border-white/5 overflow-hidden grid-bg grid-bg-dots"
        >
            {/* Subtle Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-purple-900/5 pointer-events-none" />

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Main Footer */}
                <div className="py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
                    {/* Brand Column */}
                    <div className="space-y-6">
                        <a href="#home" className="flex items-center gap-3 group">
                            <img
                                src={logoImg}
                                alt="LudoKing Arena"
                                className="w-10 h-10 rounded-xl object-cover shadow-lg"
                            />
                            <div className="flex flex-col">
                                <span className="text-xl font-black font-[family-name:var(--font-heading)] text-white italic uppercase tracking-tighter">
                                    LudoKing
                                </span>
                                <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-yellow-500 leading-none mt-1">
                                    Arena
                                </span>
                            </div>
                        </a>
                        <p className="text-[var(--color-text-secondary)] text-sm leading-relaxed max-w-xs font-medium">
                            The ultimate destination for fantasy gaming enthusiasts. Play fair, win big, and enjoy instant withdrawals.
                        </p>

                        {/* Social Links */}
                        <div className="flex gap-4">
                            {socialLinks.map(({ icon: Icon, href, label }) => (
                                <a
                                    key={label}
                                    href={href}
                                    aria-label={label}
                                    className="w-10 h-10 rounded-xl flex items-center justify-center bg-white/5 text-gray-400 hover:bg-yellow-500 hover:text-black transition-all duration-300 transform hover:-translate-y-1 shadow-lg"
                                >
                                    <Icon size={18} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Link Columns */}
                    {Object.entries(FOOTER_LINKS).map(([category, links]) => (
                        <div key={category}>
                            <h4 className="text-sm font-black uppercase tracking-[0.15em] text-white mb-8 border-l-2 border-yellow-500 pl-4 italic">
                                {category === 'company' ? 'Quick Links' : category === 'legal' ? 'Legal' : category}
                            </h4>
                            <ul className="space-y-4">
                                {links.map((link) => (
                                    <li key={link.label}>
                                        <a
                                            href={link.href}
                                            className="text-sm text-gray-400 hover:text-white hover:translate-x-2 transition-all duration-300 flex items-center gap-2 group font-medium"
                                        >
                                            <span className="w-1.5 h-1.5 rounded-full bg-yellow-500/0 group-hover:bg-yellow-500 transition-all duration-300" />
                                            {link.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Bottom Bar */}
                <div className="py-8 border-t border-white/5 flex flex-col items-center gap-6">
                    <p className="text-[11px] font-bold text-gray-500 tracking-widest uppercase">
                        © {new Date().getFullYear()} LudoKing Arena. All rights reserved.
                    </p>
                    <div className="max-w-2xl text-center">
                        <p className="text-[10px] text-gray-600 font-medium leading-relaxed">
                            Disclaimer: This game involves an element of financial risk and may be habit-forming.
                            Participating players must be 18+ and reside in permitted territories.
                            Please play responsibly and at your own risk.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
