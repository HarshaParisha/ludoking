import { useState } from "react";
import AdminLayout from "../../components/admin/layout/AdminLayout";
import {
    Settings, Save, Smartphone, Percent, Sliders,
    ShieldAlert, Power, MessageCircle, AlertTriangle
} from "lucide-react";

export default function AdminSettings() {
    const [settings, setSettings] = useState({
        depositLimit: 2000,
        minWithdraw: 100,
        supportWhatsapp: "+91 98765 43210",
        commission: 10,  // %
        referralBonus: 10, // Fixed Amount
        maintenanceMode: false,
        autoApproveWithdrawals: false, // New feature for demo
    });

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setSettings(prev => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value
        }));
    };

    const handleSave = () => {
        // In a real app, this would be an API call
        const btn = document.getElementById('save-btn');
        if (btn) {
            btn.innerHTML = "Saving...";
            setTimeout(() => {
                btn.innerHTML = "Changes Saved!";
                setTimeout(() => btn.innerHTML = "Save Configurations", 2000);
            }, 800);
        }
    };

    return (
        <AdminLayout>
            <div className="max-w-5xl mx-auto pb-20 sm:pb-0">

                {/* Page Header */}
                <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-white flex items-center gap-3">
                            <div className="p-2 bg-blue-600 rounded-lg shadow-lg shadow-blue-600/20">
                                <Settings size={24} className="text-white" />
                            </div>
                            System Settings
                        </h1>
                        <p className="text-sm text-gray-400 mt-1 ml-1">Configure global platform rules and limits.</p>
                    </div>

                    {/* Desktop Save Button (Hidden on Mobile) */}
                    <button
                        onClick={handleSave}
                        id="save-btn-desktop"
                        className="hidden sm:flex px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl shadow-lg shadow-blue-600/20 items-center gap-2 transition-all active:scale-95"
                    >
                        <Save size={18} /> Save Configurations
                    </button>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

                    {/* 1. FINANCIAL CONTROLS CARD */}
                    <div className="bg-[#1E1E28] rounded-2xl border border-white/5 overflow-hidden flex flex-col">
                        <div className="p-5 border-b border-white/5 bg-white/[0.02]">
                            <h3 className="text-base font-bold text-white flex items-center gap-2">
                                <Sliders size={18} className="text-blue-500" />
                                Financial Limits
                            </h3>
                        </div>
                        <div className="p-5 space-y-5 flex-1">
                            <div>
                                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">
                                    Max Deposit (Risk Limit)
                                </label>
                                <div className="relative group">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-bold">₹</span>
                                    <input
                                        type="number"
                                        name="depositLimit"
                                        value={settings.depositLimit}
                                        onChange={handleChange}
                                        className="w-full bg-black/20 border border-white/10 group-hover:border-blue-500/30 transition-colors rounded-xl pl-10 pr-4 py-3 text-white font-mono font-bold focus:border-blue-500 focus:outline-none focus:bg-black/40"
                                    />
                                </div>
                                <p className="text-[10px] text-gray-500 mt-1.5 flex items-center gap-1">
                                    <ShieldAlert size={10} /> Triggers manual review above this.
                                </p>
                            </div>

                            <div>
                                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">
                                    Min Withdrawal Amount
                                </label>
                                <div className="relative group">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-bold">₹</span>
                                    <input
                                        type="number"
                                        name="minWithdraw"
                                        value={settings.minWithdraw}
                                        onChange={handleChange}
                                        className="w-full bg-black/20 border border-white/10 group-hover:border-blue-500/30 transition-colors rounded-xl pl-10 pr-4 py-3 text-white font-mono font-bold focus:border-blue-500 focus:outline-none focus:bg-black/40"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* 2. REVENUE & COMMISSION CARD */}
                    <div className="bg-[#1E1E28] rounded-2xl border border-white/5 overflow-hidden flex flex-col">
                        <div className="p-5 border-b border-white/5 bg-white/[0.02]">
                            <h3 className="text-base font-bold text-white flex items-center gap-2">
                                <Percent size={18} className="text-green-500" />
                                Revenue Engine
                            </h3>
                        </div>
                        <div className="p-5 space-y-5 flex-1">
                            <div>
                                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">
                                    Platform Commission
                                </label>
                                <div className="relative group">
                                    <input
                                        type="number"
                                        name="commission"
                                        value={settings.commission}
                                        onChange={handleChange}
                                        className="w-full bg-black/20 border border-white/10 group-hover:border-green-500/30 transition-colors rounded-xl px-4 py-3 text-white font-mono font-bold focus:border-green-500 focus:outline-none focus:bg-black/40"
                                    />
                                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 font-bold">%</span>
                                </div>
                                <p className="text-[10px] text-gray-500 mt-1.5">
                                    Applied to every game pot.
                                </p>
                            </div>

                            <div>
                                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">
                                    Referral Bonus (Per User)
                                </label>
                                <div className="relative group">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-bold">₹</span>
                                    <input
                                        type="number"
                                        name="referralBonus"
                                        value={settings.referralBonus}
                                        onChange={handleChange}
                                        className="w-full bg-black/20 border border-white/10 group-hover:border-green-500/30 transition-colors rounded-xl pl-10 pr-4 py-3 text-white font-mono font-bold focus:border-green-500 focus:outline-none focus:bg-black/40"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* 3. SUPPORT CONTACT CARD */}
                    <div className="bg-[#1E1E28] rounded-2xl border border-white/5 overflow-hidden flex flex-col md:col-span-2 lg:col-span-1">
                        <div className="p-5 border-b border-white/5 bg-white/[0.02]">
                            <h3 className="text-base font-bold text-white flex items-center gap-2">
                                <MessageCircle size={18} className="text-purple-500" />
                                Support Config
                            </h3>
                        </div>
                        <div className="p-5 space-y-5 flex-1">
                            <div>
                                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">
                                    Official WhatsApp Number
                                </label>
                                <div className="relative group">
                                    <Smartphone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                                    <input
                                        type="text"
                                        name="supportWhatsapp"
                                        value={settings.supportWhatsapp}
                                        onChange={handleChange}
                                        className="w-full bg-black/20 border border-white/10 group-hover:border-purple-500/30 transition-colors rounded-xl pl-12 pr-4 py-3 text-white font-mono font-medium focus:border-purple-500 focus:outline-none focus:bg-black/40"
                                        placeholder="+91..."
                                    />
                                </div>
                                <p className="text-[10px] text-gray-500 mt-1.5">
                                    Displayed on Support & Wallet pages.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* 4. DANGER ZONE / SYSTEM SWITCHES */}
                    <div className="bg-gradient-to-br from-[#1E1E28] to-[#1a1a24] rounded-2xl border border-red-500/20 overflow-hidden md:col-span-2 lg:col-span-3">
                        <div className="p-5 border-b border-red-500/10 bg-red-500/5 flex items-center justify-between">
                            <h3 className="text-base font-bold text-white flex items-center gap-2">
                                <Power size={18} className="text-red-500" />
                                System Control
                            </h3>
                            <span className="text-[10px] font-bold bg-red-500/10 text-red-500 px-2 py-1 rounded border border-red-500/20 uppercase tracking-wide">
                                Authorized Only
                            </span>
                        </div>

                        <div className="p-6 grid gap-6 sm:grid-cols-2">

                            {/* Maintenance Toggle */}
                            <div className="flex items-center justify-between p-4 bg-black/20 rounded-xl border border-white/5 transition-all hover:border-red-500/30">
                                <div className="pr-4">
                                    <p className="text-sm font-bold text-white mb-1">Maintenance Mode</p>
                                    <p className="text-xs text-gray-500 leading-relaxed">
                                        Stops all new deposits and game matches immediately. Existing games finish normally.
                                    </p>
                                </div>
                                <label className="relative inline-flex items-center cursor-pointer shrink-0">
                                    <input
                                        type="checkbox"
                                        name="maintenanceMode"
                                        checked={settings.maintenanceMode}
                                        onChange={handleChange}
                                        className="sr-only peer"
                                    />
                                    <div className="w-12 h-7 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-red-600 shadow-inner"></div>
                                </label>
                            </div>

                            {/* Auto-Withdraw Toggle (Mock) */}
                            <div className="flex items-center justify-between p-4 bg-black/20 rounded-xl border border-white/5 transition-all hover:border-blue-500/30">
                                <div className="pr-4">
                                    <p className="text-sm font-bold text-white mb-1">Auto-Approve Withdrawals</p>
                                    <p className="text-xs text-gray-500 leading-relaxed">
                                        Automatically approve payouts under ₹500 for trusted users. (Beta)
                                    </p>
                                </div>
                                <label className="relative inline-flex items-center cursor-pointer shrink-0">
                                    <input
                                        type="checkbox"
                                        name="autoApproveWithdrawals"
                                        checked={settings.autoApproveWithdrawals}
                                        onChange={handleChange}
                                        className="sr-only peer"
                                    />
                                    <div className="w-12 h-7 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600 shadow-inner"></div>
                                </label>
                            </div>

                        </div>
                    </div>

                </div>

                {/* Mobile Floating Save Button */}
                <div className="fixed bottom-6 right-6 left-6 sm:hidden z-20">
                    <button
                        onClick={handleSave}
                        id="save-btn-mobile"
                        className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-2xl shadow-xl shadow-blue-600/30 flex items-center justify-center gap-2 transition-transform active:scale-95"
                    >
                        <Save size={20} /> Save Changes
                    </button>
                </div>

            </div>
        </AdminLayout>
    );
}
