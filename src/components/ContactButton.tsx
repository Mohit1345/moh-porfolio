interface ContactButtonProps {
  label?: string;
  onClick?: () => void;
  className?: string;
  id?: string;
}

export default function ContactButton({
  label = "Contact Me",
  onClick,
  className = "",
  id
}: ContactButtonProps) {
  const gradientBg = "linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)";
  const innerShadows = "0px 4px 4px rgba(181, 1, 167, 0.25), inset 4px 4px 12px #7721B1";

  return (
    <button
      id={id || "contact-button"}
      onClick={onClick}
      style={{
        background: gradientBg,
        boxShadow: innerShadows,
        outline: "2px solid white",
        outlineOffset: "-3px"
      }}
      className={`inline-flex items-center justify-center rounded-full text-white font-semibold uppercase tracking-wider transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer px-6 py-2.5 sm:px-9 sm:py-3.5 md:px-11 md:py-4 text-[11px] sm:text-sm md:text-base leading-none whitespace-nowrap ${className}`}
    >
      {label}
    </button>
  );
}
