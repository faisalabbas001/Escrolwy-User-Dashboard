import React, { useState, useEffect } from "react";
import { Icon } from "@iconify/react";

interface AccordionProps {
  id: string;
  title?: string;
  children: React.ReactNode;
  icon?: string;
  className?: string;
  header?: React.ReactNode;
  isOpenDefault?: boolean;
}

const Accordion: React.FC<AccordionProps> = ({
  id,
  title,
  children,
  icon = "",
  className = "",
  header,
  isOpenDefault = false, // Default false
}) => {
  const [isOpen, setIsOpen] = useState(isOpenDefault);

  useEffect(() => {
    setIsOpen(isOpenDefault);
  }, [isOpenDefault]);

  const toggleAccordion = () => setIsOpen(!isOpen);

  return (
    <div
      id={id}
      className={`cursor-pointer ${className}`}
      onClick={toggleAccordion}
    >
      {header ? (
        <div className="flex items-center transition-all duration-300 gap-3">
          {header}
          <Icon
            icon="tabler:chevron-down"
            className={`text-secondary min-w-4.5 max-w-4.5 min-h-4.5 max-h-4.5 transform transition-transform duration-300 ease-in-out ${
              isOpen ? "rotate-180" : "rotate-0"
            }`}
          />
        </div>
      ) : (
        <div className="flex items-center transition-all duration-300 gap-3">
          {icon && (
            <Icon
              icon={icon}
              className="text-secondary min-w-5 max-w-5 min-h-5 max-h-5"
            />
          )}
          <span className="w-full font-medium text-base text-secondary">
            {title}
          </span>
          <Icon
            icon="tabler:chevron-down"
            className={`text-secondary min-w-4.5 max-w-4.5 min-h-4.5 max-h-4.5 transform transition-transform duration-300 ease-in-out ${
              isOpen ? "rotate-180" : "rotate-0"
            }`}
          />
        </div>
      )}
      <div
        className={`overflow-hidden transition-[max-height,opacity] duration-300 ease-in-out ${
          isOpen ? "max-h-110 opacity-100" : "max-h-0 opacity-0"
        } `}
      >
        <div>{children}</div>
      </div>
    </div>
  );
};

export default Accordion;
