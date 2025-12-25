import React, { useState, useRef, useEffect, ChangeEvent } from "react";

interface TextAreaWithCounterProps {
  placeholder?: string;
  maxLength?: number;
  rows?: number;
  className?: string;
}

const TextAreaWithCounter: React.FC<TextAreaWithCounterProps> = ({
  placeholder = "Message",
  maxLength = 1000,
  rows = 4,
  className = "border border-minimal bg-surface-0 rounded-xl pt-3 pb-9 px-4 w-full resize-none",
}) => {
  const [text, setText] = useState("");
  const textAreaRef = useRef<HTMLTextAreaElement>(null);

  const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setText(e.target.value);
  };

  useEffect(() => {
    if (textAreaRef.current) {
      textAreaRef.current.scrollTop = textAreaRef.current.scrollHeight;
    }
  }, [text]);

  return (
    <div>
      <div className="relative">
        <textarea
          ref={textAreaRef}
          maxLength={maxLength}
          rows={rows}
          placeholder={placeholder}
          className={`text-base placeholder:text-secondary text-primary ${className}`}
          value={text}
          onChange={handleChange}
          style={{ overflowY: "auto" }}
        />
        <div className="absolute bottom-4 right-4 text-secondary text-sm">
          {text.length} / {maxLength}
        </div>
      </div>
    </div>
  );
};

export default TextAreaWithCounter;
