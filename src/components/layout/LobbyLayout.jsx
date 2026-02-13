import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
    User, Play, Wallet, Share2, History, FileText,
    Bell, Headphones, Download, Shield, Menu, X, LogOut
} from "lucide-react";
import logo from "../../assets/images/logo.png";

const MENU_ITEMS = [
    { icon: User, label: "My Profile", path: "/lobby/profile" },
    { icon: Play, label: "Play Game", path: "/lobby" }, // Home/Lobby
    { icon: Wallet, label: "My Wallet", path: "/lobby/wallet" },
    { icon: Share2, label: "Refer and Earn", path: "/lobby/refer" },
    { icon: History, label: "Game History", path: "/lobby/history" },
    { icon: FileText, label: "Transaction History", path: "/lobby/transactions" },
    { icon: Share2, label: "Refer History", path: "/lobby/refer-history" },
    { icon: Bell, label: "Notification", path: "/lobby/notifications" },
    { icon: Headphones, label: "Support", path: "/lobby/support" },
    { icon: Download, label: "App Download", path: "/lobby/download" },
    { icon: Shield, label: "All Policy", path: "/lobby/policy" },
];

export default function LobbyLayout({ children }) {
    const [isSidebarOpen, setSidebarOpen] = useState(false);
    const location = useLocation();
    const [userData, setUserData] = useState({ name: "Player", balance: 0, referralCode: "LUDO123" });

    useEffect(() => {
        // Load mock user data
        const stored = localStorage.getItem("ludo_user");
        if (stored) {
            const parsed = JSON.parse(stored);
            setUserData({
                name: parsed.phone || parsed.email || "Player",
                balance: 150, // Mock balance
                referralCount: 5
            });
        }
    }, []);

    const toggleSidebar = () => setSidebarOpen(!isSidebarOpen);
    const closeSidebar = () => setSidebarOpen(false);

    return (
        <div className="min-h-screen bg-[#0F0F16] text-white flex overflow-hidden font-inter">

            {/* SIDEBAR OVERLAY (Mobile) */}
            {isSidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/60 z-40 lg:hidden backdrop-blur-sm"
                    onClick={closeSidebar}
                />
            )}

            {/* SIDEBAR (Left Panel) */}
            <aside
                className={`fixed lg:relative top-0 left-0 h-full w-[280px] bg-[#16161e] border-r border-white/5 z-50 transition-transform duration-300 transform ${isSidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
                    } flex flex-col shadow-2xl`}
            >
                {/* Profile Header in Sidebar */}
                <div className="p-6 border-b border-white/5 bg-gradient-to-r from-purple-900/20 to-indigo-900/20">
                    <div className="flex items-center gap-3 mb-1">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center text-gray-900 font-bold text-lg shadow-lg">
                            {userData.name[0].toUpperCase()}
                        </div>
                        <div className="overflow-hidden">
                            <h3 className="font-bold text-white truncate max-w-[150px]">{userData.name}</h3>
                            <p className="text-xs text-yellow-500 font-medium">+91 98*** **210</p>
                        </div>
                    </div>
                </div>

                {/* Navigation Items */}
                <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1 custom-scrollbar">
                    {MENU_ITEMS.map((item) => {
                        const isActive = location.pathname === item.path;
                        const Icon = item.icon;
                        return (
                            <Link
                                key={item.label}
                                to={item.path}
                                onClick={closeSidebar}
                                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${isActive
                                    ? "bg-gradient-to-r from-purple-600/20 to-indigo-600/20 text-white border border-purple-500/30 shadow-inner"
                                    : "text-gray-400 hover:text-white hover:bg-white/5"
                                    }`}
                            >
                                <Icon size={18} className={isActive ? "text-purple-400" : "text-gray-500"} />
                                <span className="text-sm font-medium">{item.label}</span>
                                {isActive && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-purple-500 shadow-[0_0_8px_rgba(168,85,247,0.8)]" />}
                            </Link>
                        );
                    })}
                </div>

                {/* Footer / Version */}
                <div className="p-4 border-t border-white/5 space-y-3">
                    <button
                        onClick={() => {
                            if (window.confirm("Are you sure you want to logout?")) {
                                localStorage.removeItem("ludo_user");
                                window.location.href = "/";
                            }
                        }}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-500/10 transition-colors font-medium text-sm"
                    >
                        <LogOut size={18} />
                        Logout Session
                    </button>
                    <p className="text-[10px] text-gray-600 text-center">v1.0.0 • LudoKing Arena Gaming</p>
                </div>
            </aside>

            {/* MAIN CONTENT AREA */}
            <div className="flex-1 flex flex-col h-full relative w-full lg:w-[calc(100%-280px)]">

                {/* TOP BAR */}
                <header className="h-16 px-4 flex items-center justify-between border-b border-white/5 bg-[#16161e]/80 backdrop-blur-md sticky top-0 z-30">
                    <div className="flex items-center gap-3">
                        <button
                            onClick={toggleSidebar}
                            className="p-2 lg:hidden rounded-lg hover:bg-white/5 text-gray-400"
                        >
                            <Menu size={24} />
                        </button>
                        <div className="flex flex-col">
                            <span className="text-sm font-bold tracking-wide uppercase font-heading text-white">LudoKing</span>
                            <div className="flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                                <span className="text-[10px] font-medium text-green-500 uppercase tracking-wider">Live</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        {/* Referral Badge */}
                        <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/20">
                            <Share2 size={12} className="text-green-400" />
                            <span className="text-xs font-bold text-green-400">Refer: {userData.referralCount || 0}</span>
                        </div>

                        {/* Wallet Badge */}
                        <div className="flex items-center gap-2 pl-3 pr-4 py-1.5 rounded-lg bg-yellow-500/10 border border-yellow-500/20 active:scale-95 transition-transform cursor-pointer">
                            <div className="w-6 h-6 rounded-full bg-yellow-500 flex items-center justify-center text-[#0F0F16]">
                                <span className="font-bold text-xs">₹</span>
                            </div>
                            <div className="flex flex-col leading-none">
                                <span className="text-[10px] text-yellow-500/80 font-medium uppercase">Cash</span>
                                <span className="text-sm font-bold text-white">₹{userData.balance}</span>
                            </div>
                        </div>
                    </div>
                </header>

                {/* PAGE CONTENT */}
                <main className="flex-1 overflow-y-auto bg-[#0F0F16] relative pb-20 lg:pb-8">
                    {children}
                </main>

                {/* INSTALL APP PROMPT (Mobile Only - Bottom Fixed) */}
                <div className="lg:hidden fixed bottom-4 left-4 right-4 z-40">
                    <div className="flex items-center justify-between p-3 rounded-xl bg-[#1E1E28] border border-white/10 shadow-2xl">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-purple-600 flex items-center justify-center">
                                <Download size={20} className="text-white" />
                            </div>
                            <div>
                                <p className="text-sm font-bold text-white">Install App</p>
                                <p className="text-[10px] text-gray-400">Best experience on mobile</p>
                            </div>
                        </div>
                        <button className="px-4 py-2 bg-yellow-500 text-black text-xs font-bold rounded-lg hover:bg-yellow-400 transition-colors">
                            Install
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
}
