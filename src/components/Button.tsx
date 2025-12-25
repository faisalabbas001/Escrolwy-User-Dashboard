import React from "react";

export type ButtonVariant = "primary" | "outline" | "nude" | "ghost";

interface ButtonProps {
  title?: string;
  onClick: () => void;
  variant?: ButtonVariant;
  disabled?: boolean;
  className?: string;
  children?: React.ReactNode;
}

const variantClasses: Record<ButtonVariant, { base: string; hover: string }> = {
  primary: {
    base: "bg-primary-500 text-white border border-minimal",
    hover: "hover:bg-primary-700",
  },
  outline: {
    base: "text-primary border border-minimal bg-surface-0",
    hover:
      "hover:text-primary hover:border hover:border-minimal hover:bg-surface-1",
  },
  nude: {
    base: "bg-surface-0 text-primary",
    hover: "hover:bg-surface-1",
  },
  ghost: {
    base: "bg-primary-100 text-primary-500 border border-primary-500",
    hover:
      "hover:bg-primary-100 hover:text-primary-500 hover:border hover:border-primary-500",
  },
};

const disabledClasses = "opacity-50 !cursor-not-allowed";

const Button: React.FC<ButtonProps> = ({
  title,
  onClick,
  variant = "primary",
  disabled = false,
  className = "",
  children,
}) => {
  const { base, hover } = variantClasses[variant];

  return (
    <button
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
      className={`flex justify-center text-center items-center p-3 rounded-lg h-12 font-semibold cursor-pointer focus:outline-none transition-all duration-300 text-base whitespace-nowrap ${base} ${
        disabled ? disabledClasses : hover
      } ${className}`.trim()}
    >
      {title || children}
    </button>
  );
};

export default Button;
