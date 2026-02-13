export default function Button({
    children,
    variant = "primary",
    size = "md",
    className = "",
    href,
    ...props
}) {
    const baseStyles =
        "inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-300 cursor-pointer select-none";

    const variants = {
        primary:
            "bg-gradient-to-r from-purple-600 to-purple-500 text-white hover:from-purple-500 hover:to-purple-400 shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 hover:-translate-y-0.5 active:translate-y-0",
        secondary:
            "bg-transparent border-2 border-purple-500/50 text-purple-300 hover:bg-purple-500/10 hover:border-purple-400 hover:-translate-y-0.5 active:translate-y-0",
        gold: "bg-gradient-to-r from-yellow-500 to-amber-500 text-gray-900 font-bold hover:from-yellow-400 hover:to-amber-400 shadow-lg shadow-yellow-500/25 hover:shadow-yellow-500/40 hover:-translate-y-0.5 active:translate-y-0",
    };

    const sizes = {
        sm: "px-4 py-2 text-sm gap-1.5",
        md: "px-6 py-3 text-base gap-2",
        lg: "px-8 py-4 text-lg gap-2.5",
    };

    const classes = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;

    if (href) {
        return (
            <a href={href} className={classes} {...props}>
                {children}
            </a>
        );
    }

    return (
        <button className={classes} {...props}>
            {children}
        </button>
    );
}
