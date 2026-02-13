import { useState } from "react";
import AdminLayout from "../../components/admin/layout/AdminLayout";
import { AlertTriangle, Lock, Unlock, Eye, Users } from "lucide-react";

export default function FraudRisk() {
    const [flaggedUsers] = useState([
        { id: "USR003", user: "Cheater_01", risk: "HIGH", reason: "Multiple Deposits with Same UTR", status: "BANNED" },
        { id: "USR009", user: "Bot_X", risk: "MEDIUM", reason: "Unusually Fast Gameplay", status: "FLAGGED" },
        { id: "USR015", user: "Spammer_99", risk: "LOW", reason: "Bonus Abuse Attempt", status: "ACTIVE" },
    ]);

    const [dupUTRs] = useState([
        { utr: "123456789012", count: 3, users: ["Rohan_99", "AmitKeys", "TestUser"], status: "PENDING_REVIEW" },
        { utr: "987654321098", count: 2, users: ["Sumit_Ludo", "FakeUser"], status: "CONFIRMED_FRAUD" },
    ]);

    return (
        <AdminLayout>
            <div className="space-y-8 max-w-7xl mx-auto">
                <h1 className="text-2xl font-bold text-red-500 flex items-center gap-2">
                    <AlertTriangle /> Fraud & Risk Control
                </h1>

                {/* High Priority Alerts */}
                <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-[#1E1E28] border border-red-500/30 rounded-xl p-6 relative overflow-hidden shadow-lg shadow-red-500/10">
                        <div className="absolute top-0 right-0 p-4 opacity-10">
                            <AlertTriangle size={64} className="text-red-500" />
                        </div>
                        <h2 className="text-lg font-bold text-white mb-4">Duplicate UTR Alerts</h2>
                        <div className="space-y-4">
                            {dupUTRs.map((alert, idx) => (
                                <div key={idx} className="bg-red-500/10 border border-red-500/20 p-4 rounded-lg">
                                    <div className="flex justify-between items-start mb-2">
                                        <span className="text-sm font-mono font-bold text-red-400">UTR: {alert.utr}</span>
                                        <span className="text-[10px] font-bold bg-red-500 text-white px-2 py-0.5 rounded uppercase">
                                            {alert.count} Uses
                                        </span>
                                    </div>
                                    <p className="text-xs text-gray-400 mb-2">Used by: {alert.users.join(", ")}</p>
                                    <div className="flex gap-2">
                                        <button className="text-xs bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded transition-colors">
                                            Block All
                                        </button>
                                        <button className="text-xs bg-white/10 hover:bg-white/20 text-gray-300 px-3 py-1.5 rounded transition-colors">
                                            Investigate
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-[#1E1E28] border border-orange-500/30 rounded-xl p-6 relative overflow-hidden shadow-lg shadow-orange-500/10">
                        <div className="absolute top-0 right-0 p-4 opacity-10">
                            <Users size={64} className="text-orange-500" />
                        </div>
                        <h2 className="text-lg font-bold text-white mb-4">Risky Users Watchlist</h2>
                        <table className="w-full text-left text-sm">
                            <tbody className="divide-y divide-white/5">
                                {flaggedUsers.map(user => (
                                    <tr key={user.id}>
                                        <td className="py-3">
                                            <div className="font-bold text-white">{user.user}</div>
                                            <div className="text-[10px] text-gray-500">{user.id}</div>
                                        </td>
                                        <td className="py-3">
                                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${user.risk === "HIGH" ? "bg-red-500/20 text-red-400" :
                                                    user.risk === "MEDIUM" ? "bg-orange-500/20 text-orange-400" :
                                                        "bg-yellow-500/20 text-yellow-400"
                                                }`}>
                                                {user.risk} Risk
                                            </span>
                                        </td>
                                        <td className="py-3 text-right">
                                            <button className="text-gray-400 hover:text-white p-2">
                                                <Eye size={16} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        <button className="w-full mt-4 py-2 text-xs font-bold text-center text-orange-400 bg-orange-500/10 rounded hover:bg-orange-500/20 transition-colors">
                            View All Flagged Users
                        </button>
                    </div>
                </div>

                {/* Global Risk Settings */}
                <div className="bg-[#1E1E28] rounded-xl border border-white/5 p-6">
                    <h3 className="text-lg font-bold text-white mb-4">Automated Security Rules</h3>
                    <div className="grid md:grid-cols-3 gap-6">
                        <div className="flex items-center justify-between p-4 bg-black/20 rounded-lg border border-white/5">
                            <div>
                                <p className="text-sm font-bold text-gray-300">Block Duplicate UTRs</p>
                                <p className="text-xs text-gray-500">Auto-reject payments reused</p>
                            </div>
                            <div className="w-10 h-5 bg-green-500/20 rounded-full relative cursor-pointer border border-green-500/50">
                                <div className="absolute right-0.5 top-0.5 w-4 h-4 bg-green-500 rounded-full shadow-md"></div>
                            </div>
                        </div>
                        <div className="flex items-center justify-between p-4 bg-black/20 rounded-lg border border-white/5">
                            <div>
                                <p className="text-sm font-bold text-gray-300">Withdrawal Limit</p>
                                <p className="text-xs text-gray-500">Max ₹1000/day per user</p>
                            </div>
                            <div className="w-10 h-5 bg-green-500/20 rounded-full relative cursor-pointer border border-green-500/50">
                                <div className="absolute right-0.5 top-0.5 w-4 h-4 bg-green-500 rounded-full shadow-md"></div>
                            </div>
                        </div>
                        <div className="flex items-center justify-between p-4 bg-black/20 rounded-lg border border-white/5">
                            <div>
                                <p className="text-sm font-bold text-gray-300">Device Fingerprinting</p>
                                <p className="text-xs text-gray-500">Track multiple accounts</p>
                            </div>
                            <div className="w-10 h-5 bg-gray-600/20 rounded-full relative cursor-pointer border border-gray-600/50">
                                <div className="absolute left-0.5 top-0.5 w-4 h-4 bg-gray-500 rounded-full shadow-md"></div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </AdminLayout>
    );
}
