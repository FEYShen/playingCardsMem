export function ArcadeButton({ children, className = '', variant = 'primary', ...props }) {
  const variants = {
    primary: 'border-green-700/20 bg-green-700 text-white shadow-neon hover:bg-green-800',
    danger: 'border-red-600/20 bg-red-100 text-red-800 shadow-danger hover:bg-red-200',
    gold: 'border-amber-500/25 bg-amber-400 text-amber-950 shadow-gold hover:bg-amber-300',
    quiet: 'border-amber-900/15 bg-white/70 text-amber-950 hover:bg-white',
  };

  return (
    <button
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border px-4 py-2 font-body text-sm font-extrabold transition focus:outline-none focus:ring-4 focus:ring-blue-300/35 disabled:cursor-not-allowed disabled:opacity-45 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
