import React from "react";

type Variant = "success" | "error" | "rest" | "warning" | "info";

interface ChipProps {
  title: string;
  variant?: Variant;
}

const variantClasses: Record<Variant, string> = {
  success: "bg-green-0 text-green-700",
  error: "bg-red-0 text-red-700",
  rest: "bg-grey-50 text-secondary",
  warning: "bg-yellow-500 text-primary dark:text-surface-0",
  info: "bg-primary-0 text-primary-500",
};

const dotClasses: Record<Variant, string> = {
  success: "bg-green-700",
  error: "bg-red-700",
  rest: "bg-grey-700 dark:bg-secondary",
  warning: "bg-primary dark:bg-surface-0",
  info: "bg-primary-500",
};

const Chip: React.FC<ChipProps> = ({ title, variant = "rest" }) => {
  const classes = variantClasses[variant] || variantClasses.rest;
  const dotClass = dotClasses[variant] || dotClasses.rest;

  return (
    <div
      className={`flex items-center gap-1 px-2 py-1 rounded-lg text-sm font-medium w-fit whitespace-pre ${classes}`}
    >
      <div className={`w-2 h-2 rounded-full ${dotClass}`}></div>
      {title}
    </div>
  );
};

export default Chip;
