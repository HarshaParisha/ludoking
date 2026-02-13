import { useState } from "react";
import AdminLayout from "../../components/admin/layout/AdminLayout";
import { Search, Edit2, Ban, Shield, Save, X } from "lucide-react";

const MOCK_USERS = [
    { id: "USR001", username: "Rohan_99", phone: "9876543210", balance: 450, status: "ACTIVE", joined: "Jan 12, 2026" },
    { id: "USR002", username: "AmitKeys", phone: "9123456789", balance: 1600, status: "ACTIVE", joined: "Jan 15, 2026" },
    { id: "USR003", username: "Cheater_01", phone: "8888888888", balance: 0, status: "BANNED", joined: "Feb 10, 2026" },
];

export default function UserManagement() {
    const [users, setUsers] = useState(MOCK_USERS);
    const [editingUser, setEditingUser] = useState(null);
    const [editBalance, setEditBalance] = useState("");

    const handleEdit = (user) => {
        setEditingUser(user);
        setEditBalance(user.balance);
    };

    const handleSave = () => {
        setUsers(users.map(u => u.id === editingUser.id ? { ...u, balance: Number(editBalance) } : u));
        setEditingUser(null);
        // In real app, API call to update balance + Log Admin Action
    };

    const toggleBan = (id) => {
        setUsers(users.map(u => u.id === id ? { ...u, status: u.status === "ACTIVE" ? "BANNED" : "ACTIVE" } : u));
    };

    return (
        <AdminLayout>
            <div className="space-y-6 max-w-7xl mx-auto">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <h1 className="text-2xl font-bold text-white">User Management</h1>
                    <div className="relative w-full sm:w-auto">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                        <input
                            type="text"
                            placeholder="Search users..."
                            className="w-full sm:w-64 pl-10 pr-4 py-2 bg-[#1E1E28] border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-blue-500/50"
                        />
                    </div>
                </div>

                <div className="bg-[#1E1E28] rounded-xl border border-white/5 overflow-hidden shadow-2xl">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-black/20 text-xs uppercase font-bold text-gray-400 border-b border-white/5">
                                <tr>
                                    <th className="px-6 py-4">User ID</th>
                                    <th className="px-6 py-4">Username / Phone</th>
                                    <th className="px-6 py-4">Wallet Balance</th>
                                    <th className="px-6 py-4">Status</th>
                                    <th className="px-6 py-4 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {users.map((user) => (
                                    <tr key={user.id} className="hover:bg-white/5 transition-colors">
                                        <td className="px-6 py-4 font-mono text-gray-500 text-xs">#{user.id}</td>
                                        <td className="px-6 py-4">
                                            <div className="font-bold text-white">{user.username}</div>
                                            <div className="text-xs text-gray-500">+91 {user.phone}</div>
                                        </td>
                                        <td className="px-6 py-4 font-mono font-bold text-yellow-500">
                                            ₹{user.balance}
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${user.status === "ACTIVE" ? "bg-green-500/10 text-green-500 border-green-500/20" : "bg-red-500/10 text-red-500 border-red-500/20"
                                                }`}>
                                                {user.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <button
                                                    onClick={() => handleEdit(user)}
                                                    className="p-2 rounded-lg bg-blue-500/10 text-blue-500 hover:bg-blue-500 hover:text-white border border-blue-500/20 transition-all"
                                                    title="Edit Balance"
                                                >
                                                    <Edit2 size={16} />
                                                </button>
                                                <button
                                                    onClick={() => toggleBan(user.id)}
                                                    className={`p-2 rounded-lg border transition-all ${user.status === "ACTIVE"
                                                            ? "bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white border-red-500/20"
                                                            : "bg-green-500/10 text-green-500 hover:bg-green-500 hover:text-white border-green-500/20"
                                                        }`}
                                                    title={user.status === "ACTIVE" ? "Ban User" : "Unban User"}
                                                >
                                                    {user.status === "ACTIVE" ? <Ban size={16} /> : <Shield size={16} />}
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Edit Modal */}
                {editingUser && (
                    <div className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
                        <div className="bg-[#1E1E28] rounded-2xl w-full max-w-sm p-6 border border-white/10 shadow-2xl">
                            <h3 className="text-xl font-bold text-white mb-4">Edit Balance</h3>
                            <div className="mb-4">
                                <label className="text-xs text-gray-400 uppercase font-bold">User</label>
                                <p className="text-white font-medium">{editingUser.username}</p>
                            </div>
                            <div className="mb-6">
                                <label className="text-xs text-gray-400 uppercase font-bold block mb-2">Wallet Balance (₹)</label>
                                <input
                                    type="number"
                                    value={editBalance}
                                    onChange={(e) => setEditBalance(e.target.value)}
                                    className="w-full bg-black/30 border border-white/10 rounded-lg px-4 py-3 text-white text-lg font-mono focus:border-blue-500/50 focus:outline-none"
                                />
                                <p className="text-[10px] text-gray-500 mt-2">
                                    * This action will be logged in audit trails.
                                </p>
                            </div>
                            <div className="flex gap-3">
                                <button
                                    onClick={() => setEditingUser(null)}
                                    className="flex-1 py-3 rounded-xl bg-white/5 text-gray-400 hover:bg-white/10 font-bold text-sm transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleSave}
                                    className="flex-1 py-3 rounded-xl bg-blue-600 text-white hover:bg-blue-500 font-bold text-sm shadow-lg shadow-blue-600/20 transition-colors flex items-center justify-center gap-2"
                                >
                                    <Save size={16} /> Save
                                </button>
                            </div>
                        </div>
                    </div>
                )}

            </div>
        </AdminLayout>
    );
}
