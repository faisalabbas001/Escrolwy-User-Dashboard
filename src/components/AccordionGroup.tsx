import React, { createContext, useContext, useState } from "react";
import { Icon } from "@iconify/react";

interface AccordionContextType {
  openId: string | null;
  setOpenId: (id: string | null) => void;
}
const AccordionContext = createContext<AccordionContextType | undefined>(
  undefined
);

interface AccordionGroupProps {
  children: React.ReactNode;
}

export const AccordionGroup: React.FC<AccordionGroupProps> = ({ children }) => {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <AccordionContext.Provider value={{ openId, setOpenId }}>
      <div className="flex flex-col gap-2">{children}</div>
    </AccordionContext.Provider>
  );
};

interface AccordionItemProps {
  id: string;
  title: string;
  children: React.ReactNode;
}

export const AccordionItem: React.FC<AccordionItemProps> = ({
  id,
  title,
  children,
}) => {
  const context = useContext(AccordionContext);
  if (!context) {
    throw new Error("AccordionItem must be used in an AccordionGroup");
  }
  const { openId, setOpenId } = context;
  const isOpen = openId === id;

  const toggleAccordion = () => {
    setOpenId(isOpen ? null : id);
  };

  return (
    <div id={id} className="overflow-hidden">
      <button
        className="w-full flex gap-3 items-center px-3 py-2 text-left focus:outline-none cursor-pointer transition-all duration-300"
        onClick={(e) => {
          e.stopPropagation();
          toggleAccordion();
        }}
      >
        <div className="flex items-center transition-all duration-300">
          <Icon
            icon="tabler:chevron-down"
            className={`text-secondary min-w-4.5 max-w-4.5 min-h-4.5 max-h-4.5 transform transition-transform duration-300 ease-in-out ${
              isOpen ? "rotate-180" : "rotate-0"
            }`}
          />
        </div>
        <span className="text-primary font-medium text-sm">{title}</span>
      </button>
      {/* {isOpen && <div className="pt-4 pl-10">{children}</div>} */}
      <div
        className={`overflow-hidden transition-[max-height,opacity] duration-300 ease-in-out pl-10 ${
          isOpen ? "max-h-110 opacity-100" : "max-h-0 opacity-0"
        } `}
      >
        <div>{children}</div>
      </div>
    </div>
  );
};
