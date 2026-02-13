import LobbyLayout from "../../components/layout/LobbyLayout";
import { Users, CheckCircle, Clock } from "lucide-react";

const REFER_DATA = [
    { id: 1, user: "Sumit K.", date: "Today, 10:30 AM", status: "PENDING", reward: 0 },
    { id: 2, user: "Ravi S.", date: "Yesterday, 2:15 PM", status: "SUCCESS", reward: 10 },
    { id: 3, user: "Amit P.", date: "12 Feb, 6:45 PM", status: "SUCCESS", reward: 10 },
];

export default function ReferHistoryPage() {
    return (
        <LobbyLayout>
            <div className="max-w-3xl mx-auto px-4 py-8">
                <h1 className="text-xl font-bold mb-6 flex items-center gap-2 text-white">
                    <Users className="text-green-500" /> Referral History
                </h1>

                <div className="space-y-3">
                    {REFER_DATA.length > 0 ? (
                        REFER_DATA.map((item) => (
                            <div key={item.id} className="bg-[#1E1E28] rounded-xl p-4 border border-white/5 flex items-center justify-between hover:bg-white/5 transition-colors">
                                <div className="flex items-center gap-4">
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${item.status === "SUCCESS" ? "bg-green-500/10 text-green-500" : "bg-yellow-500/10 text-yellow-500"
                                        }`}>
                                        <CheckCircle size={20} />
                                    </div>
                                    <div>
                                        <h3 className="text-sm font-bold text-white">{item.user}</h3>
                                        <p className="text-xs text-gray-400 flex items-center gap-1">
                                            <Clock size={10} /> Joined: {item.date}
                                        </p>
                                    </div>
                                </div>

                                <div className="text-right">
                                    <p className={`text-sm font-bold ${item.status === "SUCCESS" ? "text-green-400" : "text-gray-500"
                                        }`}>
                                        +₹{item.reward}
                                    </p>
                                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${item.status === "SUCCESS" ? "bg-green-500/10 text-green-500" :
                                            "bg-yellow-500/10 text-yellow-500"
                                        }`}>
                                        {item.status}
                                    </span>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="text-center py-12 text-gray-500">
                            <Users size={48} className="mx-auto mb-3 opacity-20" />
                            <p>No referrals yet. Share your code!</p>
                        </div>
                    )}
                </div>
            </div>
        </LobbyLayout>
    );
}
