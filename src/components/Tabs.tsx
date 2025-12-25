import React, { useState, ReactNode } from "react";

type TabProps = {
  title: string;
  children: ReactNode;
  className?: string;
};

type TabsProps = {
  children: React.ReactNode;
  active?: number;
  variant?: string;
};

export const Tabs: React.FC<TabsProps> = ({
  children,
  active = 0,
  variant = "default",
}) => {
  const tabsArray = React.Children.toArray(
    children
  ) as React.ReactElement<TabProps>[];
  const [activeTab, setActiveTab] = useState(active);

  return (
    <div className={`w-full ${variant === "pills" ? "" : "tabs"}`}>
      <div
        className={`flex overflow-x-auto overflow-y-hidden whitespace-nowrap no-scrollbar ${
          variant === "pills"
            ? "bg-surface-1 p-2 rounded-xl"
            : "border-b border-b-minimal"
        }`}
      >
        {tabsArray.map((tab, index) => (
          <button
            key={index}
            className={`focus:outline-none cursor-pointer transition-all duration-300 relative text-sm lg:text-default ${
              variant === "pills"
                ? `flex-1 p-2.5 rounded-lg ${
                    activeTab === index
                      ? "text-primary bg-surface-0 active shadow-[0_0_8px_0_rgba(8,14,41,0.06)]"
                      : "text-secondary"
                  }`
                : `px-3 !pb-4 pt-0 top-0.25 ${
                    activeTab === index
                      ? "text-primary-500 active font-bold"
                      : "text-dark-blue-60 font-medium"
                  }`
            } ${tab.props.className || ""}`}
            onClick={() => setActiveTab(index)}
          >
            {tab.props.title}
          </button>
        ))}
      </div>
      <div className="pt-4">{tabsArray[activeTab]}</div>
    </div>
  );
};

export const Tab: React.FC<TabProps> = ({ children }) => {
  return <div>{children}</div>;
};
