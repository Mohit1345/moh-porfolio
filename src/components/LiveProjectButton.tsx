interface LiveProjectButtonProps {
  label?: string;
  onClick?: () => void;
  className?: string;
  id?: string;
}

export default function LiveProjectButton({
  label = "Live Project",
  onClick,
  className = "",
  id
}: LiveProjectButtonProps) {
  return (
    <button
      id={id || "live-project-button"}
      onClick={onClick}
      className={`inline-flex items-center justify-center rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] font-bold uppercase tracking-[0.15em] cursor-pointer transition-all duration-200 hover:bg-[#D7E2EA] hover:text-[#0C0C0C] px-4 py-2 sm:px-6 sm:py-2.5 text-[10px] sm:text-xs leading-none active:scale-95 whitespace-nowrap ${className}`}
    >
      {label}
    </button>
  );
}
