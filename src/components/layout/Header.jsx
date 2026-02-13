import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { NAV_LINKS } from "../../constants";
import Button from "../ui/Button";
import logoImg from "../../assets/images/logo.png";

export default function Header() {
    const navigate = useNavigate();
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 1024) setIsOpen(false);
        };
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const handlePlayNow = () => {
        const user = localStorage.getItem("ludo_user");
        if (user) {
            navigate("/lobby");
        } else {
            navigate("/login");
        }
    };

    return (
        <header
            id="header"
            className="fixed top-0 left-0 right-0 z-50 py-4 px-4 sm:px-6 lg:px-8 transition-all duration-300"
        >
            <div
                className={`max-w-6xl mx-auto rounded-full px-6 py-2 transition-all duration-500 border ${isScrolled
                        ? "bg-[#0a0a1a]/80 backdrop-blur-xl border-white/10 shadow-2xl shadow-black/50"
                        : "bg-white/[0.03] border-white/5 backdrop-blur-md"
                    }`}
            >
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <Link
                        to="/"
                        className="flex items-center gap-2.5 group shrink-0"
                        id="logo-link"
                    >
                        <div className="relative">
                            <img
                                src={logoImg}
                                alt="LudoKing Arena"
                                className="w-8 h-8 rounded-lg object-cover"
                            />
                            <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-[#0a0a1a]" />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-base font-black font-[family-name:var(--font-heading)] text-white leading-none uppercase italic tracking-tighter">
                                LudoKing
                            </span>
                            <span className="text-[8px] font-bold tracking-[0.25em] uppercase text-yellow-500 leading-none mt-0.5">
                                Arena
                            </span>
                        </div>
                    </Link>

                    {/* Desktop Nav - Clean Pill Mode */}
                    <nav className="hidden lg:flex items-center gap-7 mx-4" id="desktop-nav">
                        {NAV_LINKS.map((link) => (
                            <a
                                key={link.label}
                                href={link.href}
                                className="text-[10px] font-bold uppercase tracking-[0.15em] text-gray-400 hover:text-white transition-colors duration-200"
                            >
                                {link.label}
                            </a>
                        ))}
                    </nav>

                    {/* Desktop CTA */}
                    <div className="hidden md:flex items-center gap-4 shrink-0" id="desktop-cta">
                        <Link
                            to="/login"
                            className="text-[10px] font-bold text-gray-400 hover:text-white uppercase tracking-widest transition-colors"
                        >
                            Login
                        </Link>
                        <Button
                            onClick={handlePlayNow}
                            variant="gold"
                            size="sm"
                            className="px-5 py-2 rounded-full font-black uppercase italic tracking-wider text-[10px]"
                        >
                            PLAY NOW
                        </Button>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button
                        id="mobile-menu-toggle"
                        className="lg:hidden p-1.5 rounded-full text-gray-400 hover:text-white transition-colors"
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label="Toggle menu"
                    >
                        {isOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <div
                id="mobile-menu"
                className={`lg:hidden max-w-6xl mx-auto overflow-hidden transition-all duration-300 ease-in-out mt-2 ${isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                    }`}
            >
                <div className="bg-[#0a0a1a]/95 backdrop-blur-2xl border border-white/10 rounded-3xl p-6 space-y-6">
                    <div className="flex flex-col gap-4">
                        {NAV_LINKS.map((link) => (
                            <a
                                key={link.label}
                                href={link.href}
                                className="text-xs font-bold uppercase tracking-widest text-gray-300"
                                onClick={() => setIsOpen(false)}
                            >
                                {link.label}
                            </a>
                        ))}
                    </div>
                    <div className="pt-4 border-t border-white/5 flex flex-col gap-3">
                        <Link
                            to="/login"
                            className="w-full py-3 text-center text-[10px] font-bold uppercase tracking-widest text-gray-400 border border-white/5 rounded-full"
                            onClick={() => setIsOpen(false)}
                        >
                            Sign In
                        </Link>
                        <Button
                            onClick={handlePlayNow}
                            variant="gold"
                            size="md"
                            className="w-full py-3 rounded-full font-black uppercase italic"
                        >
                            PLAY NOW
                        </Button>
                    </div>
                </div>
            </div>
        </header>
    );
}
