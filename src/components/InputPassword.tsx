import React, { useState } from "react";
import { Icon } from "@iconify/react";

interface PasswordInputProps {
  placeholder?: string;
  value?: string;
  noIconLeft?: boolean;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const PasswordInput: React.FC<PasswordInputProps> = ({
  placeholder,
  value,
  noIconLeft,
  onChange,
}) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="relative w-full">
      {!noIconLeft && (
        <Icon
          icon="lucide:lock"
          className="absolute left-4 top-1/2 transform -translate-y-1/2 text-secondary w-5 h-5"
        />
      )}
      <input
        type={showPassword ? "text" : "password"}
        placeholder={placeholder || "Enter password"}
        value={value}
        onChange={onChange}
        className={`w-full pr-12 text-sm py-3 border border-minimal rounded-xl outline outline-transparent focus:ring-2 focus:ring-primary-500 transition-all duration-300 placeholder:text-secondary text-primary h-12.5 
          ${noIconLeft ? "pl-4" : "pl-12"}`}
      />
      <button
        type="button"
        className="absolute right-4 top-1/2 transform -translate-y-1/2 text-secondary cursor-pointer"
        onClick={() => setShowPassword(!showPassword)}
      >
        {showPassword ? (
          <Icon icon="tabler:eye-off" className="w-5 h-5" />
        ) : (
          <Icon icon="tabler:eye" className="w-5 h-5" />
        )}
      </button>
    </div>
  );
};

export default PasswordInput;
