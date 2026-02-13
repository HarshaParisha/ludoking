export default function SectionHeading({
    badge,
    title,
    highlight,
    description,
    align = "center",
}) {
    const alignment = {
        center: "text-center mx-auto",
        left: "text-left",
    };

    return (
        <div className={`max-w-3xl mb-16 ${alignment[align]}`}>
            {badge && (
                <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-6 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] font-black uppercase tracking-widest shadow-lg shadow-indigo-500/5 transition-transform hover:scale-105">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.8)]" />
                    {badge}
                </div>
            )}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-[family-name:var(--font-heading)] mb-5 leading-[1.1] uppercase italic tracking-tighter text-white">
                {title}{" "}
                {highlight && <span className="gradient-text-gold">{highlight}</span>}
            </h2>
            {description && (
                <p className="text-sm sm:text-base text-[var(--color-text-secondary)] leading-relaxed font-medium">
                    {description}
                </p>
            )}
        </div>
    );
}
