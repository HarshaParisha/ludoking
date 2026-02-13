import { useState } from "react";
import AdminLayout from "../../components/admin/layout/AdminLayout";
import { Search, Filter, Download, ArrowUpRight, ArrowDownLeft, RefreshCw } from "lucide-react";

const MOCK_TRANSACTIONS = [
    { id: "TXN001", user: "Rohan_99", type: "DEPOSIT", amount: 500, status: "SUCCESS", date: "Today, 10:30 AM", source: "UPI / 1234..." },
    { id: "TXN002", user: "AmitKeys", type: "WITHDRAW", amount: 200, status: "PENDING", date: "Today, 11:15 AM", source: "Bank / HDFC..." },
    { id: "TXN003", user: "Sumit_Ludo", type: "GAME_WIN", amount: 90, status: "SUCCESS", date: "Yesterday, 2:00 PM", source: "Match #8821" },
    { id: "TXN004", user: "Rohan_99", type: "GAME_ENTRY", amount: 50, status: "SUCCESS", date: "Yesterday, 1:45 PM", source: "Match #8821" },
    { id: "TXN005", user: "Admin", type: "MANUAL_CREDIT", amount: 10, status: "SUCCESS", date: "Yesterday, 10:00 AM", source: "Bonus Adjustment" },
];

export default function TransactionLogs() {
    const [logs, setLogs] = useState(MOCK_TRANSACTIONS);
    const [filter, setFilter] = useState("ALL");

    const filteredLogs = logs.filter(log => filter === "ALL" || log.type.includes(filter));

    return (
        <AdminLayout>
            <div className="space-y-6 max-w-7xl mx-auto">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <h1 className="text-2xl font-bold text-white">Transaction Logs</h1>
                    <div className="flex gap-2">
                        <button className="px-4 py-2 bg-[#1E1E28] border border-white/10 rounded-xl text-white flex items-center gap-2 hover:bg-white/5 transition-colors">
                            <Download size={16} /> <span className="hidden sm:inline">Export CSV</span>
                        </button>
                    </div>
                </div>

                {/* Filters */}
                <div className="flex flex-col sm:flex-row gap-4">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                        <input
                            type="text"
                            placeholder="Search by Transaction ID or User..."
                            className="w-full pl-10 pr-4 py-2.5 bg-[#1E1E28] border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-blue-500/50"
                        />
                    </div>
                    <div className="flex overflow-x-auto gap-2 pb-2 sm:pb-0 hide-scrollbar">
                        {["ALL", "DEPOSIT", "WITHDRAW", "GAME", "MANUAL"].map(type => (
                            <button
                                key={type}
                                onClick={() => setFilter(type)}
                                className={`px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-colors border ${filter === type
                                        ? "bg-blue-600 border-blue-600 text-white"
                                        : "bg-[#1E1E28] border-white/10 text-gray-400 hover:text-white"
                                    }`}
                            >
                                {type}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Table */}
                <div className="bg-[#1E1E28] rounded-xl border border-white/5 overflow-hidden shadow-2xl">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-black/20 text-xs uppercase font-bold text-gray-400 border-b border-white/5">
                                <tr>
                                    <th className="px-6 py-4">TXN ID</th>
                                    <th className="px-6 py-4">User</th>
                                    <th className="px-6 py-4">Type</th>
                                    <th className="px-6 py-4">Amount</th>
                                    <th className="px-6 py-4">Details</th>
                                    <th className="px-6 py-4">Date</th>
                                    <th className="px-6 py-4 text-right">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {filteredLogs.map((log) => (
                                    <tr key={log.id} className="hover:bg-white/5 transition-colors">
                                        <td className="px-6 py-4 font-mono text-gray-500 text-xs">#{log.id}</td>
                                        <td className="px-6 py-4 font-bold text-white">{log.user}</td>
                                        <td className="px-6 py-4">
                                            <span className={`flex items-center gap-2 text-xs font-bold px-2 py-1 rounded-md w-fit ${log.type === "DEPOSIT" ? "bg-green-500/10 text-green-500" :
                                                    log.type === "WITHDRAW" ? "bg-red-500/10 text-red-500" :
                                                        log.type.includes("GAME") ? "bg-purple-500/10 text-purple-500" :
                                                            "bg-yellow-500/10 text-yellow-500"
                                                }`}>
                                                {log.type === "DEPOSIT" && <ArrowDownLeft size={12} />}
                                                {log.type === "WITHDRAW" && <ArrowUpRight size={12} />}
                                                {log.type}
                                            </span>
                                        </td>
                                        <td className={`px-6 py-4 font-mono font-bold ${["DEPOSIT", "GAME_WIN", "MANUAL_CREDIT"].includes(log.type) ? "text-green-400" : "text-red-400"
                                            }`}>
                                            {["DEPOSIT", "GAME_WIN", "MANUAL_CREDIT"].includes(log.type) ? "+" : "-"}₹{log.amount}
                                        </td>
                                        <td className="px-6 py-4 text-xs text-gray-400">{log.source}</td>
                                        <td className="px-6 py-4 text-xs text-gray-500">{log.date}</td>
                                        <td className="px-6 py-4 text-right">
                                            <span className={`text-[10px] font-bold uppercase tracking-wider ${log.status === "SUCCESS" ? "text-green-500" :
                                                    log.status === "PENDING" ? "text-orange-500" : "text-red-500"
                                                }`}>
                                                {log.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
