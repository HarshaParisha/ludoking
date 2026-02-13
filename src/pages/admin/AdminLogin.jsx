import { useState } from "react";
import { Lock, Shield, ArrowRight, Eye, EyeOff } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function AdminLogin() {
    const navigate = useNavigate();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");

    const handleLogin = (e) => {
        e.preventDefault();
        if (username.trim() === "admin" && password.trim() === "admin123") {
            // Set admin session
            localStorage.setItem("ludo_admin", JSON.stringify({ role: "super_admin", token: "admin-secret-token" }));
            navigate("/admin/dashboard");
        } else {
            setError("Invalid credentials. Access denied.");
        }
    };

    return (
        <div className="min-h-screen bg-[#0F0F16] flex items-center justify-center p-4">
            <div className="w-full max-w-md bg-[#1E1E28] border border-red-500/20 rounded-2xl p-8 shadow-2xl relative overflow-hidden">
                {/* Warning Stripe */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-red-600 animate-pulse" />

                <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-red-500/20">
                        <Shield size={32} className="text-red-500" />
                    </div>
                    <h1 className="text-2xl font-black text-white uppercase tracking-wider">Admin Portal</h1>
                    <p className="text-xs text-red-400 mt-2 font-mono">AUTHORIZED PERSONNEL ONLY</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-6">
                    <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Admin ID</label>
                        <input
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className="w-full bg-black/30 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-red-500/50 focus:outline-none transition-colors font-mono"
                            placeholder="Enter Admin ID"
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Password</label>
                        <div className="relative">
                            <input
                                type={showPassword ? "text" : "password"}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-black/30 border border-white/10 rounded-lg pl-4 pr-12 py-3 text-white focus:border-red-500/50 focus:outline-none transition-colors font-mono"
                                placeholder="••••••••"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors"
                            >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>
                    </div>

                    {error && (
                        <div className="text-xs text-red-500 bg-red-500/10 p-3 rounded border border-red-500/20 flex items-center gap-2">
                            <Lock size={12} /> {error}
                        </div>
                    )}

                    <button
                        type="submit"
                        className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-lg shadow-lg shadow-red-600/20 transition-all flex items-center justify-center gap-2"
                    >
                        Authenticate <ArrowRight size={16} />
                    </button>
                </form>

                <div className="mt-8 pt-6 border-t border-white/5 text-center">
                    <p className="text-[10px] text-gray-600 font-mono mb-2">
                        System IP Detected: 192.168.X.X <br />
                        Attempt logged for security audit.
                    </p>

                    {/* Dummy Credentials Display */}
                    <div className="mt-4 p-3 bg-red-500/5 rounded border border-red-500/10 inline-block text-left">
                        <p className="text-[10px] text-red-400 font-bold uppercase mb-1">Demo Credentials:</p>
                        <p className="text-xs text-gray-400 font-mono">ID: <span className="text-white select-all">admin</span></p>
                        <p className="text-xs text-gray-400 font-mono">Pass: <span className="text-white select-all">admin123</span></p>
                    </div>
                </div>
            </div>
        </div>
    );
}
