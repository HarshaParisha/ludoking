import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
    Menu, X, LayoutDashboard, Wallet, Users, Settings,
    ArrowDownLeft, ArrowUpRight, Shield, LogOut, FileText, FileCheck
} from "lucide-react";
import logo from "../../../assets/images/logo.png";

const ADMIN_MENU = [
    { icon: LayoutDashboard, label: "Dashboard", path: "/admin/dashboard" },
    { icon: ArrowDownLeft, label: "Deposit Requests", path: "/admin/deposits" },
    { icon: ArrowUpRight, label: "Withdraw Requests", path: "/admin/withdrawals" },
    { icon: Wallet, label: "Wallet Control", path: "/admin/wallets" },
    { icon: Users, label: "User Management", path: "/admin/users" },
    { icon: FileCheck, label: "KYC Requests", path: "/admin/kyc" },
    { icon: FileText, label: "Transaction Logs", path: "/admin/transactions" },
    { icon: Shield, label: "Fraud & Risk", path: "/admin/fraud" },
    { icon: Settings, label: "Settings", path: "/admin/settings" },
];

export default function AdminLayout({ children }) {
    const location = useLocation();
    const [isSidebarOpen, setSidebarOpen] = useState(false);
    const [adminName, setAdminName] = useState("Super Admin");

    useEffect(() => {
        // Check if logged in
        const admin = localStorage.getItem("ludo_admin");
        if (!admin) {
            window.location.href = "/admin/login";
        }
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("ludo_admin");
        window.location.href = "/admin/login";
    };

    return (
        <div className="flex h-screen bg-[#0F0F16] text-gray-100 font-inter overflow-hidden">

            {/* Sidebar Overlay (Mobile) */}
            {isSidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/60 z-40 lg:hidden backdrop-blur-sm"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside className={`fixed lg:relative inset-y-0 left-0 w-64 bg-[#16161E] border-r border-white/5 z-50 transform transition-transform duration-300 lg:translate-x-0 flex flex-col ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"
                }`}>
                <div className="p-6 border-b border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-red-600 flex items-center justify-center text-white font-bold text-xs shadow-lg shadow-red-600/20">
                            A
                        </div>
                        <span className="font-bold text-white tracking-wide uppercase text-sm">Admin Panel</span>
                    </div>
                    <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-gray-400">
                        <X size={20} />
                    </button>
                </div>

                <nav className="flex-1 overflow-y-auto p-4 space-y-1 custom-scrollbar">
                    {ADMIN_MENU.map((item) => {
                        const isActive = location.pathname === item.path;
                        const Icon = item.icon;
                        return (
                            <Link
                                key={item.label}
                                to={item.path}
                                onClick={() => setSidebarOpen(false)}
                                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-sm font-medium ${isActive
                                    ? "bg-red-600/10 text-red-500 border border-red-600/20"
                                    : "text-gray-400 hover:text-white hover:bg-white/5"
                                    }`}
                            >
                                <Icon size={18} className={isActive ? "text-red-500" : "text-gray-500"} />
                                {item.label}
                            </Link>
                        );
                    })}
                </nav>

                <div className="p-4 border-t border-white/5">
                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-xl transition-colors text-sm font-medium"
                    >
                        <LogOut size={18} />
                        Logout Session
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
                {/* Top Header */}
                <header className="h-16 bg-[#16161E] border-b border-white/5 px-6 flex items-center justify-between">
                    <button onClick={() => setSidebarOpen(true)} className="lg:hidden text-gray-400 p-2 rounded-lg hover:bg-white/5">
                        <Menu size={24} />
                    </button>

                    <h2 className="text-lg font-bold text-white hidden sm:block">
                        {ADMIN_MENU.find(m => m.path === location.pathname)?.label || "Dashboard"}
                    </h2>

                    <div className="flex items-center gap-4">
                        <span className="text-xs font-mono text-green-400 bg-green-500/10 px-2 py-1 rounded border border-green-500/20 flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" /> SYSTEM ONLINE
                        </span>
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gray-700 to-gray-800 border border-white/10 flex items-center justify-center text-xs font-bold font-mono">
                            SA
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 overflow-y-auto bg-[#0F0F16] p-4 sm:p-6 lg:p-8">
                    {children}
                </main>
            </div>
        </div>
    );
}
