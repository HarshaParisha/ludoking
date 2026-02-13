import LobbyLayout from "../../components/layout/LobbyLayout";
import { Bell, Clock, Info } from "lucide-react";

export default function NotificationsPage() {
    const notifications = [
        { id: 1, title: "Withdrawal Successful", msg: "Your withdrawal of ₹200 has been processed.", time: "2h ago", read: false },
        { id: 2, title: "Bonus credited", msg: "Referral bonus of ₹10 added to your wallet.", time: "Yesterday", read: true },
        { id: 3, title: "Welcome to LudoKing!", msg: "Start playing Ludo Classic and win big!", time: "2 days ago", read: true },
    ];

    return (
        <LobbyLayout>
            <div className="max-w-3xl mx-auto px-4 py-8">
                <h1 className="text-xl font-bold mb-6 flex items-center gap-2 text-white">
                    <Bell className="text-yellow-500" /> Notifications
                </h1>

                <div className="space-y-3">
                    {notifications.map((note) => (
                        <div key={note.id} className={`p-4 rounded-xl border transition-colors ${note.read ? "bg-[#1E1E28] border-white/5 opacity-70" : "bg-[#252530] border-purple-500/30 shadow-lg shadow-purple-500/5"
                            }`}>
                            <div className="flex justify-between items-start mb-1">
                                <h3 className={`text-sm font-bold ${note.read ? "text-gray-300" : "text-white"}`}>
                                    {note.title}
                                </h3>
                                <span className="text-[10px] text-gray-500 flex items-center gap-1">
                                    <Clock size={10} /> {note.time}
                                </span>
                            </div>
                            <p className="text-xs text-gray-400">{note.msg}</p>
                        </div>
                    ))}
                </div>
            </div>
        </LobbyLayout>
    );
}
