import { useState, useEffect } from "react";
import AdminLayout from "../../components/admin/layout/AdminLayout";
import { Users, ArrowDownLeft, ArrowUpRight, Wallet, TrendingUp, AlertCircle, RefreshCw } from "lucide-react";

export default function AdminDashboard() {
    const [stats, setStats] = useState({
        users: 1250,
        activeUsers: 340,
        totalDeposits: 54000,
        totalWithdrawals: 12500,
        pendingDeposits: 5,
        pendingWithdrawals: 8,
        revenue: 4200
    });

    // Mock data refresh
    const refreshStats = () => {
        // In real app, fetch from API
        setStats(prev => ({ ...prev, activeUsers: prev.activeUsers + Math.floor(Math.random() * 5) }));
    };

    return (
        <AdminLayout>
            <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold text-white tracking-tight">System Overview</h1>
                    <button
                        onClick={refreshStats}
                        className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors flex items-center gap-2 text-xs font-medium"
                    >
                        <RefreshCw size={14} /> Refresh Data
                    </button>
                </div>

                {/* Key Metrics Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {/* Total Revenue */}
                    <div className="bg-[#1E1E28] rounded-xl p-5 border border-white/5 relative overflow-hidden group hover:border-green-500/30 transition-colors">
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                            <TrendingUp size={40} className="text-green-500" />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Total Revenue</span>
                            <span className="text-3xl font-black text-white tracking-tight">₹{stats.revenue.toLocaleString()}</span>
                            <span className="text-[10px] text-green-500 mt-2 font-mono flex items-center gap-1">
                                <TrendingUp size={10} /> +12% today
                            </span>
                        </div>
                    </div>

                    {/* Total Users */}
                    <div className="bg-[#1E1E28] rounded-xl p-5 border border-white/5 relative overflow-hidden group hover:border-blue-500/30 transition-colors">
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                            <Users size={40} className="text-blue-500" />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Total Users</span>
                            <span className="text-3xl font-black text-white tracking-tight">{stats.users.toLocaleString()}</span>
                            <span className="text-[10px] text-blue-500 mt-2 font-mono flex items-center gap-1">
                                <Users size={10} /> {stats.activeUsers} active now
                            </span>
                        </div>
                    </div>

                    {/* Pending Deposits */}
                    <div className="bg-[#1E1E28] rounded-xl p-5 border border-orange-500/20 relative overflow-hidden group hover:border-orange-500/50 transition-colors">
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                            <ArrowDownLeft size={40} className="text-orange-500" />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-xs font-bold text-orange-500 uppercase tracking-wider mb-1 flex items-center gap-1">
                                <AlertCircle size={12} /> Pending Deposits
                            </span>
                            <span className="text-3xl font-black text-white tracking-tight">{stats.pendingDeposits}</span>
                            <button className="text-[10px] text-white bg-orange-500/20 px-2 py-1 rounde mt-2 w-fit rounded hover:bg-orange-500/30 transition-colors border border-orange-500/20">
                                Review Now
                            </button>
                        </div>
                    </div>

                    {/* Pending Withdrawals */}
                    <div className="bg-[#1E1E28] rounded-xl p-5 border border-red-500/20 relative overflow-hidden group hover:border-red-500/50 transition-colors">
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                            <ArrowUpRight size={40} className="text-red-500" />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-xs font-bold text-red-500 uppercase tracking-wider mb-1 flex items-center gap-1">
                                <AlertCircle size={12} /> Pending Withdrawals
                            </span>
                            <span className="text-3xl font-black text-white tracking-tight">{stats.pendingWithdrawals}</span>
                            <button className="text-[10px] text-white bg-red-500/20 px-2 py-1 rounde mt-2 w-fit rounded hover:bg-red-500/30 transition-colors border border-red-500/20">
                                Process Now
                            </button>
                        </div>
                    </div>
                </div>

                {/* Recent Activity Log Placeholder */}
                <div className="bg-[#1E1E28] rounded-xl border border-white/5 overflow-hidden">
                    <div className="px-6 py-4 border-b border-white/5 flex items-center justify-between">
                        <h3 className="tex-sm font-bold text-white">Live Activity Feed</h3>
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    </div>
                    <div className="p-0">
                        <table className="w-full text-left text-sm text-gray-400">
                            <thead className="bg-white/5 text-xs uppercase font-bold text-gray-500">
                                <tr>
                                    <th className="px-6 py-3 font-medium">Time</th>
                                    <th className="px-6 py-3 font-medium">User</th>
                                    <th className="px-6 py-3 font-medium">Action</th>
                                    <th className="px-6 py-3 font-medium text-right">Amount</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                <tr className="hover:bg-white/5 transition-colors">
                                    <td className="px-6 py-3 font-mono text-xs">10:42 PM</td>
                                    <td className="px-6 py-3 font-medium text-white">Rohan_99</td>
                                    <td className="px-6 py-3 flex items-center gap-2">
                                        <span className="w-1.5 h-1.5 rounded-full bg-green-500" /> Deposit Approved
                                    </td>
                                    <td className="px-6 py-3 text-right font-mono text-green-400">+₹500</td>
                                </tr>
                                <tr className="hover:bg-white/5 transition-colors">
                                    <td className="px-6 py-3 font-mono text-xs">10:40 PM</td>
                                    <td className="px-6 py-3 font-medium text-white">AmitKeys</td>
                                    <td className="px-6 py-3 flex items-center gap-2">
                                        <span className="w-1.5 h-1.5 rounded-full bg-red-500" /> Withdrawal Request
                                    </td>
                                    <td className="px-6 py-3 text-right font-mono text-red-400">-₹200</td>
                                </tr>
                                <tr className="hover:bg-white/5 transition-colors">
                                    <td className="px-6 py-3 font-mono text-xs">10:38 PM</td>
                                    <td className="px-6 py-3 font-medium text-white">System</td>
                                    <td className="px-6 py-3 flex items-center gap-2">
                                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500" /> Match Commission
                                    </td>
                                    <td className="px-6 py-3 text-right font-mono text-blue-400">+₹50</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

            </div>
        </AdminLayout>
    );
}
