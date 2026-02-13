import LobbyLayout from "../../components/layout/LobbyLayout";
import { FileText, ArrowUpRight, ArrowDownLeft, Clock } from "lucide-react";

const TX_DATA = [
    { id: 1, type: "DEPOSIT", amount: 500, time: "Today, 10:30 AM", status: "SUCCESS" },
    { id: 2, type: "WITHDRAW", amount: 200, time: "Yesterday, 4:00 PM", status: "PENDING" },
    { id: 3, type: "BONUS", amount: 50, time: "12 Feb, 9:00 AM", status: "SUCCESS" },
];

export default function TransactionHistoryPage() {
    return (
        <LobbyLayout>
            <div className="max-w-3xl mx-auto px-4 py-8">
                <h1 className="text-xl font-bold mb-6 flex items-center gap-2 text-white">
                    <FileText className="text-blue-400" /> Transactions
                </h1>

                <div className="space-y-3">
                    {TX_DATA.length > 0 ? (
                        TX_DATA.map((tx) => (
                            <div key={tx.id} className="bg-[#1E1E28] rounded-xl p-4 border border-white/5 flex items-center justify-between hover:bg-white/5 transition-colors">
                                <div className="flex items-center gap-4">
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${tx.type === "DEPOSIT" ? "bg-green-500/10 text-green-500" :
                                            tx.type === "WITHDRAW" ? "bg-red-500/10 text-red-500" :
                                                "bg-yellow-500/10 text-yellow-500"
                                        }`}>
                                        {tx.type === "DEPOSIT" ? <ArrowDownLeft size={20} /> :
                                            tx.type === "WITHDRAW" ? <ArrowUpRight size={20} /> :
                                                <FileText size={20} />}
                                    </div>
                                    <div>
                                        <h3 className="text-sm font-bold text-white capitalize">{tx.type.toLowerCase()}</h3>
                                        <p className="text-xs text-gray-500 flex items-center gap-1">
                                            <Clock size={10} /> {tx.time}
                                        </p>
                                    </div>
                                </div>

                                <div className="text-right">
                                    <p className={`text-sm font-bold ${tx.type === "DEPOSIT" || tx.type === "BONUS" ? "text-green-400" : "text-white"
                                        }`}>
                                        {tx.type === "WITHDRAW" ? "-" : "+"}₹{tx.amount}
                                    </p>
                                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${tx.status === "SUCCESS" ? "bg-green-500/10 text-green-500" :
                                            tx.status === "PENDING" ? "bg-yellow-500/10 text-yellow-500" :
                                                "bg-red-500/10 text-red-500"
                                        }`}>
                                        {tx.status}
                                    </span>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="text-center py-12 text-gray-500">
                            <FileText size={48} className="mx-auto mb-3 opacity-20" />
                            <p>No transactions yet.</p>
                        </div>
                    )}
                </div>
            </div>
        </LobbyLayout>
    );
}
