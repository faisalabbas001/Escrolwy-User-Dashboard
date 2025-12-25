import React, { useState } from "react";

type InputProps = {
  placeholder: string;
  type?: string;
  className?: string;
};

const domainSuggestions = [
  "@gmail.com",
  "@qq.com",
  "@hotmail.com",
  "@outlook.com",
  "@icloud.com",
];

const Input: React.FC<InputProps> = ({
  placeholder = "Placeholder",
  type = "text",
  className,
}) => {
  const [value, setValue] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  const username = value.split("@")[0];

  const filteredSuggestions =
    type === "email" && username && !value.includes("@")
      ? domainSuggestions.map((domain) => username + domain)
      : [];

  const handleSelect = (email: string) => {
    setValue(email);
    setIsFocused(false);
  };

  return (
    <div className="relative w-full">
      <input
        type={type}
        placeholder={placeholder}
        className={`w-full rounded-xl bg-surface-0 border border-minimal py-3 px-4 outline outline-transparent focus:ring-2 focus:ring-primary-500 transition-all duration-300 text-base text-primary placeholder:text-secondary ${className} h-12.5`}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setTimeout(() => setIsFocused(false), 100)}
      />

      {isFocused && filteredSuggestions.length > 0 && (
        <ul className="absolute z-10 w-full mt-2 bg-surface-0 rounded-xl border-minimal border shadow-xs overflow-hidden p-2">
          {filteredSuggestions.map((email, idx) => (
            <li
              key={idx}
              className="px-2 py-3 cursor-pointer hover:bg-surface-1 flex items-center gap-2 rounded-lg"
              onMouseDown={() => handleSelect(email)}
            >
              <span className="text-tertiary text-sm">{username}</span>
              <span className="text-primary text-sm">
                {email.replace(username, "")}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Input;
