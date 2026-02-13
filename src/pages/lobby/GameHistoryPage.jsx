import LobbyLayout from "../../components/layout/LobbyLayout";
import { History, Trophy, XCircle, Clock } from "lucide-react";

const HISTORY_DATA = [
    { id: 1, game: "Ludo Classic", amount: 50, win: 90, status: "WON", date: "Today, 10:30 AM" },
    { id: 2, game: "Ludo Classic", amount: 20, win: 0, status: "LOST", date: "Yesterday, 2:15 PM" },
    { id: 3, game: "Ludo Classic", amount: 100, win: 180, status: "WON", date: "12 Feb, 6:45 PM" },
];

export default function GameHistoryPage() {
    return (
        <LobbyLayout>
            <div className="max-w-3xl mx-auto px-4 py-6">
                <h1 className="text-xl font-bold mb-6 flex items-center gap-2 text-white">
                    <History className="text-purple-500" /> Game History
                </h1>

                <div className="space-y-3">
                    {HISTORY_DATA.length > 0 ? (
                        HISTORY_DATA.map((item) => (
                            <div
                                key={item.id}
                                className="bg-[#1E1E28] rounded-xl p-4 border border-white/5 flex items-center justify-between hover:bg-white/5 transition-colors"
                            >
                                <div className="flex items-center gap-4">
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${item.status === "WON" ? "bg-green-500/10 text-green-500" : "bg-red-500/10 text-red-500"
                                        }`}>
                                        {item.status === "WON" ? <Trophy size={20} /> : <XCircle size={20} />}
                                    </div>
                                    <div>
                                        <h3 className="text-sm font-bold text-white">{item.game}</h3>
                                        <p className="text-xs text-gray-500 flex items-center gap-1">
                                            <Clock size={10} /> {item.date}
                                        </p>
                                    </div>
                                </div>

                                <div className="text-right">
                                    <p className={`text-sm font-bold ${item.status === "WON" ? "text-green-400" : "text-red-400"
                                        }`}>
                                        {item.status === "WON" ? `+₹${item.win}` : `-₹${item.amount}`}
                                    </p>
                                    <p className="text-[10px] text-gray-400 uppercase tracking-wider font-medium">
                                        Entry: ₹{item.amount}
                                    </p>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="text-center py-12 text-gray-500">
                            <History size={48} className="mx-auto mb-3 opacity-20" />
                            <p>No game history found.</p>
                        </div>
                    )}
                </div>
            </div>
        </LobbyLayout>
    );
}
