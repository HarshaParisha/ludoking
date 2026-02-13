import { useState, useEffect, useRef } from "react";
import { ArrowLeft, Volume2, VolumeX, Settings, Share2, Menu, X, Trophy, User } from "lucide-react";
import { useNavigate } from "react-router-dom";

// --- CONSTANTS & CONFIG ---

const PLAYERS = [
    { id: "green", name: "You", color: "bg-green-600", border: "border-green-700", basePos: [10, 1], startPos: 0 },
    { id: "yellow", name: "Rahul", color: "bg-yellow-400", border: "border-yellow-600", basePos: [1, 1], startPos: 13 },
    { id: "red", name: "Priya", color: "bg-red-600", border: "border-red-700", basePos: [1, 10], startPos: 26 },
    { id: "blue", name: "Aman", color: "bg-blue-600", border: "border-blue-700", basePos: [10, 10], startPos: 39 },
];

const MAIN_PATH_COORDS = [
    // 0-4 (Vertical Up from Green Start)
    [14, 7], [13, 7], [12, 7], [11, 7], [10, 7],
    // 5-10
    [9, 6], [9, 5], [9, 4], [9, 3], [9, 2], [9, 1],
    // 11
    [8, 1],
    // 12-17 (Horizontal Right)
    [7, 1], [7, 2], [7, 3], [7, 4], [7, 5], [7, 6],
    // 18-23
    [6, 7], [5, 7], [4, 7], [3, 7], [2, 7], [1, 7],
    // 24 (Top Middle)
    [1, 8],
    // 25-30
    [1, 9], [2, 9], [3, 9], [4, 9], [5, 9], [6, 9],
    // 31-36
    [7, 10], [7, 11], [7, 12], [7, 13], [7, 14], [7, 15],
    // 37 (Right Middle)
    [8, 15],
    // 38-43
    [9, 15], [9, 14], [9, 13], [9, 12], [9, 11], [9, 10],
    // 44-49
    [10, 9], [11, 9], [12, 9], [13, 9], [14, 9], [15, 9],
    // 50
    [15, 8],
    // 51
    [15, 7]
];

const HOME_PATHS = {
    green: [[14, 8], [13, 8], [12, 8], [11, 8], [10, 8], [9, 8]],
    yellow: [[8, 2], [8, 3], [8, 4], [8, 5], [8, 6], [8, 7]],
    red: [[2, 8], [3, 8], [4, 8], [5, 8], [6, 8], [7, 8]],
    blue: [[8, 14], [8, 13], [8, 12], [8, 11], [8, 10], [8, 9]]
};

const SAFE_INDICES = [0, 8, 13, 21, 26, 34, 39, 47];


export default function GamePage() {
    const navigate = useNavigate();

    // -- STATE --
    const [turnIndex, setTurnIndex] = useState(0);
    const [diceValue, setDiceValue] = useState(1);
    const [isRolling, setIsRolling] = useState(false);
    const [tokens, setTokens] = useState({
        green: [-1, -1, -1, -1],
        yellow: [-1, -1, -1, -1],
        red: [-1, -1, -1, -1],
        blue: [-1, -1, -1, -1]
    });
    const [winner, setWinner] = useState(null);
    const [consecutiveSixes, setConsecutiveSixes] = useState(0);
    const [soundOn, setSoundOn] = useState(true);

    // Computed
    const currentPlayer = PLAYERS[turnIndex];
    const isHumanTurn = currentPlayer.id === "green";

    // -- LOGGING & DEBUG --
    useEffect(() => {
        console.log("GamePage Rendered");
    }, []);

    // -- GAME LOOP --

    useEffect(() => {
        if (!isHumanTurn && !winner && !isRolling) {
            const timer = setTimeout(() => {
                rollDice();
            }, 1000);
            return () => clearTimeout(timer);
        }
    }, [turnIndex, isRolling, winner]);

    // Dice Logic
    const rollDice = () => {
        if (isRolling || winner) return;
        setIsRolling(true);

        let count = 0;
        const interval = setInterval(() => {
            setDiceValue(Math.ceil(Math.random() * 6));
            count++;
            if (count > 8) {
                clearInterval(interval);
                const val = Math.ceil(Math.random() * 6);
                setDiceValue(val);
                setIsRolling(false);
                handlePostRoll(val);
            }
        }, 70);
    };

    const handlePostRoll = (val) => {
        let newSixes = (val === 6) ? consecutiveSixes + 1 : 0;
        setConsecutiveSixes(newSixes);

        if (newSixes === 3) {
            setConsecutiveSixes(0);
            setTimeout(nextTurn, 1000);
            return;
        }

        const playerTokens = tokens[currentPlayer.id];
        const moveIndices = playerTokens.map((pos, idx) => checkMove(pos, val) ? idx : null).filter(i => i !== null);

        if (moveIndices.length === 0) {
            setTimeout(nextTurn, 1000);
        } else {
            if (!isHumanTurn) {
                const bestTokenIdx = pickBestBotMove(moveIndices, playerTokens, val);
                setTimeout(() => moveToken(currentPlayer.id, bestTokenIdx, val), 800);
            } else {
                // Optional: If forced 6, auto-move base?
            }
        }
    };

    const pickBestBotMove = (indices, currentPositions, roll) => {
        for (let idx of indices) {
            if (currentPositions[idx] === -1 && roll === 6) return idx;
        }
        // Prioritize capture logic would be complex; just pick random or furthest
        return indices[Math.floor(Math.random() * indices.length)];
    };

    const checkMove = (pos, roll) => {
        if (pos === -1) return roll === 6;
        if (pos >= 100) return false;
        if (pos + roll > 57) return false;
        return true;
    };

    const moveToken = (playerId, tokenIdx, roll) => {
        setTokens(prev => {
            const pTokens = [...prev[playerId]];
            const oldPos = pTokens[tokenIdx];
            let newPos = -1;

            if (oldPos === -1) {
                newPos = 0;
            } else {
                newPos = oldPos + roll;
            }

            const newState = { ...prev, [playerId]: pTokens };
            pTokens[tokenIdx] = newPos;

            if (pTokens.every(p => p === 57)) {
                setWinner(playerId);
                return newState;
            }

            if (newPos < 51 && !isSafeCell(playerId, newPos)) {
                const absPos = getAbsolutePos(playerId, newPos);
                for (let otherP of PLAYERS) {
                    if (otherP.id === playerId) continue;
                    const otherTokens = prev[otherP.id];

                    otherTokens.forEach((oPos, oIdx) => {
                        if (oPos !== -1 && oPos < 51) {
                            const oAbs = getAbsolutePos(otherP.id, oPos);
                            if (oAbs === absPos) {
                                const newOtherTokens = [...prev[otherP.id]];
                                newOtherTokens[oIdx] = -1;
                                newState[otherP.id] = newOtherTokens;
                            }
                        }
                    });
                }
            }
            return newState;
        });

        if (roll === 6) {
            if (winner) return;
        } else {
            setTimeout(nextTurn, 600);
        }
    };

    const nextTurn = () => {
        setTurnIndex(prev => (prev + 1) % 4);
        setConsecutiveSixes(0);
    };

    // --- HELPERS ---

    const getAbsolutePos = (playerId, relPos) => {
        let offset = 0;
        if (playerId === "yellow") offset = 13;
        if (playerId === "red") offset = 26;
        if (playerId === "blue") offset = 39;
        return (relPos + offset) % 52;
    };

    const isSafeCell = (playerId, relPos) => {
        const absPos = getAbsolutePos(playerId, relPos);
        return SAFE_INDICES.includes(absPos);
    };

    const getTokenGridStyle = (playerId, pos) => {
        if (pos === -1) return null;

        if (pos > 50) {
            const homeIdx = pos - 51;
            const path = HOME_PATHS[playerId];
            if (pos === 57) return { gridRow: 8, gridColumn: 8 };
            if (homeIdx < path.length) {
                const [r, c] = path[homeIdx];
                return { gridRow: r, gridColumn: c };
            }
            return { gridRow: 8, gridColumn: 8 };
        }

        const absPos = getAbsolutePos(playerId, pos);
        // Safety check
        if (!MAIN_PATH_COORDS[absPos]) return { display: 'none' };

        const [r, c] = MAIN_PATH_COORDS[absPos];
        return { gridRow: r, gridColumn: c };
    };

    return (
        <div className="flex flex-col h-screen bg-[#101018] overflow-hidden text-white">

            {/* --- HEADER --- */}
            <div className="flex items-center justify-between px-4 py-3 bg-[#1E1E28] border-b border-white/5 shadow-md z-30 flex-shrink-0">
                <div className="flex items-center gap-3">
                    <button onClick={() => navigate("/lobby")} className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors">
                        <ArrowLeft size={18} />
                    </button>
                    <span className="text-sm font-bold text-white tracking-wide">Classic Ludo</span>
                </div>
                <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold bg-green-500/20 text-green-400 px-2 py-1 rounded border border-green-500/20 uppercase">
                        Practice Mode
                    </span>
                    <button onClick={() => setSoundOn(!soundOn)} className="p-2 text-gray-400 hover:text-white">
                        {soundOn ? <Volume2 size={18} /> : <VolumeX size={18} />}
                    </button>
                </div>
            </div>

            {/* --- GAME AREA --- */}
            <div className="flex-1 relative flex flex-col items-center justify-center p-2 sm:p-4 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-opacity-5 w-full h-full overflow-hidden">

                {/* BOARD (ASPECT RATIO 1:1) fixed size */}
                <div
                    className="relative w-full max-w-[500px] aspect-square bg-[#fff] rounded-lg shadow-2xl border-4 border-[#333] overflow-hidden select-none flex-shrink-0"
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(15, 1fr)',
                        gridTemplateRows: 'repeat(15, 1fr)'
                    }}
                >

                    {/* BASES */}
                    {/* Yellow (TL) */}
                    <div className="col-span-6 row-span-6 bg-[#FFD700] p-[10%] border-r-2 border-b-2 border-black/20" style={{ gridArea: '1 / 1 / 7 / 7' }}>
                        <div className="w-full h-full bg-white rounded-[20%] border-[2px] border-black/10" />
                    </div>
                    {/* Red (TR) */}
                    <div className="col-span-6 row-span-6 bg-[#FF4040] p-[10%] border-l-2 border-b-2 border-black/20" style={{ gridArea: '1 / 10 / 7 / 16' }}>
                        <div className="w-full h-full bg-white rounded-[20%] border-[2px] border-black/10" />
                    </div>
                    {/* Green (BL) */}
                    <div className="col-span-6 row-span-6 bg-[#00A800] p-[10%] border-r-2 border-t-2 border-black/20" style={{ gridArea: '10 / 1 / 16 / 7' }}>
                        <div className="w-full h-full bg-white rounded-[20%] border-[2px] border-black/10" />
                    </div>
                    {/* Blue (BR) */}
                    <div className="col-span-6 row-span-6 bg-[#0066FF] p-[10%] border-l-2 border-t-2 border-black/20" style={{ gridArea: '10 / 10 / 16 / 16' }}>
                        <div className="w-full h-full bg-white rounded-[20%] border-[2px] border-black/10" />
                    </div>

                    {/* HOME RUNS */}
                    <div className="bg-[#FFD700] opacity-30" style={{ gridArea: '8 / 2 / 9 / 7' }} /> {/* Yellow Home Run */}
                    <div className="bg-[#FF4040] opacity-30" style={{ gridArea: '2 / 8 / 7 / 9' }} /> {/* Red Home Run */}
                    <div className="bg-[#0066FF] opacity-30" style={{ gridArea: '8 / 10 / 9 / 15' }} /> {/* Blue Home Run */}
                    <div className="bg-[#00A800] opacity-30" style={{ gridArea: '10 / 8 / 15 / 9' }} /> {/* Green Home Run */}

                    {/* CENTER */}
                    <div className="col-span-3 row-span-3 bg-gradient-to-br from-[#FFD700] via-[#FF4040] to-[#0066FF]" style={{ gridArea: '7 / 7 / 10 / 10' }}>
                        <div className="w-full h-full flex items-center justify-center relative">
                            <div className="absolute inset-2 bg-white/20 rounded-full flex items-center justify-center pointer-events-none">
                                <span className="text-[10px] font-bold text-black/50">LUDO</span>
                            </div>
                        </div>
                    </div>

                    {/* GRID LINES Overlay */}
                    <div className="absolute inset-0 pointer-events-none" style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(15, 1fr)',
                        gridTemplateRows: 'repeat(15, 1fr)'
                    }}>
                        {[...Array(225)].map((_, i) => (
                            <div key={i} className="border-[0.5px] border-black/10" />
                        ))}
                    </div>

                    {/* SAFE STARS */}
                    <SafeStar r={14} c={7} color="text-green-600" />
                    <SafeStar r={7} c={2} color="text-yellow-600" />
                    <SafeStar r={2} c={9} color="text-red-600" />
                    <SafeStar r={9} c={14} color="text-blue-600" />
                    <SafeStar r={9} c={3} color="text-gray-400" />
                    <SafeStar r={3} c={7} color="text-gray-400" />
                    <SafeStar r={7} c={13} color="text-gray-400" />
                    <SafeStar r={13} c={9} color="text-gray-400" />

                    {/* TOKENS LAYER (Overlay) */}
                    <div className="absolute inset-0 w-full h-full pointer-events-none" style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(15, 1fr)',
                        gridTemplateRows: 'repeat(15, 1fr)'
                    }}>
                        {PLAYERS.map(p => {
                            return tokens[p.id].map((pos, idx) => {
                                let style = {};
                                if (pos === -1) {
                                    const bases = {
                                        green: [[11, 2], [11, 4], [13, 2], [13, 4]],
                                        yellow: [[2, 2], [2, 4], [4, 2], [4, 4]],
                                        red: [[2, 11], [2, 13], [4, 11], [4, 13]],
                                        blue: [[11, 11], [11, 13], [13, 11], [13, 13]]
                                    };
                                    const [r, c] = bases[p.id][idx];
                                    style = { gridRow: r, gridColumn: c };
                                } else {
                                    style = getTokenGridStyle(p.id, pos) || { display: 'none' };
                                }

                                const isHuman = p.id === "green";
                                const isMyTurn = currentPlayer.id === p.id;
                                const movable = isHuman && isMyTurn && !isRolling && !winner && checkMove(pos, diceValue);

                                return (
                                    <div
                                        key={`${p.id}-${idx}`}
                                        style={style}
                                        className={`relative z-10 w-[80%] h-[80%] m-auto rounded-full shadow-[0_2px_4px_rgba(0,0,0,0.4)] border-2 border-white transition-all duration-300 pointer-events-auto ${p.color} ${movable ? 'cursor-pointer animate-bounce ring-2 ring-white z-20' : ''}`}
                                        onClick={() => {
                                            if (movable) moveToken(p.id, idx, diceValue);
                                        }}
                                    >
                                        <div className="w-[60%] h-[60%] m-auto mt-[15%] rounded-full bg-black/10" />
                                    </div>
                                );
                            });
                        })}
                    </div>

                </div>

                {/* --- CONTROLS / PLAYER PANELS --- */}

                {/* TOP ROW (Opponents) */}
                <div className="absolute top-16 sm:top-20 left-4 right-4 flex justify-between pointer-events-none">
                    {/* Yellow */}
                    <PlayerBadge player={PLAYERS[1]} isActive={turnIndex === 1} />
                    {/* Red */}
                    <PlayerBadge player={PLAYERS[2]} isActive={turnIndex === 2} />
                </div>

                {/* BOTTOM ROW (Opponent & User) */}
                <div className="absolute bottom-6 sm:bottom-12 left-4 right-4 flex justify-between pointer-events-none items-end">
                    {/* Green (User) */}
                    <div className={`pointer-events-auto transition-all duration-300 ${turnIndex === 0 ? "scale-105" : "opacity-90"}`}>
                        <div className={`flex flex-col items-center gap-2 p-3 rounded-xl bg-[#1E1E28] border-2 shadow-xl ${turnIndex === 0 ? "border-green-500 shadow-green-500/20" : "border-white/10"}`}>
                            <div className="relative">
                                <div className="w-12 h-12 rounded-full bg-green-600 border-2 border-white flex items-center justify-center shadow-lg">
                                    <User size={20} className="text-white" />
                                </div>
                                {turnIndex === 0 && <div className="absolute -top-1 -right-1 w-4 h-4 bg-white border-green-600 border-4 rounded-full" />}
                            </div>
                            <div className="text-center">
                                <p className="text-xs font-bold text-white leading-tight">You</p>
                                {turnIndex === 0 && <p className="text-[9px] text-green-400 font-bold uppercase animate-pulse">Your Turn</p>}
                            </div>
                        </div>
                    </div>

                    {/* DICE CONTAINER (Centered Bottom) */}
                    <div className="pointer-events-auto pb-4">
                        <button
                            onClick={rollDice}
                            disabled={!isHumanTurn || isRolling || winner}
                            className={`relative w-20 h-20 rounded-2xl flex items-center justify-center bg-white shadow-[0_4px_20px_rgba(0,0,0,0.4)] transition-transform active:scale-95 ${isHumanTurn && !isRolling ? "animate-pulse ring-4 ring-green-500/50 cursor-pointer" : ""
                                }`}
                        >
                            <div className={`text-4xl font-black text-gray-800 ${isRolling ? "animate-spin blur-sm" : ""}`}>
                                {diceValue}
                            </div>
                            {isHumanTurn && !isRolling && (
                                <span className="absolute -top-8 text-xs font-bold text-white bg-green-600 px-2 py-1 rounded shadow-lg animate-bounce">
                                    Roll!
                                </span>
                            )}
                        </button>
                    </div>

                    {/* Blue (Player 4) */}
                    <PlayerBadge player={PLAYERS[3]} isActive={turnIndex === 3} isRight={true} />
                </div>

            </div>

            {/* --- RESULTS MODAL --- */}
            {winner && (
                <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-6 animate-fade-in text-white">
                    <div className="w-full max-w-sm bg-[#1E1E28] rounded-3xl p-8 text-center border border-white/10 shadow-2xl">
                        <Trophy size={64} className="text-yellow-400 mx-auto mb-6 drop-shadow-lg" />
                        <h2 className="text-3xl font-black text-white mb-2 uppercase italic">{winner === "green" ? "You Won!" : "Game Over"}</h2>
                        <p className="text-gray-400 text-sm mb-8">
                            {winner === "green" ? "Congratulations! You captured the board." : `${PLAYERS.find(p => p.id === winner).name} won the match.`}
                        </p>
                        <div className="space-y-3">
                            <button onClick={() => window.location.reload()} className="w-full py-4 bg-yellow-500 hover:bg-yellow-400 rounded-xl font-bold text-black transition-colors">
                                Play Again
                            </button>
                            <button onClick={() => navigate("/lobby")} className="w-full py-4 bg-white/5 hover:bg-white/10 rounded-xl font-bold text-white transition-colors">
                                Back to Lobby
                            </button>
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
}

function PlayerBadge({ player, isActive, isRight = false }) {
    return (
        <div className={`transition-all duration-300 flex items-center gap-3 ${isActive ? "opacity-100 scale-105" : "opacity-60 scale-95"} ${isRight ? "flex-row-reverse text-right" : ""}`}>
            <div className="relative">
                <div className={`w-10 h-10 rounded-full ${player.color} border-2 border-white shadow-lg flex items-center justify-center`}>
                    <User size={16} className="text-white" />
                </div>
                {isActive && <div className="absolute -top-1 -right-1 w-3 h-3 bg-white rounded-full animate-ping" />}
            </div>
            <div>
                <p className="text-xs font-bold text-white shadow-black drop-shadow-md">{player.name}</p>
                <div className="flex items-center gap-1 opacity-80">
                    <div className={`w-2 h-2 rounded-full ${player.color}`} />
                    <p className="text-[9px] text-gray-300 uppercase font-bold">Bot</p>
                </div>
            </div>
        </div>
    )
}

function SafeStar({ r, c, color }) {
    return (
        <div style={{ gridRow: r, gridColumn: c }} className="relative z-0 flex items-center justify-center opacity-50 pointer-events-none w-full h-full">
            <svg viewBox="0 0 24 24" fill="currentColor" className={`w-full h-full ${color} p-0.5`}>
                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
            </svg>
        </div>
    )
}
