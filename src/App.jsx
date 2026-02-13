import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import { useEffect } from "react";

// Public Pages
import LandingPage from "./pages/LandingPage";
import TermsPage from "./pages/TermsPage";
import LegalSupport from "./pages/LegalSupport";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";

// Lobby Pages
import LobbyPage from "./pages/LobbyPage";
import ProfilePage from "./pages/lobby/ProfilePage";
import WalletPage from "./pages/lobby/WalletPage";
import ReferEarnPage from "./pages/lobby/ReferPage";
import GameHistoryPage from "./pages/lobby/GameHistoryPage";
import TransactionHistoryPage from "./pages/lobby/TransactionHistoryPage";
import ReferHistoryPage from "./pages/lobby/ReferHistoryPage";
import NotificationsPage from "./pages/lobby/NotificationsPage";
import SupportPage from "./pages/lobby/SupportPage";
import AppDownloadPage from "./pages/lobby/AppDownloadPage";
import LobbyPolicyPage from "./pages/lobby/LobbyPolicyPage";

// Admin Pages
import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import DepositRequests from "./pages/admin/DepositRequests";
import WithdrawalRequests from "./pages/admin/WithdrawalRequests";
import GamePage from "./pages/game/GamePage";
import UserManagement from "./pages/admin/UserManagement"; // Also used for Wallet Control
import KYCRequests from "./pages/admin/KYCRequests"; // Admin - KYC
import TransactionLogs from "./pages/admin/TransactionLogs";
import FraudRisk from "./pages/admin/FraudRisk";
import AdminSettings from "./pages/admin/AdminSettings";



// Auth Guard Wrapper (User)
const AuthGuard = ({ children }) => {
  const navigate = useNavigate();
  useEffect(() => {
    const user = localStorage.getItem("ludo_user");
    if (!user) {
      navigate("/login");
    }
  }, [navigate]);
  return children;
};

// Admin Guard Wrapper
const AdminGuard = ({ children }) => {
  const navigate = useNavigate();
  useEffect(() => {
    const admin = localStorage.getItem("ludo_admin");
    if (!admin) {
      navigate("/admin/login");
    }
  }, [navigate]);
  return children;
};

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* PUBLIC ROUTES */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/legal" element={<LegalSupport />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />

        <Route path="/game" element={<AuthGuard><GamePage /></AuthGuard>} />

        {/* LOBBY ROUTES (PROTECTED USER) */}
        <Route path="/lobby" element={<AuthGuard><LobbyPage /></AuthGuard>} />
        <Route path="/lobby/profile" element={<AuthGuard><ProfilePage /></AuthGuard>} />
        <Route path="/lobby/wallet" element={<AuthGuard><WalletPage /></AuthGuard>} />
        <Route path="/lobby/refer" element={<AuthGuard><ReferEarnPage /></AuthGuard>} />
        <Route path="/lobby/history" element={<AuthGuard><GameHistoryPage /></AuthGuard>} />
        <Route path="/lobby/transactions" element={<AuthGuard><TransactionHistoryPage /></AuthGuard>} />
        <Route path="/lobby/refer-history" element={<AuthGuard><ReferHistoryPage /></AuthGuard>} />
        <Route path="/lobby/notifications" element={<AuthGuard><NotificationsPage /></AuthGuard>} />
        <Route path="/lobby/support" element={<AuthGuard><SupportPage /></AuthGuard>} />
        <Route path="/lobby/download" element={<AuthGuard><AppDownloadPage /></AuthGuard>} />
        <Route path="/lobby/policy" element={<AuthGuard><LobbyPolicyPage /></AuthGuard>} />
        <Route path="/lobby/*" element={<AuthGuard><LobbyPage /></AuthGuard>} />

        {/* ADMIN ROUTES */}
        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminGuard><AdminDashboard /></AdminGuard>} />
        <Route path="/admin/deposits" element={<AdminGuard><DepositRequests /></AdminGuard>} />
        <Route path="/admin/withdrawals" element={<AdminGuard><WithdrawalRequests /></AdminGuard>} />
        <Route path="/admin/users" element={<AdminGuard><UserManagement /></AdminGuard>} />
        <Route path="/admin/wallets" element={<AdminGuard><UserManagement /></AdminGuard>} />
        <Route path="/admin/kyc" element={<AdminGuard><KYCRequests /></AdminGuard>} />
        <Route path="/admin/transactions" element={<AdminGuard><TransactionLogs /></AdminGuard>} />
        <Route path="/admin/fraud" element={<AdminGuard><FraudRisk /></AdminGuard>} />
        <Route path="/admin/settings" element={<AdminGuard><AdminSettings /></AdminGuard>} />
        <Route path="/admin/*" element={<AdminGuard><AdminDashboard /></AdminGuard>} />

      </Routes>
    </BrowserRouter>
  );
}
