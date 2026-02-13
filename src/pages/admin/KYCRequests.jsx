import { useState } from "react";
import AdminLayout from "../../components/admin/layout/AdminLayout";
import { User, CheckCircle, XCircle, Eye, Search, Filter, Loader2, FileText, Calendar } from "lucide-react";

export default function KYCRequests() {
    const [filter, setFilter] = useState("pending"); // pending, approved, rejected
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedRequest, setSelectedRequest] = useState(null);

    // Mock Data with localStorage sync
    const [requests, setRequests] = useState([
        {
            id: "KYC-1001",
            userId: "LUDO-8821",
            name: "Player One",
            mobile: "+91 98******10",
            aadhaar: "8372 9910 2234",
            status: localStorage.getItem("kyc_status_LUDO-8821") || "pending",
            submittedAt: "2024-02-13 10:30 AM",
            frontImage: "https://via.placeholder.com/400x250?text=Aadhaar+Front",
            backImage: "https://via.placeholder.com/400x250?text=Aadhaar+Back"
        },
        {
            id: "KYC-1002",
            userId: "LUDO-9932",
            name: "Rahul Sharma",
            mobile: "+91 88******22",
            aadhaar: "4455 6677 8899",
            status: "approved",
            submittedAt: "2024-02-12 04:15 PM"
        },
        {
            id: "KYC-1003",
            userId: "LUDO-1122",
            name: "Amit Verma",
            mobile: "+91 77******33",
            aadhaar: "1122 3344 5566",
            status: "rejected",
            submittedAt: "2024-02-11 09:00 AM",
            reason: "Blurry Image"
        }
    ]);

    const handleAction = (id, action) => {
        if (window.confirm(`Are you sure you want to ${action} this KYC?`)) {
            const nextStatus = action === "approve" ? "verified" : "rejected";
            setRequests(prev => prev.map(req => {
                if (req.id === id) {
                    if (req.userId === "LUDO-8821") {
                        localStorage.setItem("kyc_status_LUDO-8821", nextStatus);
                    }
                    return { ...req, status: action === "approve" ? "approved" : "rejected" };
                }
                return req;
            }));
            setSelectedRequest(null);
        }
    };

    const filteredRequests = requests.filter(req =>
        (filter === "all" || req.status === filter) &&
        (req.name.toLowerCase().includes(searchQuery.toLowerCase()) || req.userId.includes(searchQuery))
    );

    return (
        <AdminLayout>
            <div className="space-y-6">

                {/* Header */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
                            <FileText className="text-blue-500" /> KYC Management
                        </h1>
                        <p className="text-gray-400 text-sm">Verify user identity documents</p>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
                            <input
                                type="text"
                                placeholder="Search User/ID..."
                                className="pl-9 pr-4 py-2 bg-[#1E1E28] border border-white/10 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500 w-48 sm:w-64"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                        <div className="bg-[#1E1E28] p-1 rounded-lg border border-white/10 flex">
                            <button
                                onClick={() => setFilter("pending")}
                                className={`px-3 py-1.5 rounded text-xs font-bold transition-colors ${filter === "pending" ? "bg-blue-600 text-white" : "text-gray-400 hover:text-white"}`}
                            >
                                Pending
                            </button>
                            <button
                                onClick={() => setFilter("approved")}
                                className={`px-3 py-1.5 rounded text-xs font-bold transition-colors ${filter === "approved" ? "bg-green-600 text-white" : "text-gray-400 hover:text-white"}`}
                            >
                                Approved
                            </button>
                            <button
                                onClick={() => setFilter("rejected")}
                                className={`px-3 py-1.5 rounded text-xs font-bold transition-colors ${filter === "rejected" ? "bg-red-600 text-white" : "text-gray-400 hover:text-white"}`}
                            >
                                Rejected
                            </button>
                        </div>
                    </div>
                </div>

                {/* Table */}
                <div className="bg-[#1E1E28] rounded-xl border border-white/5 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-black/20 text-gray-400 text-xs uppercase border-b border-white/5">
                                    <th className="p-4 font-bold">User</th>
                                    <th className="p-4 font-bold">KYC ID</th>
                                    <th className="p-4 font-bold">Aadhaar</th>
                                    <th className="p-4 font-bold">Submitted</th>
                                    <th className="p-4 font-bold">Status</th>
                                    <th className="p-4 font-bold text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="text-sm divide-y divide-white/5">
                                {filteredRequests.length > 0 ? (
                                    filteredRequests.map((req) => (
                                        <tr key={req.id} className="hover:bg-white/5 transition-colors group">
                                            <td className="p-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gray-700 to-gray-600 flex items-center justify-center text-xs font-bold text-white">
                                                        {req.name.charAt(0)}
                                                    </div>
                                                    <div>
                                                        <p className="font-bold text-white">{req.name}</p>
                                                        <p className="text-xs text-gray-500">{req.userId}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="p-4 text-gray-300 font-mono">{req.id}</td>
                                            <td className="p-4 text-gray-300 font-mono tracking-wide">
                                                {req.aadhaar || "N/A"}
                                            </td>
                                            <td className="p-4 text-gray-400 text-xs">
                                                <div className="flex items-center gap-1">
                                                    <Calendar size={12} /> {req.submittedAt}
                                                </div>
                                            </td>
                                            <td className="p-4">
                                                <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase border ${req.status === "approved" ? "bg-green-500/10 text-green-400 border-green-500/20" :
                                                    req.status === "rejected" ? "bg-red-500/10 text-red-400 border-red-500/20" :
                                                        "bg-yellow-500/10 text-yellow-400 border-yellow-500/20"
                                                    }`}>
                                                    {req.status}
                                                </span>
                                            </td>
                                            <td className="p-4 text-right">
                                                <button
                                                    onClick={() => setSelectedRequest(req)}
                                                    className="px-3 py-1.5 bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 rounded-lg text-xs font-bold border border-blue-500/20 transition-colors flex items-center gap-1 ml-auto"
                                                >
                                                    <Eye size={14} /> Review
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="6" className="p-8 text-center text-gray-500">
                                            No requests found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

            </div>

            {/* REVIEW MODAL */}
            {selectedRequest && (
                <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
                    <div className="w-full max-w-2xl bg-[#1E1E28] rounded-2xl border border-white/10 shadow-2xl flex flex-col max-h-[90vh]">

                        <div className="p-6 border-b border-white/10 flex justify-between items-center bg-[#121218] rounded-t-2xl">
                            <div>
                                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                                    <User className="text-yellow-500" /> Review KYC
                                </h2>
                                <p className="text-xs text-gray-400 mt-1">ID: {selectedRequest.id}</p>
                            </div>
                            <button onClick={() => setSelectedRequest(null)} className="p-2 hover:bg-white/10 rounded-full text-gray-400">
                                <XCircle size={24} />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
                            {/* User Details */}
                            <div className="grid grid-cols-2 gap-4">
                                <div className="bg-black/20 p-4 rounded-xl border border-white/5">
                                    <label className="text-xs text-gray-500 uppercase font-bold block mb-1">Full Name</label>
                                    <p className="text-white font-bold text-lg">{selectedRequest.name}</p>
                                </div>
                                <div className="bg-black/20 p-4 rounded-xl border border-white/5">
                                    <label className="text-xs text-gray-500 uppercase font-bold block mb-1">Aadhaar Number</label>
                                    <p className="text-yellow-400 font-mono text-lg tracking-wider">{selectedRequest.aadhaar}</p>
                                </div>
                            </div>

                            {/* Documents */}
                            <div className="grid sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="text-xs text-gray-500 uppercase font-bold block mb-2">Front Side</label>
                                    <div className="aspect-video bg-black rounded-xl border border-white/10 overflow-hidden relative group">
                                        <img src={selectedRequest.frontImage || "https://placehold.co/400x250"} alt="Front" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                            <span className="text-xs font-bold text-white bg-black/50 px-2 py-1 rounded">View Full</span>
                                        </div>
                                    </div>
                                </div>
                                <div>
                                    <label className="text-xs text-gray-500 uppercase font-bold block mb-2">Back Side</label>
                                    <div className="aspect-video bg-black rounded-xl border border-white/10 overflow-hidden relative group">
                                        <img src={selectedRequest.backImage || "https://placehold.co/400x250"} alt="Back" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                                    </div>
                                </div>
                            </div>

                            {/* Status Info */}
                            {selectedRequest.status === "rejected" && (
                                <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl">
                                    <p className="text-red-400 text-sm">Reason for Rejection: {selectedRequest.reason || "Documents unclear"}</p>
                                </div>
                            )}
                        </div>

                        {/* Actions */}
                        {selectedRequest.status === "pending" && (
                            <div className="p-6 border-t border-white/10 bg-[#121218] rounded-b-2xl grid grid-cols-2 gap-4">
                                <button
                                    onClick={() => handleAction(selectedRequest.id, "reject")}
                                    className="py-3 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-500 font-bold rounded-xl flex items-center justify-center gap-2 transition-colors uppercase tracking-wider"
                                >
                                    <XCircle size={18} /> Reject
                                </button>
                                <button
                                    onClick={() => handleAction(selectedRequest.id, "approve")}
                                    className="py-3 bg-green-600 hover:bg-green-500 text-white font-bold rounded-xl shadow-lg shadow-green-600/20 flex items-center justify-center gap-2 transition-colors uppercase tracking-wider"
                                >
                                    <CheckCircle size={18} /> Approve KYC
                                </button>
                            </div>
                        )}
                        {selectedRequest.status !== "pending" && (
                            <div className="p-6 border-t border-white/10 bg-[#121218] rounded-b-2xl flex justify-end">
                                <button onClick={() => setSelectedRequest(null)} className="px-6 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-white font-bold">Close</button>
                            </div>
                        )}
                    </div>
                </div>
            )}

        </AdminLayout>
    );
}
