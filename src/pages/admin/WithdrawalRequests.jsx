import { useState } from "react";
import AdminLayout from "../../components/admin/layout/AdminLayout";
import { Check, X, Search, AlertTriangle, ExternalLink, RefreshCw, Send } from "lucide-react";

const MOCK_WITHDRAWALS = [
    { id: "WTH001", user: "Rohan_99", amount: 250, method: "UPI", upi: "rohan@upi", wallet_bal: 400, date: "Today, 11:30 AM", status: "PENDING" },
    { id: "WTH002", user: "AmitKeys", amount: 1500, method: "Bank", bank: "HDFC000123 / 50100...", wallet_bal: 1600, date: "Today, 12:15 PM", status: "PENDING" },
    { id: "WTH003", user: "Sumit_Ludo", amount: 50, method: "UPI", upi: "sumit@upi", wallet_bal: 55, date: "Yesterday, 3:00 PM", status: "APPROVED" },
];

export default function WithdrawalRequests() {
    const [requests, setRequests] = useState(MOCK_WITHDRAWALS);
    const [filter, setFilter] = useState("PENDING");

    const handleAction = (id, action) => {
        // In real app, call API
        setRequests(prev => prev.map(req =>
            req.id === id ? { ...req, status: action === "approve" ? "APPROVED" : "REJECTED" } : req
        ));
    };

    const filteredRequests = requests.filter(req => filter === "ALL" || req.status === filter);

    return (
        <AdminLayout>
            <div className="space-y-6 max-w-7xl mx-auto">

                {/* Header */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <h1 className="text-2xl font-bold text-white flex items-center gap-2">
                        Withdrawal Requests
                        <span className="text-xs font-mono bg-white/10 px-2 py-1 rounded text-red-300">{filteredRequests.length}</span>
                    </h1>

                    <div className="flex bg-[#1E1E28] p-1 rounded-lg border border-white/10">
                        <button
                            onClick={() => setFilter("PENDING")}
                            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${filter === "PENDING" ? "bg-red-500 text-white shadow" : "text-gray-400 hover:text-white"}`}
                        >
                            Pending
                        </button>
                        <button
                            onClick={() => setFilter("ALL")}
                            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${filter === "ALL" ? "bg-white/10 text-white shadow" : "text-gray-400 hover:text-white"}`}
                        >
                            All History
                        </button>
                    </div>
                </div>

                {/* Requests Table */}
                <div className="bg-[#1E1E28] rounded-xl border border-white/5 overflow-hidden shadow-2xl">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-black/20 text-xs uppercase font-bold text-gray-400 border-b border-white/5">
                                <tr>
                                    <th className="px-6 py-4">Request ID</th>
                                    <th className="px-6 py-4">User</th>
                                    <th className="px-6 py-4">Amount</th>
                                    <th className="px-6 py-4">Payment Details</th>
                                    <th className="px-6 py-4">Wallet Bal</th>
                                    <th className="px-6 py-4">Status</th>
                                    <th className="px-6 py-4 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {filteredRequests.map((req) => (
                                    <tr key={req.id} className="hover:bg-white/5 transition-colors group">
                                        <td className="px-6 py-4 font-mono text-gray-500 text-xs">#{req.id}</td>
                                        <td className="px-6 py-4">
                                            <div className="font-bold text-white">{req.user}</div>
                                            <div className="text-[10px] text-gray-500">{req.date}</div>
                                        </td>
                                        <td className="px-6 py-4 font-bold text-red-400">-₹{req.amount}</td>
                                        <td className="px-6 py-4">
                                            <div className="flex flex-col">
                                                <span className="text-xs font-bold text-gray-300 uppercase">{req.method}</span>
                                                <span className="font-mono text-xs text-gray-400 tracking-wider copy-select">{req.upi || req.bank}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 font-mono font-medium text-yellow-500">
                                            ₹{req.wallet_bal}
                                            {req.wallet_bal < req.amount && (
                                                <span className="ml-2 text-red-500" title="Insufficient Balance">
                                                    <AlertTriangle size={14} />
                                                </span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${req.status === "PENDING" ? "bg-red-500/10 text-red-500 border-red-500/20" :
                                                    req.status === "APPROVED" ? "bg-green-500/10 text-green-500 border-green-500/20" :
                                                        "bg-gray-500/10 text-gray-500 border-gray-500/20"
                                                }`}>
                                                {req.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            {req.status === "PENDING" && (
                                                <div className="flex items-center justify-end gap-2">
                                                    <button
                                                        onClick={() => handleAction(req.id, "approve")}
                                                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-green-500/10 text-green-500 hover:bg-green-500 hover:text-white border border-green-500/20 transition-all font-medium text-xs"
                                                        title="Process & Approve"
                                                    >
                                                        <Send size={14} /> Pay
                                                    </button>
                                                    <button
                                                        onClick={() => handleAction(req.id, "reject")}
                                                        className="p-1.5 rounded-lg bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white border border-red-500/20 transition-all"
                                                        title="Reject"
                                                    >
                                                        <X size={16} />
                                                    </button>
                                                </div>
                                            )}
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
