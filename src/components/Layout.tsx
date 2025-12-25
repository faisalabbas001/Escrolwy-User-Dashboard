import { ThemeProvider } from "next-themes";
import React, { useState, useEffect } from "react";
import Button from "../components/Button";
import Accordion from "../components/Accordion";
import {
  Outlet,
  Link,
  NavLink,
  useNavigate,
  useLocation,
} from "react-router-dom";
import { Icon } from "@iconify/react";
import logo from "../assets/icons/logo.svg";
import user from "../assets/user.png";
import { Switch } from "../components/ui/switch";

// Dummy data Menu Transactions
const subMenuAssets = [
  {
    to: "/wallet/overview",
    label: "Wallet Overview",
  },
  {
    to: "/wallet/main",
    label: "Main Wallet",
  },
  {
    to: "/wallet/escrow",
    label: "Escrow Wallet",
  },
];

const subMenuTransactions = [
  {
    to: "/transaction/transaction-all",
    label: "All",
  },
  {
    to: "/transaction/transaction-active",
    label: "Active",
  },
  {
    to: "/transaction/transaction-complete",
    label: "Completed",
  },
  {
    to: "/transaction/transaction-dispute",
    label: "Disputed",
  },
];

// Dummy data Menu Account Settings
const subMenuAccountSettings = [
  {
    to: "/account/account-info",
    label: "Account Info",
  },
  {
    to: "/account/account-password",
    label: "Password",
  },
  {
    to: "/account/account-auth",
    label: "Two Factor Auth",
  },
  {
    to: "/account/account-notification",
    label: "Notifications",
  },
  {
    to: "/account/account-payment-method",
    label: "Payment Methods",
  },
  {
    to: "/account/account-payment-limit",
    label: "Payment Limits",
  },
  {
    to: "/account/account-verification",
    label: "Account Type",
  },
  {
    to: "/account/account-language",
    label: "Languages",
  },
];

// Dummy data Menu Resources
const subMenuResources = [
  {
    to: "#",
    label: "My Integrations",
  },
  {
    to: "#",
    label: "Documentation",
  },
  {
    to: "#",
    label: "How it Works",
  },
];

const Layout: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const isAnySubMenuActiveTrx = subMenuTransactions.some(
    (item) => item.to === location.pathname
  );
  const isAnySubMenuActiveAccount = subMenuAccountSettings.some(
    (item) => item.to === location.pathname
  );

  const handleClickTransaction = () => {
    navigate("/transaction/start-transaction");
  };

  const [isOpenMobileView, setIsOpenMobileView] = useState(false);

  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);

  useEffect(() => {
    setIsOpenMobileView(false);
  }, [location.pathname]);
  return (
    <ThemeProvider attribute="class">
      <div className="p-0 lg:p-4 h-dvh overflow-hidden">
        {/* Menu Mobile */}
        <div className="lg:hidden relative h-15 bg-surface-0 w-full top-0 left-0 flex items-center justify-center">
          <div
            className="flex w-12.5 h-12.5 items-center justify-center absolute top-7.5 left-4 transform -translate-y-1/2 cursor-pointer group"
            onClick={() => setIsOpenMobileView(!isOpenMobileView)}
          >
            <Icon
              icon="heroicons-solid:menu-alt-1"
              className="h-6 w-6 text-secondary group-hover:text-primary transition-all duration-300"
            />
          </div>
          <Link to="/">
            <div className="flex items-center gap-3">
              <img src={logo} alt="Escrowly" className="user-drag-none" />
              <p className="font-bold text-xl text-primary">Escrowly</p>
            </div>
          </Link>
        </div>
        <div className="flex h-[calc(100dvh_-_60px)] lg:h-full">
          {/* Sidebar */}
          <div
            className={`fixed top-0 lg:top-auto z-49 left-0 lg:left-auto h-dvh lg:h-full lg:max-w-73 w-full border border-minimal lg:rounded-xl p-4 flex flex-col gap-6 bg-surface-0 transition-all duration-300 lg:static lg:translate-x-0 ${
              isOpenMobileView ? "translate-x-0" : "-translate-x-full"
            }`}
          >
            <div className="flex justify-between lg:justify-normal">
              <div className="flex items-center gap-3">
                <img src={logo} alt="Escrowly" className="user-drag-none" />
                <p className="font-bold text-xl text-primary">Escrowly</p>
              </div>
              <button
                className="lg:hidden p-2 bg-surface-1 rounded-full cursor-pointer group"
                onClick={() => setIsOpenMobileView(false)}
              >
                <Icon
                  icon="heroicons-outline:x"
                  className="w-6 h-6 text-secondary group-hover:text-primary transition-all duration-300"
                />
              </button>
            </div>
            <div className="border border-minimal py-2 px-3 rounded-xl bg-surface-0 hover:bg-primary-500 group transition-all duration-300">
              <div className="flex items-center gap-4">
                <div className="flex flex-col gap-1 w-full">
                  <p className="text-secondary text-xs transition-all duration-300 group-hover:text-white">
                    Available Funds
                  </p>
                  <div className="flex items-center gap-2">
                    <p className="text-primary text-default lg:text-lg font-bold transition-all duration-300 group-hover:text-white">
                      200.00
                    </p>
                    <p className="text-secondary text-xs font-semibold transition-all duration-300 group-hover:text-white">
                      USDT
                    </p>
                  </div>
                </div>
                <button className="flex items-center justify-center p-2 border border-minimal rounded-sm cursor-pointer transition-all duration-300 bg-surface-0 hover:bg-surface-2">
                  <Icon
                    icon="tabler:send"
                    className="w-4.5 h-4.5 text-primary-500 dark:text-white"
                  />
                </button>
              </div>
            </div>
            <ul className="flex flex-col gap-1 flex-1/2 overflow-y-auto">
              <li>
                <NavLink
                  to="/"
                  className={({ isActive }) =>
                    `p-3 flex items-center gap-3 rounded-full hover:bg-black/[0.06] transition-all duration-300 ${
                      isActive
                        ? "bg-black/[0.02] dark:bg-white/[0.06]"
                        : "bg-surface-0"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <Icon
                        icon="lucide-lab:home"
                        className={`min-w-5 min-h-5 max-w-5 max-h-5 ${
                          isActive ? "text-primary" : "text-secondary"
                        }`}
                      />
                      <span
                        className={`text-base font-medium w-full ${
                          isActive ? "text-primary" : "text-secondary"
                        }`}
                      >
                        Dashboard
                      </span>
                    </>
                  )}
                </NavLink>
              </li>
              <li>
                <Accordion
                  id="accordionAssets"
                  title="Assets"
                  icon="basil:wallet-outline"
                  className="p-3"
                  isOpenDefault={isAnySubMenuActiveTrx}
                >
                  <ul className="flex flex-col gap-1 mt-4">
                    {subMenuAssets.map((item, index) => (
                      <li key={index}>
                        <NavLink
                          to={item.to}
                          className={({ isActive }) =>
                            `p-3 flex items-center gap-3 rounded-full hover:bg-black/[0.06] transition-all duration-300 ${
                              isActive
                                ? "bg-black/[0.02] dark:bg-white/[0.06]"
                                : "bg-surface-0"
                            }`
                          }
                        >
                          {({ isActive }) => (
                            <>
                              <span
                                className={`text-base font-medium w-full ml-5 ${
                                  isActive ? "text-primary" : "text-secondary"
                                }`}
                              >
                                {item.label}
                              </span>
                            </>
                          )}
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                </Accordion>
              </li>
              <li>
                <Accordion
                  id="accordion1"
                  title="Transactions"
                  icon="lucide:arrow-down-up"
                  className="p-3"
                  isOpenDefault={isAnySubMenuActiveTrx}
                >
                  <ul className="flex flex-col gap-1 mt-4">
                    {subMenuTransactions.map((item, index) => (
                      <li key={index}>
                        <NavLink
                          to={item.to}
                          className={({ isActive }) =>
                            `p-3 flex items-center gap-3 rounded-full hover:bg-black/[0.06] transition-all duration-300 ${
                              isActive
                                ? "bg-black/[0.02] dark:bg-white/[0.06]"
                                : "bg-surface-0"
                            }`
                          }
                        >
                          {({ isActive }) => (
                            <>
                              <span
                                className={`text-base font-medium w-full ml-5 ${
                                  isActive ? "text-primary" : "text-secondary"
                                }`}
                              >
                                {item.label}
                              </span>
                            </>
                          )}
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                </Accordion>
              </li>
              <li>
                <Accordion
                  id="accordion2"
                  title="Account Settings"
                  icon="material-symbols:settings-account-box-rounded"
                  className="p-3"
                  isOpenDefault={isAnySubMenuActiveAccount}
                >
                  <ul className="flex flex-col gap-1 mt-4">
                    {subMenuAccountSettings.map((item, index) => (
                      <li key={index}>
                        <NavLink
                          to={item.to}
                          className={({ isActive }) =>
                            `p-3 flex items-center gap-3 rounded-full hover:bg-black/[0.06] transition-all duration-300 ${
                              isActive
                                ? "bg-black/[0.02] dark:bg-white/[0.06]"
                                : "bg-surface-0"
                            }`
                          }
                        >
                          {({ isActive }) => (
                            <>
                              <span
                                className={`text-base font-medium w-full ml-5 ${
                                  isActive ? "text-primary" : "text-secondary"
                                }`}
                              >
                                {item.label}
                              </span>
                            </>
                          )}
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                </Accordion>
              </li>
              <li>
                <Accordion
                  id="accordion3"
                  title="Resources"
                  icon="tabler:file-text-filled"
                  className="p-3"
                >
                  <ul className="flex flex-col gap-1 mt-4">
                    {subMenuResources.map((item, index) => (
                      <li key={index}>
                        <Link
                          to={item.to}
                          className="p-3 flex items-center gap-3 rounded-full bg-surface-0 hover:bg-black/[0.06] transition-all duration-300"
                        >
                          <span className="text-base font-semibold text-secondary w-full ml-5">
                            {item.label}
                          </span>
                          <Icon
                            icon="tabler:external-link"
                            className="text-secondary min-w-4.5 max-w-4.5 min-h-4.5 max-h-4.5"
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </Accordion>
              </li>
              <li>
                <NavLink
                  to="/contact"
                  className={({ isActive }) =>
                    `p-3 flex items-center gap-3 rounded-full hover:bg-black/[0.06] transition-all duration-300 ${
                      isActive
                        ? "bg-black/[0.02] dark:bg-white/[0.06]"
                        : "bg-surface-0"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <Icon
                        icon="mynaui:telephone-solid"
                        className={`min-w-5 min-h-5 max-w-5 max-h-5 ${
                          isActive ? "text-primary" : "text-secondary"
                        }`}
                      />
                      <span
                        className={`text-base font-medium w-full ${
                          isActive ? "text-primary" : "text-secondary"
                        }`}
                      >
                        Contact Us
                      </span>
                    </>
                  )}
                </NavLink>
              </li>
              <li className="flex justify-between items-center p-3">
                <div className="gap-3 flex items-center w-full">
                  <Icon
                    icon={isDark ? "tabler:sun" : "tabler:moon-stars"}
                    className="w-5 h-5 text-secondary"
                  />
                  <p className="text-base font-medium text-secondary">
                    {isDark ? "Light Mode" : "Dark Mode"}
                  </p>
                </div>
                <Switch
                  id="dark-mode"
                  checked={isDark}
                  onCheckedChange={() => setIsDark(!isDark)}
                />
              </li>
              <li>
                <NavLink
                  to="/sign-in"
                  className={({ isActive }) =>
                    `p-3 flex items-center gap-3 rounded-full hover:bg-black/[0.06] transition-all duration-300 ${
                      isActive
                        ? "bg-black/[0.02] dark:bg-white/[0.06]"
                        : "bg-surface-0"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <Icon
                        icon="tabler:mood-smile"
                        className={`min-w-5 min-h-5 max-w-5 max-h-5 ${
                          isActive ? "text-primary" : "text-secondary"
                        }`}
                      />
                      <span
                        className={`text-base font-medium w-full ${
                          isActive ? "text-primary" : "text-secondary"
                        }`}
                      >
                        Sign In
                      </span>
                    </>
                  )}
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/sign-up"
                  className={({ isActive }) =>
                    `p-3 flex items-center gap-3 rounded-full hover:bg-black/[0.06] transition-all duration-300 ${
                      isActive
                        ? "bg-black/[0.02] dark:bg-white/[0.06]"
                        : "bg-surface-0"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <Icon
                        icon="tabler:mood-smile"
                        className={`min-w-5 min-h-5 max-w-5 max-h-5 ${
                          isActive ? "text-primary" : "text-secondary"
                        }`}
                      />
                      <span
                        className={`text-base font-medium w-full ${
                          isActive ? "text-primary" : "text-secondary"
                        }`}
                      >
                        Sign Up
                      </span>
                    </>
                  )}
                </NavLink>
              </li>
            </ul>
            <div className="flex flex-col gap-6">
              <Button
                title="Start a Transaction"
                className="w-full"
                onClick={handleClickTransaction}
              />
              <div className="flex items-center gap-3 border border-minimal rounded-xl p-3 cursor-pointer">
                <img src={user} alt="User" className="user-drag-none" />
                <span className="w-full font-semibold text-base text-secondary">
                  John Doe
                </span>
                <Icon
                  icon="tabler:chevron-right"
                  className="text-secondary min-w-4.5 max-w-4.5 min-h-4.5 max-h-4.5"
                />
              </div>
            </div>
          </div>

          {/* Content */}
          <Outlet />
        </div>
      </div>
    </ThemeProvider>
  );
};

export default Layout;
