import React, { useState, useRef, useEffect, ReactElement } from "react";

type PopoverProps = {
  children: React.ReactNode;
};

type PopoverTriggerProps = {
  children: React.ReactNode;
  onClick?: () => void;
};

type PopoverContentProps = {
  children: React.ReactNode;
  className?: "";
};

const Popover: React.FC<PopoverProps> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const popoverRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        popoverRef.current &&
        !popoverRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="relative inline-block" ref={popoverRef}>
      {React.Children.map(children, (child) => {
        if (
          React.isValidElement<PopoverTriggerProps>(child) &&
          child.type === PopoverTrigger
        ) {
          return React.cloneElement(
            child as ReactElement<PopoverTriggerProps>,
            {
              onClick: () => setIsOpen(!isOpen),
            }
          );
        }
        if (
          React.isValidElement(child) &&
          child.type === PopoverContent &&
          isOpen
        ) {
          return child;
        }
        return null;
      })}
    </div>
  );
};

const PopoverTrigger: React.FC<PopoverTriggerProps> = ({
  children,
  onClick,
}) => (
  <div className="cursor-pointer" onClick={onClick}>
    {children}
  </div>
);

const PopoverContent: React.FC<PopoverContentProps> = ({
  children,
  className,
}) => <div className={`absolute right-0 mt-0.5 ${className}`}>{children}</div>;

export { Popover, PopoverTrigger, PopoverContent };
