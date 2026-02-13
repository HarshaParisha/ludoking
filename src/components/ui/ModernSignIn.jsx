import { useState, useEffect } from "react";
import { Mail, Phone, Eye, EyeOff, ArrowRight, Lock, Check, X } from "lucide-react";
import logo from "../../assets/images/logo.png";
import { useNavigate } from "react-router-dom";

const ModernSignIn = () => {
    const navigate = useNavigate();
    const [authMethod, setAuthMethod] = useState("phone"); // 'phone' | 'email'
    const [isSignup, setIsSignup] = useState(false);
    const [step, setStep] = useState(1); // 1: Input, 2: OTP (for phone)

    // Form States
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [phone, setPhone] = useState("");
    const [otp, setOtp] = useState("");

    // UI States
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    // Password Strength
    const [passwordStrength, setPasswordStrength] = useState({ score: 0, label: "" });

    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        if (params.get("mode") === "signup") {
            setIsSignup(true);
        }
    }, []);

    const validateEmail = (email) => {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    };

    const checkPasswordStrength = (pass) => {
        let score = 0;
        if (pass.length >= 8) score++;
        if (/[A-Z]/.test(pass)) score++;
        if (/[0-9]/.test(pass)) score++;
        if (/[^A-Za-z0-9]/.test(pass)) score++;

        let label = "";
        if (score <= 1) label = "Weak";
        else if (score === 2) label = "Fair";
        else if (score === 3) label = "Good";
        else label = "Strong";

        setPasswordStrength({ score, label });
    };

    const handlePasswordChange = (e) => {
        const val = e.target.value;
        setPassword(val);
        checkPasswordStrength(val);
    };

    const handleSendOTP = () => {
        if (!phone || phone.length < 10) {
            setError("Please enter a valid 10-digit phone number.");
            return;
        }
        setError("");
        setIsLoading(true);

        // Simulate API call
        setTimeout(() => {
            setIsLoading(false);
            setStep(2); // Move to OTP input
            alert(`OTP sent to ${phone}: 1234 (Demo)`);
        }, 1500);
    };

    const handleVerifyOTP = () => {
        if (otp !== "1234") {
            setError("Invalid OTP. Try 1234.");
            return;
        }
        loginSuccess({ phone });
    };

    const handleEmailSignIn = () => {
        if (!email || !password) {
            setError("Please enter both email and password.");
            return;
        }
        if (!validateEmail(email)) {
            setError("Please enter a valid email address.");
            return;
        }
        // Demo password check - in real app, call API
        loginSuccess({ email });
    };

    const loginSuccess = (userData) => {
        setIsLoading(true);
        setTimeout(() => {
            // Store user in local storage
            localStorage.setItem("ludo_user", JSON.stringify({ ...userData, isLoggedIn: true, token: "demo-token-123" }));
            setIsLoading(false);
            navigate("/lobby");
        }, 1000);
    };

    return (
        <div className="w-full max-w-md relative z-10 p-1 font-inter">
            {/* Centered glass card */}
            <div className="relative w-full rounded-3xl bg-[#0F0F16]/90 border border-white/10 backdrop-blur-xl shadow-2xl p-6 sm:p-8 flex flex-col items-center overflow-hidden">

                {/* Glow Effects */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-32 bg-purple-500/20 rounded-full blur-[60px]" />

                {/* Logo */}
                <div className="relative mb-6">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-white/10 flex items-center justify-center shadow-lg shadow-purple-500/10 backdrop-blur-md">
                        <img src={logo} alt="LudoKing" className="w-10 h-10 object-contain drop-shadow-md" />
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-4 border-[#0F0F16]" />
                </div>

                {/* Title */}
                <div className="text-center mb-8">
                    <h2 className="text-2xl font-black text-white mb-1 tracking-tight italic uppercase font-[family-name:var(--font-heading)]">
                        {isSignup ? "Create Account" : "Welcome Back"}
                    </h2>
                    <p className="text-sm text-gray-400">
                        {isSignup ? "Join India's Most Trusted Ludo Platform" : "Enter your details to start playing"}
                    </p>
                </div>

                {/* Tabs */}
                <div className="w-full grid grid-cols-2 gap-2 p-1 bg-white/5 rounded-xl mb-6">
                    <button
                        onClick={() => { setAuthMethod("phone"); setStep(1); setError(""); }}
                        className={`flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all duration-300 ${authMethod === "phone"
                            ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg"
                            : "text-gray-400 hover:text-white hover:bg-white/5"
                            }`}
                    >
                        <Phone size={16} />
                        Phone
                    </button>
                    <button
                        onClick={() => { setAuthMethod("email"); setError(""); }}
                        className={`flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all duration-300 ${authMethod === "email"
                            ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg"
                            : "text-gray-400 hover:text-white hover:bg-white/5"
                            }`}
                    >
                        <Mail size={16} />
                        Email
                    </button>
                </div>

                {/* Auth Forms */}
                <div className="w-full space-y-4">

                    {/* PHONE AUTH FLOW */}
                    {authMethod === "phone" && (
                        <div className="space-y-4 animate-fade-in-up">
                            {step === 1 ? (
                                <div className="space-y-2">
                                    <label className="text-xs text-gray-400 font-medium ml-1">Phone Number</label>
                                    <div className="relative">
                                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm font-medium">+91</span>
                                        <input
                                            placeholder="Enter 10-digit number"
                                            type="tel"
                                            value={phone}
                                            onChange={(e) => {
                                                const re = /^[0-9\b]+$/;
                                                if (e.target.value === '' || re.test(e.target.value)) {
                                                    setPhone(e.target.value.slice(0, 10));
                                                }
                                            }}
                                            className="w-full pl-12 pr-5 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/50 transition-all font-medium tracking-wide"
                                        />
                                    </div>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    <div className="flex justify-between items-center px-1">
                                        <label className="text-xs text-gray-400 font-medium">Enter OTP</label>
                                        <button
                                            onClick={() => setStep(1)}
                                            className="text-xs text-purple-400 hover:text-purple-300 transition-colors"
                                        >
                                            Change Number?
                                        </button>
                                    </div>
                                    <input
                                        placeholder="• • • •"
                                        type="text"
                                        maxLength={4}
                                        value={otp}
                                        onChange={(e) => setOtp(e.target.value)}
                                        className="w-full text-center py-3.5 rounded-xl bg-white/5 border border-white/10 text-white text-2xl tracking-[1em] font-bold focus:outline-none focus:border-purple-500/50 transition-all"
                                    />
                                </div>
                            )}
                        </div>
                    )}

                    {/* EMAIL AUTH FLOW */}
                    {authMethod === "email" && (
                        <div className="space-y-4 animate-fade-in-up">
                            <div className="space-y-2">
                                <label className="text-xs text-gray-400 font-medium ml-1">Email Address</label>
                                <div className="relative">
                                    <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                                    <input
                                        placeholder="john@example.com"
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="w-full pl-10 pr-5 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/50 transition-all"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs text-gray-400 font-medium ml-1">Password</label>
                                <div className="relative">
                                    <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                                    <input
                                        placeholder="Enter password"
                                        type={showPassword ? "text" : "password"}
                                        value={password}
                                        onChange={handlePasswordChange}
                                        className="w-full pl-10 pr-12 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/50 transition-all"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                                    >
                                        {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* ERROR MESSAGE */}
                    {error && (
                        <div className="flex items-center gap-2 text-xs text-red-400 bg-red-500/10 p-3 rounded-lg border border-red-500/20 animate-slide-in-left">
                            <X size={14} /> {error}
                        </div>
                    )}

                    {/* ACTION BUTTON */}
                    <button
                        onClick={() => {
                            if (authMethod === "email") handleEmailSignIn();
                            else if (step === 1) handleSendOTP();
                            else handleVerifyOTP();
                        }}
                        disabled={isLoading}
                        className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-black py-4 rounded-xl shadow-lg shadow-purple-900/20 flex items-center justify-center gap-2 transition-all transform active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed group mt-2 uppercase tracking-wider"
                    >
                        {isLoading ? (
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                            <>
                                {isSignup ? (authMethod === "email" ? "Create Account" : (step === 1 ? "Send OTP" : "Verify & Sign Up")) : (authMethod === "email" ? "Login Now" : (step === 1 ? "Get OTP" : "Verify & Login"))}
                                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                            </>
                        )}
                    </button>

                    <div className="w-full text-center mt-6 space-y-4">
                        <p className="text-sm text-gray-400">
                            {isSignup ? "Already have an account?" : "Don't have an account?"}{" "}
                            <button
                                onClick={() => setIsSignup(!isSignup)}
                                className="text-indigo-400 font-bold hover:text-indigo-300 transition-colors underline"
                            >
                                {isSignup ? "Login Here" : "Create Account"}
                            </button>
                        </p>

                        <span className="text-[10px] text-gray-500 block leading-tight">
                            By continuing, you agree to our{" "}
                            <a href="/terms" className="text-gray-400 hover:text-white underline transition-colors">
                                Terms
                            </a>{" "}
                            and{" "}
                            <a href="/legal" className="text-gray-400 hover:text-white underline transition-colors">
                                Privacy Policy
                            </a>
                        </span>
                    </div>
                </div>
            </div>

            {/* Social Proof (Bottom) */}
            <div className="mt-8 text-center animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
                <p className="text-xs text-gray-500 mb-3">Join <span className="text-white font-semibold">10 Lakh+</span> players winning daily</p>
                <div className="flex justify-center -space-x-2">
                    {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="w-8 h-8 rounded-full border-2 border-[#0F0F16] bg-gray-800 overflow-hidden">
                            <img src={`https://randomuser.me/api/portraits/${i % 2 === 0 ? 'women' : 'men'}/${i * 10}.jpg`} alt="User" />
                        </div>
                    ))}
                    <div className="w-8 h-8 rounded-full border-2 border-[#0F0F16] bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-[10px] text-white font-bold">
                        +1M
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ModernSignIn;
