interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
  className?: string;
}

const Button = ({
  children,
  onClick,
  type = "button",
  disabled = false,
  className = "",
}: ButtonProps) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        cursor-pointer
        rounded-xl
        px-6
        py-3
        font-semibold
        text-white
        shadow-md
        transition-all
        duration-200
        hover:shadow-xl
        hover:-translate-y-0.5
        active:translate-y-0
        disabled:cursor-not-allowed
        disabled:opacity-70
        ${className}
      `}
    >
      {children}
    </button>
  );
};

export default Button;
