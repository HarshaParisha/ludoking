import { useState } from "react";
import LobbyLayout from "../../components/layout/LobbyLayout";
import { User, Shield, AlertCircle, CheckCircle, Upload, X, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function ProfilePage() {
    const navigate = useNavigate();
    const [kycStatus, setKycStatus] = useState(() => {
        return localStorage.getItem("kyc_status_LUDO-8821") || "pending";
    }); // pending, submitted, verified, rejected
    const [showKycModal, setShowKycModal] = useState(false);

    // Form State
    const [formData, setFormData] = useState({
        fullName: "",
        aadhaar: "",
        frontImage: null,
        backImage: null
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleFileChange = (e, field) => {
        const file = e.target.files[0];
        if (file) {
            setFormData(prev => ({ ...prev, [field]: file }));
        }
    };

    const handleSubmitKYC = (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Mock API Call
        setTimeout(() => {
            setIsSubmitting(false);
            const nextStatus = "submitted";
            setKycStatus(nextStatus);
            localStorage.setItem("kyc_status_LUDO-8821", nextStatus);
            setShowKycModal(false);
            // In real app, this data goes to backend
            alert("KYC Submitted for Verification!");
        }, 1500);
    };

    const handleLogout = () => {
        if (window.confirm("Are you sure you want to logout?")) {
            localStorage.removeItem("ludo_user");
            navigate("/");
        }
    };

    return (
        <LobbyLayout>
            <div className="max-w-2xl mx-auto px-4 py-8">

                {/* Header */}
                <h1 className="text-2xl font-bold mb-6 flex items-center gap-2 text-white">
                    <User className="text-blue-500" /> My Profile
                </h1>

                {/* Profile Card */}
                <div className="bg-[#1E1E28] rounded-2xl p-6 border border-white/5 relative overflow-hidden mb-6">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-[50px]" />

                    <div className="flex items-start justify-between relative z-10">
                        <div className="flex items-center gap-4">
                            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center text-2xl font-bold text-black border-2 border-white shadow-lg">
                                P
                            </div>
                            <div>
                                <h2 className="text-xl font-bold text-white">Player One</h2>
                                <p className="text-xs text-gray-400 font-mono tracking-wider">ID: LUDO-8821</p>
                            </div>
                        </div>

                        {/* KYC Status Badge */}
                        <div className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 border ${kycStatus === "verified" ? "bg-green-500/10 text-green-400 border-green-500/20" :
                            kycStatus === "submitted" ? "bg-yellow-500/10 text-yellow-400 border-yellow-500/20" :
                                "bg-red-500/10 text-red-400 border-red-500/20"
                            }`}>
                            {kycStatus === "verified" ? <CheckCircle size={12} /> :
                                kycStatus === "submitted" ? <Loader2 size={12} className="animate-spin" /> :
                                    <AlertCircle size={12} />}
                            {kycStatus === "verified" ? "VERIFIED" :
                                kycStatus === "submitted" ? "IN REVIEW" :
                                    "PENDING"}
                        </div>
                    </div>
                </div>

                {/* Details Grid */}
                <div className="grid sm:grid-cols-2 gap-4 mb-6">
                    <div className="bg-[#1E1E28] p-4 rounded-xl border border-white/5">
                        <label className="text-[10px] text-gray-500 uppercase font-bold tracking-wider mb-1 block">Mobile Number</label>
                        <p className="text-white font-mono text-lg flex items-center gap-2">
                            📱 +91 98******10
                        </p>
                    </div>
                    <div className="bg-[#1E1E28] p-4 rounded-xl border border-white/5">
                        <label className="text-[10px] text-gray-500 uppercase font-bold tracking-wider mb-1 block">Account Status</label>
                        <p className="text-green-400 font-bold flex items-center gap-2">
                            <Shield size={16} /> Active
                        </p>
                    </div>
                </div>

                {/* KYC Section */}
                <div className="bg-gradient-to-br from-indigo-900/30 to-purple-900/30 rounded-2xl p-6 border border-indigo-500/30 mb-8 relative overflow-hidden">
                    <div className="relative z-10">
                        <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-1">
                            <span className="w-1 h-5 bg-indigo-500 rounded-full" />
                            KYC Verification
                        </h3>
                        <p className="text-sm text-gray-400 mb-6">Required for withdrawals. Upload Aadhaar/PAN to verify identity.</p>

                        {kycStatus === "pending" && (
                            <button
                                onClick={() => setShowKycModal(true)}
                                className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl shadow-lg shadow-blue-600/20 flex items-center justify-center gap-2 transition-transform active:scale-95"
                            >
                                Complete KYC Now
                            </button>
                        )}
                        {kycStatus === "submitted" && (
                            <div className="w-full py-3 bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 font-bold rounded-xl flex items-center justify-center gap-2">
                                <Loader2 size={18} className="animate-spin" /> Verification inside progress...
                            </div>
                        )}
                        {kycStatus === "verified" && (
                            <div className="w-full py-3 bg-green-500/10 border border-green-500/20 text-green-400 font-bold rounded-xl flex items-center justify-center gap-2">
                                <CheckCircle size={18} /> KYC Verified Successfully
                            </div>
                        )}
                    </div>
                </div>

                {/* Footer Buttons */}
                <button onClick={handleLogout} className="w-full py-3 border border-red-500/30 text-red-400 hover:bg-red-500/10 font-bold rounded-xl transition-colors">
                    Logout
                </button>

                {/* Responsible Gaming */}
                <p className="text-[10px] text-gray-500 text-center mt-8 max-w-xs mx-auto leading-relaxed">
                    By using this app, you verify that you are 18+ years of age. This game involves financial risk. Play responsibly.
                </p>

            </div>

            {/* KYC MODAL */}
            {showKycModal && (
                <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
                    <div className="w-full max-w-md bg-[#121218] rounded-2xl border border-white/10 shadow-2xl relative flex flex-col max-h-[90vh]">

                        {/* Header */}
                        <div className="p-6 border-b border-white/10 flex items-center justify-between bg-[#1E1E28] rounded-t-2xl">
                            <div>
                                <h2 className="text-xl font-black text-white flex items-center gap-2">
                                    <User className="text-yellow-500" /> COMPLETE KYC
                                </h2>
                                <p className="text-xs text-gray-400 mt-1">Complete your KYC to withdraw money</p>
                                <p className="text-[10px] text-gray-500">पैसे निकालने के लिए KYC पूरा करें</p>
                            </div>
                            <button onClick={() => setShowKycModal(false)} className="p-2 bg-white/5 rounded-full hover:bg-white/10 text-gray-400">
                                <X size={20} />
                            </button>
                        </div>

                        {/* Scrollable Form */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
                            {/* Name Input */}
                            <div>
                                <label className="text-xs font-bold text-gray-400 uppercase mb-2 block">Full Name (As per Aadhaar)</label>
                                <input
                                    type="text"
                                    placeholder="Enter your full name"
                                    className="w-full bg-black/40 border border-yellow-500/50 rounded-xl p-4 text-white placeholder-gray-600 focus:outline-none focus:border-yellow-500 transition-colors"
                                    value={formData.fullName}
                                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                                />
                            </div>

                            {/* Aadhaar Input */}
                            <div>
                                <label className="text-xs font-bold text-gray-400 uppercase mb-2 block">Aadhaar Number *</label>
                                <input
                                    type="number"
                                    placeholder="Enter 12-digit Aadhaar number"
                                    className="w-full bg-black/40 border border-white/10 rounded-xl p-4 text-white placeholder-gray-600 focus:outline-none focus:border-yellow-500 transition-colors font-mono"
                                    value={formData.aadhaar}
                                    onChange={(e) => setFormData({ ...formData, aadhaar: e.target.value })}
                                />
                            </div>

                            {/* Upload Grid */}
                            <div className="grid grid-cols-2 gap-4">
                                {/* Front */}
                                <div>
                                    <label className="text-xs font-bold text-gray-400 uppercase mb-2 block">Front</label>
                                    <label className="h-32 border-2 border-dashed border-white/10 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:border-yellow-500/50 hover:bg-white/5 transition-all text-gray-500 hover:text-white">
                                        <input type="file" className="hidden" onChange={(e) => handleFileChange(e, 'frontImage')} />
                                        {formData.frontImage ? (
                                            <span className="text-xs text-green-400 font-bold">{formData.frontImage.name.substring(0, 15)}...</span>
                                        ) : (
                                            <>
                                                <Upload size={24} className="mb-2" />
                                                <span className="text-xs">Front Side</span>
                                            </>
                                        )}
                                    </label>
                                </div>
                                {/* Back */}
                                <div>
                                    <label className="text-xs font-bold text-gray-400 uppercase mb-2 block">Back</label>
                                    <label className="h-32 border-2 border-dashed border-white/10 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:border-yellow-500/50 hover:bg-white/5 transition-all text-gray-500 hover:text-white">
                                        <input type="file" className="hidden" onChange={(e) => handleFileChange(e, 'backImage')} />
                                        {formData.backImage ? (
                                            <span className="text-xs text-green-400 font-bold">{formData.backImage.name.substring(0, 15)}...</span>
                                        ) : (
                                            <>
                                                <Upload size={24} className="mb-2" />
                                                <span className="text-xs">Back Side</span>
                                            </>
                                        )}
                                    </label>
                                </div>
                            </div>
                        </div>

                        {/* Footer Actions */}
                        <div className="p-6 border-t border-white/10 bg-[#1E1E28] rounded-b-2xl grid grid-cols-2 gap-4">
                            <button
                                onClick={() => setShowKycModal(false)}
                                className="py-4 bg-[#121218] border border-white/10 rounded-xl font-bold text-gray-400 uppercase tracking-wider hover:bg-white/5"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleSubmitKYC}
                                disabled={!formData.fullName || !formData.aadhaar || isSubmitting}
                                className="py-4 bg-yellow-500 hover:bg-yellow-400 rounded-xl font-bold text-black uppercase tracking-wider shadow-lg shadow-yellow-500/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                            >
                                {isSubmitting ? <Loader2 size={18} className="animate-spin" /> : "Submit KYC"}
                            </button>
                        </div>

                    </div>
                </div>
            )}
        </LobbyLayout>
    );
}
