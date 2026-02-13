import { useState } from "react";
import AdminLayout from "../../components/admin/layout/AdminLayout";
import { Check, X, Search, Image, ExternalLink, RefreshCw } from "lucide-react";

const MOCK_DEPOSITS = [
    { id: "DEP001", user: "Rohan_99", amount: 500, utr: "123456789012", screenshot: "https://via.placeholder.com/150", date: "Today, 10:30 AM", status: "PENDING" },
    { id: "DEP002", user: "AmitKeys", amount: 2000, utr: "987654321098", screenshot: "https://via.placeholder.com/150", date: "Today, 11:15 AM", status: "PENDING" },
    { id: "DEP003", user: "Sumit_Ludo", amount: 100, utr: "456789123456", screenshot: "https://via.placeholder.com/150", date: "Yesterday, 2:00 PM", status: "APPROVED" },
    { id: "DEP004", user: "FakeUser", amount: 5000, utr: "111111111111", screenshot: null, date: "Yesterday, 4:00 PM", status: "REJECTED" },
];

export default function DepositRequests() {
    const [requests, setRequests] = useState(MOCK_DEPOSITS);
    const [filter, setFilter] = useState("PENDING");
    const [selectedImage, setSelectedImage] = useState(null);

    const handleAction = (id, action) => {
        // In real app, call API
        setRequests(prev => prev.map(req =>
            req.id === id ? { ...req, status: action === "approve" ? "APPROVED" : "REJECTED" } : req
        ));
        // Provide feedback
    };

    const filteredRequests = requests.filter(req => filter === "ALL" || req.status === filter);

    return (
        <AdminLayout>
            <div className="space-y-6 max-w-7xl mx-auto">

                {/* Header */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <h1 className="text-2xl font-bold text-white flex items-center gap-2">
                        Deposit Requests
                        <span className="text-xs font-mono bg-white/10 px-2 py-1 rounded text-gray-400">{filteredRequests.length}</span>
                    </h1>

                    <div className="flex bg-[#1E1E28] p-1 rounded-lg border border-white/10">
                        <button
                            onClick={() => setFilter("PENDING")}
                            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${filter === "PENDING" ? "bg-orange-500 text-white shadow" : "text-gray-400 hover:text-white"}`}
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

                {/* Search & Actions Bar (Placeholder) */}
                <div className="flex gap-4">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                        <input
                            type="text"
                            placeholder="Search by UTR, User ID or Phone..."
                            className="w-full pl-10 pr-4 py-2.5 bg-[#1E1E28] border border-white/10 rounded-xl text-sm text-white placeholder-gray-500 focus:border-red-500/50 focus:outline-none transition-colors"
                        />
                    </div>
                    <button className="px-4 py-2 bg-[#1E1E28] border border-white/10 rounded-xl text-gray-400 hover:text-white transition-colors">
                        <RefreshCw size={18} />
                    </button>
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
                                    <th className="px-6 py-4">UTR Number</th>
                                    <th className="px-6 py-4">Proof</th>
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
                                        <td className="px-6 py-4 font-bold text-green-400">₹{req.amount}</td>
                                        <td className="px-6 py-4 font-mono text-xs tracking-wider bg-black/20 px-2 py-1 rounded inline-block border border-white/5 text-gray-300">
                                            {req.utr}
                                        </td>
                                        <td className="px-6 py-4">
                                            {req.screenshot ? (
                                                <button
                                                    onClick={() => setSelectedImage(req.screenshot)}
                                                    className="flex items-center gap-1 text-xs text-blue-400 hover:underline"
                                                >
                                                    <Image size={14} /> View
                                                </button>
                                            ) : (
                                                <span className="text-xs text-red-500 italic">No Image</span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${req.status === "PENDING" ? "bg-orange-500/10 text-orange-500 border-orange-500/20" :
                                                    req.status === "APPROVED" ? "bg-green-500/10 text-green-500 border-green-500/20" :
                                                        "bg-red-500/10 text-red-500 border-red-500/20"
                                                }`}>
                                                {req.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            {req.status === "PENDING" && (
                                                <div className="flex items-center justify-end gap-2">
                                                    <button
                                                        onClick={() => handleAction(req.id, "approve")}
                                                        className="p-2 rounded-lg bg-green-500/10 text-green-500 hover:bg-green-500 hover:text-white border border-green-500/20 transition-all"
                                                        title="Approve"
                                                    >
                                                        <Check size={18} />
                                                    </button>
                                                    <button
                                                        onClick={() => handleAction(req.id, "reject")}
                                                        className="p-2 rounded-lg bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white border border-red-500/20 transition-all"
                                                        title="Reject"
                                                    >
                                                        <X size={18} />
                                                    </button>
                                                </div>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                                {filteredRequests.length === 0 && (
                                    <tr>
                                        <td colSpan={7} className="px-6 py-12 text-center text-gray-500">
                                            No requests found matching filters.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Image Modal */}
                {selectedImage && (
                    <div className="fixed inset-0 z-[60] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setSelectedImage(null)}>
                        <div className="relative max-w-2xl w-full bg-[#1E1E28] rounded-2xl overflow-hidden border border-white/10" onClick={e => e.stopPropagation()}>
                            <button
                                onClick={() => setSelectedImage(null)}
                                className="absolute top-4 right-4 p-2 bg-black/50 text-white rounded-full hover:bg-red-500 transition-colors"
                            >
                                <X size={20} />
                            </button>
                            <img src={selectedImage} alt="Proof" className="w-full h-auto max-h-[80vh] object-contain" />
                            <div className="p-4 bg-black/20 flex justify-between items-center">
                                <span className="text-sm text-gray-400">Payment Screenshot Proof</span>
                                <a href={selectedImage} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-blue-400 hover:text-blue-300 text-sm">
                                    Open Original <ExternalLink size={14} />
                                </a>
                            </div>
                        </div>
                    </div>
                )}

            </div>
        </AdminLayout>
    );
}
