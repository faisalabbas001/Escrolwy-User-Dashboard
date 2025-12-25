import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import Button from "../components/Button";
import Input from "../components/Input";
import Dropdown from "../components/Dropdown";
import Stepper from "../components/Stepper";
import { Tabs, Tab } from "../components/Tabs";
// import { Popover, PopoverTrigger, PopoverContent } from "../components/Popover";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";
import imgStep1 from "../assets/icons/simple-step-1.svg";
import imgStep2 from "../assets/icons/simple-step-2.svg";
import imgStep3 from "../assets/icons/simple-step-3.svg";
import imgStep4 from "../assets/icons/simple-step-4.svg";
import imgStep5 from "../assets/icons/simple-step-5.svg";
import mapLogoFinal from "../assets/icons/map-logo-final.svg";
import notification from "../assets/icons/notifications.svg";
import settings from "../assets/icons/settings.svg";
import faqBorder from "../assets/icons/question-border.svg";
import currencyUsd from "../assets/icons/currency/usd.svg";
import currencyTether from "../assets/icons/currency/tether.svg";
import currencyUsdc from "../assets/icons/currency/usdc.svg";
// import currencyDoge from "../assets/icons/currency/doge.svg";
// import currencySolana from "../assets/icons/currency/solana.svg";
// import successIcon from "../assets/icons/successIcon.svg";
import infoIcon from "../assets/icons/info-icon.svg";
import bgCard from "../assets/icons/bg-card-hover.svg";
import iconSuccess from "../assets/icons/successIcon.svg";
import {
  Dialog,
  DialogContent,
  // DialogTrigger,
  DialogTitle,
  DialogFooter,
  // DialogHeader,
} from "@/components/ui/dialog";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

// Stepper
import iconSearch from "../assets/icons/stepper/search.svg";
import iconTruck from "../assets/icons/stepper/truck.svg";
import iconPayment from "../assets/icons/stepper/payment.svg";
import iconDarkSearch from "../assets/icons/stepper/search-dark.svg";
import iconDarkTruck from "../assets/icons/stepper/truck-dark.svg";
import iconDarkPayment from "../assets/icons/stepper/payment-dark.svg";
import qrCode from "../assets/icons/qr-code.svg";
import defaultCheckCompleted from "../assets/icons/stepper/check-complete.svg";

import useMediaQuery from "../lib/useMediaQuery";

const dataButtonAction = [
  {
    label: "Deposit",
    icon: "tabler:arrow-up",
  },
  {
    label: "Withdraw",
    icon: "tabler:arrow-down",
  },
  {
    label: "Transfer",
    icon: "lucide:arrow-down-up",
  },
];

// Dummy data Get Started
const getStarted = [
  {
    time: "1 minute",
    img: imgStep1,
    title: "Start your Transaction Now",
    description: "Buyer, seller or broker start a transaction",
    to: "https://escrowly-darkmode.vercel.app/transaction/start-transaction",
  },
  {
    time: "2 minute",
    img: imgStep4,
    title: "Update your Payment Methods",
    description: "Add, edit, or link your crypto wallet securely",
    to: "https://escrowly-darkmode.vercel.app/account/account-payment-method",
  },
  {
    time: "2 minute",
    img: imgStep3,
    title: "Awaiting Your Authorization",
    description: "Agreements and payments in progress",
    to: "https://escrowly-darkmode.vercel.app/transaction/transaction-all",
  },
  {
    time: "3 minute",
    img: imgStep2,
    title: "Update your Account Details",
    description: "Manage your business and personal info",
    to: "https://escrowly-darkmode.vercel.app/account/account-info",
  },
  {
    time: "7 minute",
    img: imgStep5,
    title: "Connect Your Website in Minutes",
    description: "Quickly connect your site in a few clicks",
    to: "https://escrowly.com/connect",
  },
];

const dataBalance = [
  {
    img: currencyTether,
    nominal: "199.230000",
    title: "Tether",
  },
  {
    img: currencyUsdc,
    nominal: "0.00220000",
    title: "USDC",
  },
];

const dataAsset = [
  {
    id: 1,
    label: "USDT Tether USD",
    img: currencyTether,
  },
  {
    id: 2,
    label: "USDC",
    img: currencyUsdc,
  },
];

// const dataAddress = [
//   {
//     id: 1,
//     label: "TP1CNSjCbi1jJ9Bvwqqg5pTpCvUcsom24F",
//   },
//   {
//     id: 2,
//     label: "TP1CNSjCbi1jJ9Bvwqqg5pTpCvUcsom42q",
//   },
//   {
//     id: 3,
//     label: "TP1CNSjCbi1jJ9Bvwqqg5pTpCvUcsom12p",
//   },
// ];

const dataNotif = [
  {
    title: "Login attempt from new device",
    icon: "hugeicons:square-lock-check-02",
    date: "04 Apr 2025",
    time: "10:09 PM",
    desc: "The system has detected that your account is logged in from a new device. Device: Escrowly V (Apple, iPhone, iOS) Time: 4/4/2025, 3:09:32 PM (UTC) IP: Kuala Lumpur, Malaysia. If the login is",
  },
  {
    title: "Agreement",
    icon: "tabler:file-text",
    date: "04 Apr 2025",
    time: "10:09 PM",
    desc: "The system has detected that your account is logged in from a new device. Device: Escrowly V (Apple, iPhone, iOS) Time: 4/4/2025, 3:09:32 PM (UTC) IP: Kuala Lumpur, Malaysia. If the login is",
  },
];

const dataListPayment = [
  {
    img: currencyTether,
    title: "USDT Tether USD",
    coin: "TRC20",
    token: "TP1CNSjCbi1jJ9Bvwqqg5pTpCvUcsTRC20",
  },
  {
    img: currencyUsdc,
    title: "USDC",
    coin: "ERC20",
    token: "TP1CNSjCbi1jJ9Bvwqqg5pTpCvUcsERC20",
  },
];

const stepsDeposit = [
  { title: "Select Asset" },
  { title: "Select Network" },
  { title: "Deposit Address" },
];

const stepsWithdraw = [
  { title: "Select Asset" },
  { title: "Withdraw to" },
  { title: "Withdraw Amount" },
];

const dataNetwork = [
  {
    id: 1,
    label: "TRX Tron (TRC20)",
  },
  {
    id: 2,
    label: "TRX Tron (TRC21)",
  },
  {
    id: 3,
    label: "TRX Tron (TRC22)",
  },
];

const Home = () => {
  // Stepper
  const [currentStep, setCurrentStep] = useState(0);

  const { theme } = useTheme();
  const steps = [
    {
      title: "Agreement",
      subtitle: "Finalize Agreement",
    },
    {
      title: "Payment",
      subtitle: "Finalize Your Transaction",
      icon: theme === "dark" ? iconDarkPayment : iconPayment,
    },
    {
      title: "Delivery",
      subtitle: "Finalizing Delivery Details",
      icon: theme === "dark" ? iconDarkTruck : iconTruck,
    },
    {
      title: "Inspection",
      subtitle: "Verify & Approve Delivery",
      icon: theme === "dark" ? iconDarkSearch : iconSearch,
    },
  ];

  const maxAmount = 200;
  const [amount, setAmount] = useState("");

  // const [animate, setAnimate] = useState(false);

  // const [isSecondDialogOpen, setIsSecondDialogOpen] = useState(false);

  const isMobile = useMediaQuery("(max-width: 64rem)");

  const [viewMoreIndex, setViewMoreIndex] = useState([false, false]);

  // State to control Withdraw modal visibility
  const [isWithdrawOpen, setIsWithdrawOpen] = useState(false);

  // State to control Deposit modal visibility
  const [isDepositOpen, setIsDepositOpen] = useState(false);

  // State to control Transfer modal visibility
  const [isTransferOpen, setIsTransferOpen] = useState(false);

  // State to control Change Wallet modal visibility
  const [isChangeWallet, setIsChangeWallet] = useState(false);

  // State to control Withdrawal Address modal visibility
  const [isWithdrawalAddress, setIsWithdrawalAddress] = useState(false);

  // State to control Add Withdrawal Address modal visibility
  const [isAddWithdrawalAddress, setIsAddWithdrawalAddress] = useState(false);

  // State to control Withdrawal Success modal visibility
  const [isWithdrawalSuccess, setIsWithdrawalSuccess] = useState(false);

  // State for current wallet type (mainWallet or escrowWallet)
  const [walletType, setWalletType] = useState("mainWallet");

  // State for user type (email, phone or escrowId)
  const [userType, setUserType] = useState("email");

  // State to control list visibility
  const [showList, setShowList] = useState(false);

  // State to control tooltip
  const [openTooltipDisplay, setOpenTooltipDisplay] = useState(false);

  const toggleViewMore = (index) => {
    const updated = [...viewMoreIndex];
    updated[index] = !updated[index];
    setViewMoreIndex(updated);
  };

  // const [dataNetwork, setDataNetwork] = useState([
  //   { label: "Tron (TRC20)", active: true },
  //   { label: "Ethereum (ERC-20)", active: false },
  //   { label: "Solana (SPL)", active: false },
  //   { label: "Polygon (MATIC)", active: false },
  // ]);

  const handleMaxClick = () => {
    setAmount(maxAmount);
  };

  const handleChange = (e) => {
    let value = parseFloat(e.target.value);
    if (isNaN(value)) value = "";
    else if (value > maxAmount) value = maxAmount;

    setAmount(value);
  };

  // const handleNetwork = (index) => {
  //   setDataNetwork((prev) =>
  //     prev.map((item, i) => ({ ...item, active: i === index }))
  //   );
  // };

  // const handleConfirmClick = () => {
  //   setIsFirstDialogOpen(false);
  //   setTimeout(() => {
  //     setIsSecondDialogOpen(true);
  //   }, 200);
  // };

  // useEffect(() => {
  //   if (isSecondDialogOpen) {
  //     const timer = setTimeout(() => {
  //       setAnimate(true);
  //     }, 0);
  //     return () => clearTimeout(timer);
  //   }
  // }, [isSecondDialogOpen]);

  // Handle action button click based on label (Withdraw, Deposit & Transfer)
  const handleClick = (label) => {
    switch (label) {
      case "Withdraw":
        setIsWithdrawOpen(true);
        break;
      case "Deposit":
        setIsDepositOpen(true);
        break;
      case "Transfer":
        setIsTransferOpen(true);
        break;
      default:
        break;
    }
  };

  // State to store country code
  const [dataCountry, setDataCountry] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState(null);
  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const response = await fetch("https://restcountries.com/v3.1/all");
        const result = await response.json();

        const mappedData = result.map((item, index) => ({
          id: index + 1,
          label: item.idd?.root
            ? item.idd.root + (item.idd.suffixes ? item.idd.suffixes[0] : "")
            : "-",
          img: item.flags?.svg,
        }));

        setDataCountry(mappedData);

        const defaultCountry = mappedData.find((item) => item.label === "+60");
        setSelectedCountry(defaultCountry);
      } catch (error) {
        console.log("Failed fetching countries", error);
      }
    };

    fetchCountries();
  }, []);

  // Address Book
  const [selectedToken, setSelectedToken] = useState("");
  return (
    <div className="p-4 lg:px-8 h-full w-full overflow-y-auto">
      <div className="flex flex-wrap-reverse gap-2.5 sm:flex-nowrap items-center">
        <div className="relative w-full">
          <div className="absolute inset-y-0 left-0 flex items-center pl-5">
            <Icon
              icon="iconamoon:search-thin"
              className="w-4 h-4 text-primary"
            />
          </div>
          <input
            type="text"
            className="w-full lg:max-w-1/2 pl-11 border border-minimal rounded-lg py-2.5 px-5 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all duration-300 text-dark-blue-60 text-sm"
            placeholder="Search"
          />
        </div>
        <div className="flex gap-2.5 items-center w-full justify-end">
          {/* Faq */}
          <div className="p-2.5 cursor-pointer">
            <img src={faqBorder} alt="FAQ" className="w-5 h-5" />
          </div>

          {/* Notification */}
          <Popover>
            <PopoverTrigger>
              <div className="p-2.5 cursor-pointer">
                <img
                  src={notification}
                  alt="Notification"
                  className="w-5 h-5"
                />
              </div>
            </PopoverTrigger>
            <PopoverContent className="w-80 md:w-94" align="end">
              <div className="bg-surface-0 min-w-2xs border border-minimal rounded-xl p-3 flex flex-col gap-4 drop-shadow-(--drop-shadow-black) max-h-125 overflow-auto">
                <span className="font-bold text-secondary uppercase text-xs">
                  Notifications
                </span>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex gap-3 flex-wrap items-center">
                    <button className="py-1 px-4 bg-surface-1 border border-minimal rounded-sm text-secondary text-sm font-semibold cursor-pointer">
                      Mark all as read
                    </button>
                    <button className="py-1 px-4 bg-surface-1 border border-minimal rounded-sm text-secondary text-sm font-semibold cursor-pointer">
                      Clear All
                    </button>
                  </div>
                  <Icon
                    icon="fluent:filter-24-filled"
                    className="w-6 h-6 text-secondary cursor-pointer"
                  />
                </div>
                <div className="flex flex-col gap-4">
                  {dataNotif.map((item, index) => (
                    <div
                      key={index}
                      className="flex p-3 bg-surface-1 border border-minimal rounded-xl gap-2"
                    >
                      <Icon
                        icon={item.icon}
                        className="min-w-6 min-h-6 text-primary-500"
                      />
                      <div className="flex flex-col gap-2">
                        <p className="text-sm font-medium text-primary">
                          {item.title}
                        </p>
                        <p className="text-sm text-secondary">
                          {item.date} | {item.time}
                        </p>
                        <p
                          className={`${
                            !viewMoreIndex[index] ? "line-clamp-2" : ""
                          } text-sm text-primary`}
                        >
                          {item.desc}
                        </p>
                        <span
                          className="flex items-center justify-center gap-1 cursor-pointer"
                          onClick={() => toggleViewMore(index)}
                        >
                          <p className="text-secondary text-xs">
                            {viewMoreIndex[index] ? "View less" : "View more"}
                          </p>
                          <Icon
                            icon="tabler:chevron-down"
                            width="14"
                            height="14"
                            className={`text-secondary transform transition-transform duration-300 ${
                              viewMoreIndex[index] ? "rotate-180" : ""
                            }`}
                          />
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </PopoverContent>
          </Popover>

          {/* Settings */}
          <div className="p-2.5 cursor-pointer">
            <img src={settings} alt="Settings" className="w-5 h-5" />
          </div>

          {/* Start Transaction */}
          <Popover>
            <PopoverTrigger>
              <div className="p-2.5">
                <Icon
                  icon="tabler:circle-plus-filled"
                  className="w-5 h-5 text-primary-500 cursor-pointer"
                />
              </div>
            </PopoverTrigger>
            <PopoverContent align="end">
              <div className="bg-surface-1 min-w-2xs border border-minimal rounded-xl p-3 flex flex-col gap-2 drop-shadow-(--drop-shadow-black)">
                <span className="font-bold text-secondary uppercase text-xs">
                  TRANSACTIONS
                </span>
                <Link
                  to="/transaction/start-transaction"
                  className="py-3 px-4 bg-surface-0 rounded-xl text-primary text-sm"
                >
                  Start a Transaction
                </Link>
              </div>
            </PopoverContent>
          </Popover>
        </div>
      </div>
      <div className="flex justify-between items-center">
        <div className="flex flex-col gap-2">
          {isMobile ? (
            <h1 className="text-primary font-medium text-2xl mt-6 lg:mt-0">
              Escrowly Pay Center
            </h1>
          ) : (
            <h1 className="text-primary font-medium text-4xl mt-6 lg:mt-0">
              Your Escrowly Pay Center is ready <br /> for secure transactions
            </h1>
          )}
          <p className="text-dark-blue-60 text-sm lg:text-default">
            Send and receive money securely with ease
          </p>
        </div>
        <img
          src={mapLogoFinal}
          alt="Your Escrowly Pay Center is ready for secure transactions"
          className="user-drag-none hidden lg:block"
        />
      </div>
      <div className="flex flex-col gap-3 mt-9">
        <span className="text-blue-100">Money</span>
        <div className="border border-minimal p-4 rounded-xl bg-surface-0 w-full max-w-142.5">
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <p className="text-secondary text-sm">Escrowly Balance</p>
              <div className="flex flex-col">
                <p className="font-bold text-primary text-xl lg:text-2xl">
                  $200.00 USD
                </p>
                <p className="text-primary text-sm">Available</p>
              </div>
            </div>
            <div className="flex gap-3 flex-wrap">
              {dataBalance.map((item, index) => (
                <div
                  key={index}
                  className="flex gap-2 py-1 px-2 rounded-full bg-surface-1 w-fit"
                >
                  <img src={item.img} alt={item.title} className="w-5 h-5" />
                  <p className="text-secondary text-sm">{item.nominal}</p>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-4 flex-wrap">
              {dataButtonAction.map((item, index) => (
                <button
                  key={index}
                  className="bg-surface-0 rounded-full py-2 px-3 border border-minimal dark:text-primary-300 text-primary-500 flex gap-2 items-center cursor-pointer text-sm font-medium"
                  onClick={() => handleClick(item.label)}
                >
                  <Icon icon={item.icon} className="w-4 h-4 " />
                  <p>{item.label}</p>
                </button>
              ))}
            </div>
            {/* Flow Instant Withdraw */}
            {/* <Dialog
              open={isFirstDialogOpen}
              onOpenChange={setIsFirstDialogOpen}
            >
              <DialogTrigger asChild>
                <button
                  className="bg-primary-500 text-white flex rounded-lg h-10 pl-4 pr-3 items-center gap-6 relative group cursor-pointer w-fit"
                  onClick={() => setIsFirstDialogOpen(true)}
                >
                  <span className="z-2 text-sm lg:text-default font-medium">
                    Instant Withdrawal
                  </span>
                  <Icon icon="tabler:arrow-right" className="w-4 h-4 z-2" />
                  <div className="w-9 h-9 bg-primary-800 absolute right-0.5 z-1 rounded-lg transition-all duration-500 group-hover:w-[calc(100%-4px)]" />
                </button>
              </DialogTrigger>
              <DialogContent
                 
                className="p-0 gap-0 sm:max-w-150"
              >
                <DialogTitle className="p-6 border-b border-b-minimal">
                  <div className="flex flex-col gap-2">
                    <p className="text-primary font-bold text-xl">
                      Withdraw Funds
                    </p>
                    <p className="text-secondary font-normal text-base">
                      Move Your Funds Quickly & Safely
                    </p>
                  </div>
                </DialogTitle>
                <div className="p-4 lg:p-6">
                  <div className="flex flex-col gap-4 lg:gap-6">
                    <div className="flex flex-col gap-2">
                      <p className="text-sm text-primary">Available Funds</p>
                      <p className="font-bold text-primary text-xl lg:text-2xl">
                        ${maxAmount}.00 USD
                      </p>
                    </div>
                    <div className="flex flex-col gap-2 w-full">
                      <label className="font-medium text-sm text-primary">
                        Asset
                      </label>
                      <Dropdown users={dataAsset} placeholder="Select Asset" />
                    </div>
                    <div className="flex flex-col gap-2 w-full">
                      <label className="font-medium text-sm text-primary">
                        Network
                      </label>
                      <div className="flex gap-3 flex-wrap">
                        {dataNetwork.map((item, index) => (
                          <div
                            key={index}
                            onClick={() => handleNetwork(index)}
                            className={`p-2 rounded-xl border font-semibold cursor-pointer transition-all duration-300 text-sm ${
                              item.active == true
                                ? "bg-primary-0 text-primary-500 border-primary-500"
                                : "border-minimal bg-surface-0 text-secondary"
                            }`}
                          >
                            {item.label}
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="flex flex-col gap-2 w-full">
                      <label className="font-medium text-sm text-primary">
                        Address
                      </label>
                      <Dropdown users={dataAddress} placeholder="Select" />
                    </div>
                    <div className="flex flex-col gap-2 w-full">
                      <label className="font-medium text-sm text-primary">
                        Amount
                      </label>
                      <div className="flex gap-0.5 rounded-xl bg-surface-0 border border-minimal relative">
                        <span
                          className="absolute text-sm font-bold text-primary-500 top-1/2 transform -translate-y-1/2 right-22.5 cursor-pointer hover:text-primary-700"
                          onClick={handleMaxClick}
                        >
                          Max
                        </span>
                        <input
                          type="number"
                          placeholder="$0.00"
                          className="w-full rounded-tl-xl rounded-bl-xl bg-surface-0 py-3 px-4 pr-15.5 outline outline-transparent focus:ring-2 focus:ring-primary-500 border-r border-r-minimal transition-all duration-300 text-sm"
                          value={amount}
                          onChange={handleChange}
                        />
                        <div className="flex items-center px-4 bg-surface-0 select-none rounded-tr-xl rounded-br-xl text-secondary text-sm">
                          USDT
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <DialogFooter className="p-4 lg:p-6 border-t border-t-minimal">
                  <div className="flex gap-3 w-full">
                    <Button
                      title="Cancel"
                      variant="outline"
                      className="w-full"
                      onClick={() => setIsFirstDialogOpen(false)}
                    />
                    <Button
                      title="Instant Transfer"
                      className="w-full"
                      onClick={handleConfirmClick}
                    />
                  </div>
                </DialogFooter>
              </DialogContent>
            </Dialog>

            <Dialog
              open={isSecondDialogOpen}
              onOpenChange={setIsSecondDialogOpen}
            >
              <DialogContent className="text-center">
                <DialogHeader>
                  <img
                    src={successIcon}
                    alt="Inquiry Submitted Successfully!"
                    className={`mx-auto transition-transform duration-800 ${
                      animate ? "scale-x-100" : "scale-x-[-1]"
                    }`}
                  />
                </DialogHeader>
                <DialogTitle className="text-primary font-bold text-xl">
                  Congratulations! Transfer Successful
                </DialogTitle>
                <div className="flex flex-col gap-4">
                  <p className="text-secondary text-sm">
                    Your funds have been transferred secure and successfully
                  </p>
                  <div className="border border-minimal rounded-xl p-4">
                    <div className="flex flex-col gap-4">
                      <div className="flex justify-between items-center flex-wrap lg:flex-nowrap gap-y-1">
                        <p className="text-secondary text-sm w-full lg:w-fit text-left">
                          Order/Invoice Reference
                        </p>
                        <p className="text-primary font-medium text-sm">
                          INV-2025-00123
                        </p>
                      </div>
                      <div className="flex justify-between items-center flex-wrap lg:flex-nowrap gap-y-1">
                        <p className="text-secondary text-sm w-full lg:w-fit text-left">
                          Amount Received
                        </p>
                        <p className="text-primary font-medium text-sm">
                          0,01558919 ETH
                        </p>
                      </div>
                      <div className="flex justify-between items-center flex-wrap lg:flex-nowrap gap-y-1">
                        <p className="text-secondary text-sm w-full lg:w-fit text-left">
                          Payment Method
                        </p>
                        <div className="flex gap-2 items-center">
                          <p className="text-primary font-medium text-sm">
                            USDT Tether USD
                          </p>
                          <img
                            src={currencyTether}
                            alt="Transaction ID"
                            className="w-4.5 h-4.5"
                          />
                        </div>
                      </div>
                      <div className="flex justify-between items-center flex-wrap lg:flex-nowrap gap-y-1">
                        <p className="text-secondary text-sm w-full lg:w-fit text-left">
                          Transaction ID
                        </p>
                        <div className="flex gap-2 items-center cursor-pointer">
                          <p className="text-primary font-medium text-sm wrap-anywhere">
                            CPCA3WYLBXW0XXXVLST8C0WTF9
                          </p>
                          <div className="min-w-6 min-h-6 bg-surface-0 rounded-sm hover:bg-surface-1 flex items-center justify-center transition-all duration-300">
                            <Icon icon="tabler:copy" className="text-primary" />
                          </div>
                        </div>
                      </div>
                      <div className="flex justify-between items-center flex-wrap lg:flex-nowrap gap-y-1">
                        <p className="text-secondary text-sm w-full lg:w-fit text-left">
                          Confirmation Count
                        </p>
                        <p className="text-primary font-medium text-sm">
                          Your payment has received 2/2 confirmations.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </DialogContent>
            </Dialog> */}
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-3 mt-12">
        <span className="text-blue-100">Get Started in Simple Steps</span>
        <div className="flex gap-4 overflow-x-auto no-scrollbar">
          {getStarted.map((item, index) => (
            <Link
              key={index}
              className="group overflow-hidden min-w-77.5 md:min-w-63 xl:min-w-auto flex-1"
              to={item.to}
            >
              <div className="relative bg-surface-0 overflow-hidden h-full w-full rounded-lg">
                <div className="border h-full border-minimal p-4 flex flex-col gap-4 rounded-lg w-full z-10 relative">
                  <span className="text-sm text-dark-blue-60">{item.time}</span>
                  <div className="w-18 h-18 flex items-center justify-center p-1 rounded-full border-rotate">
                    <div className="flex items-center justify-center w-full h-full border border-primary-500 p-4 rounded-full transition-all duration-300 bg-surface-0 group-hover:bg-primary-100/35 dark:group-hover:bg-surface-2">
                      <img
                        src={item.img}
                        alt={item.title}
                        className="w-full h-full user-drag-none"
                      />
                    </div>
                  </div>
                  <hr className="border-minimal" />
                  <div className="flex items-center gap-2">
                    <div className="flex flex-col gap-2 w-full">
                      <h6 className="text-primary text-lg tracking-[-0.72px;] leading-[27.2px] font-light">
                        {item.title}
                      </h6>
                      <p className="text-dark-blue-60 text-sm">
                        {item.description}
                      </p>
                    </div>
                    <Icon
                      icon="tabler:chevron-right"
                      className="text-primary-500 dark:text-white min-w-4 min-h-4 transition-all duration-300 opacity-0 group-hover:opacity-100"
                    />
                  </div>
                </div>
                <img
                  src={bgCard}
                  alt="Get Started in Simple Steps"
                  className="absolute top-0 right-0 transition-all duration-300 opacity-0 group-hover:opacity-100 rounded-tr-[10px] w-auto h-auto md:w-25 md:h-32.5 dark:invert-[1]"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-3 mt-12">
        <span className="text-blue-100">Ongoing Transactions</span>
        <div className="border border-minimal p-4 rounded-xl bg-surface-0">
          <div className="flex flex-col gap-2">
            <div className="flex items-start gap-2.5">
              <img src={currencyUsd} alt="Transaction" className="w-8 h-8" />
              <div className="flex flex-col gap-1">
                <p className="text-secondary text-sm">Transaction</p>
                <p className="font-bold text-primary text-2xl">
                  $1900
                  <span className="text-base text-secondary font-medium">
                    ,00
                  </span>{" "}
                  USD
                </p>
                <div className="flex gap-2 py-1 px-2 rounded-full bg-surface-1">
                  <img src={currencyTether} alt="Tether" className="w-5 h-5" />
                  <p className="text-secondary text-sm">
                    1 USDT = 1.0000 USD, As of today
                  </p>
                </div>
              </div>
            </div>
            <Stepper steps={steps} orientation="horizontal" activeStep={1} />
          </div>
        </div>
      </div>

      {/* Popup Withdraw */}
      <Dialog open={isWithdrawOpen} onOpenChange={setIsWithdrawOpen}>
        <DialogContent className="p-0 gap-0 sm:max-w-150 max-w-full top-auto -translate-y-full sm:top-1/2 sm:-translate-y-1/2 rounded-bl-none rounded-br-none border-0 sm:border sm:rounded-xl max-h-dvh overflow-y-auto">
          <DialogTitle className="p-6 border-b border-b-minimal">
            <div className="flex flex-col gap-2">
              <p className="text-primary font-bold text-xl">Withdraw</p>
              <p className="text-secondary font-normal text-base">
                Select network and enter address to withdraw.
              </p>
            </div>
          </DialogTitle>
          <div className="p-4 lg:p-6 md:max-h-full">
            <div className="flex flex-col gap-4 lg:gap-6">
              <div className="hidden sm:flex flex-col">
                {stepsWithdraw.map((step, index) => {
                  const isCompleted = index < currentStep;
                  const isActive = index === currentStep;

                  return (
                    <div
                      key={index}
                      className={`relative flex gap-4 last:pb-0 ${
                        isCompleted || isActive ? "pb-6" : "pb-12"
                      }`}
                    >
                      <div className="flex flex-col items-center">
                        <button
                          onClick={() => setCurrentStep(index)}
                          className="z-10 transition-all duration-300 cursor-pointer"
                        >
                          {isCompleted ? (
                            <img
                              src={defaultCheckCompleted}
                              className="min-w-8 h-8 invert-[25%] brightness-[2]"
                            />
                          ) : (
                            <div
                              className={`w-8 h-8 flex items-center justify-center border-4 rounded-full text-xs font-semibold transition-all duration-300 dark:bg-white ${
                                isActive
                                  ? "border-primary-500 text-primary-500"
                                  : "border-grey-50 text-secondary"
                              } text-sm font-medium`}
                            >
                              {index + 1}
                            </div>
                          )}
                        </button>
                      </div>

                      {index !== stepsWithdraw.length - 1 && (
                        <div className="absolute top-10 left-4 transform -translate-x-1/2 w-1 rounded-full bg-grey-50 h-[calc(100%_-_48px)] transition-all duration-300">
                          {(isCompleted || isActive) && (
                            <div className="absolute top-0 left-0 w-1 rounded-full h-full bg-primary-500 transition-all duration-300" />
                          )}
                        </div>
                      )}

                      <div className="w-full">
                        <h3
                          className={`text-sm font-semibold transition-all duration-300 ${
                            isCompleted || isActive
                              ? "text-primary"
                              : "text-secondary"
                          }`}
                        >
                          {step.title}
                        </h3>

                        {/* Select Asset */}
                        {(isCompleted || isActive) && index === 0 && (
                          <Dropdown
                            users={dataAsset}
                            placeholder="Select Asset"
                            className="mt-3"
                          />
                        )}

                        {/* Withdraw to */}
                        {(isCompleted || isActive) && index === 1 && (
                          <div className="mt-3">
                            <Tabs>
                              <Tab title="Address" className="lg:text-sm">
                                <div className="flex flex-col gap-3">
                                  <div className="flex flex-col gap-2 w-full">
                                    <label className="font-medium text-sm text-primary">
                                      Address
                                    </label>
                                    <div
                                      className="py-3 px-4 border border-minimal rounded-xl flex cursor-pointer"
                                      onClick={() =>
                                        setIsWithdrawalAddress(true)
                                      }
                                    >
                                      <p
                                        className={`text-sm w-full ${
                                          selectedToken
                                            ? "text-primary"
                                            : "text-secondary"
                                        }`}
                                      >
                                        {selectedToken || "Select Address"}
                                      </p>
                                      <Icon
                                        icon="tabler:address-book"
                                        className="text-secondary min-w-6 min-h-6"
                                      />
                                    </div>
                                  </div>
                                  <div className="flex flex-col gap-2 w-full">
                                    <label className="font-medium text-sm text-primary">
                                      Select Network
                                    </label>
                                    <Dropdown
                                      users={dataNetwork}
                                      placeholder="Select Network"
                                    />
                                  </div>
                                </div>
                              </Tab>
                              <Tab title="Escrowly User" className="lg:text-sm">
                                <div className="flex flex-col gap-3">
                                  <div className="flex gap-3 items-center">
                                    {/* Select Email */}
                                    <div
                                      className="cursor-pointer"
                                      onClick={() => setUserType("email")}
                                    >
                                      <div className="flex gap-3 items-start">
                                        {userType === "email" ? (
                                          <div className="flex py-1 px-2 border border-minimal bg-primary-500 rounded-full text-sm font-semibold text-surface-0">
                                            Email
                                          </div>
                                        ) : (
                                          <div className="flex py-1 px-2 border border-minimal bg-surface-1 rounded-full text-sm font-semibold text-secondary">
                                            Email
                                          </div>
                                        )}
                                      </div>
                                    </div>
                                    {/* Select Phone */}
                                    <div
                                      className="cursor-pointer"
                                      onClick={() => setUserType("phone")}
                                    >
                                      <div className="flex gap-3 items-start">
                                        {userType === "phone" ? (
                                          <div className="flex py-1 px-2 border border-minimal bg-primary-500 rounded-full text-sm font-semibold text-surface-0">
                                            Phone
                                          </div>
                                        ) : (
                                          <div className="flex py-1 px-2 border border-minimal bg-surface-1 rounded-full text-sm font-semibold text-secondary">
                                            Phone
                                          </div>
                                        )}
                                      </div>
                                    </div>
                                    {/* Select Escrowly ID */}
                                    <div
                                      className="cursor-pointer"
                                      onClick={() => setUserType("escrowlyId")}
                                    >
                                      <div className="flex gap-3 items-start">
                                        {userType === "escrowlyId" ? (
                                          <div className="flex py-1 px-2 border border-minimal bg-primary-500 rounded-full text-sm font-semibold text-surface-0">
                                            Escrowly ID
                                          </div>
                                        ) : (
                                          <div className="flex py-1 px-2 border border-minimal bg-surface-1 rounded-full text-sm font-semibold text-secondary">
                                            Escrowly ID
                                          </div>
                                        )}
                                      </div>
                                    </div>
                                  </div>
                                  {userType === "email" && (
                                    <div className="flex flex-col gap-3">
                                      <div className="flex flex-col gap-2">
                                        <label className="font-medium text-sm text-primary">
                                          Receipent Email
                                        </label>
                                        <Input
                                          type="email"
                                          placeholder="johndoe@example.com"
                                        />
                                      </div>
                                      <div className="flex flex-col gap-2">
                                        <label className="font-medium text-sm text-primary">
                                          Note
                                        </label>
                                        <Input
                                          type="text"
                                          placeholder="this one your money"
                                        />
                                      </div>
                                    </div>
                                  )}
                                  {userType === "phone" && (
                                    <div className="flex flex-col gap-3">
                                      <div className="flex flex-col gap-2">
                                        <label className="font-medium text-sm text-primary">
                                          Phone
                                        </label>
                                        <div className="flex items-center gap-4 w-full">
                                          <Dropdown
                                            users={dataCountry}
                                            defaultUser={selectedCountry}
                                            placeholder="Select Country"
                                            className="h-12"
                                          />
                                          <div className="w-full">
                                            <Input
                                              type="number"
                                              placeholder="139937425"
                                              className="w-full"
                                            />
                                          </div>
                                        </div>
                                      </div>
                                      <div className="flex flex-col gap-2">
                                        <label className="font-medium text-sm text-primary">
                                          Note
                                        </label>
                                        <Input
                                          type="text"
                                          placeholder="this one your money"
                                        />
                                      </div>
                                    </div>
                                  )}
                                  {userType === "escrowlyId" && (
                                    <div className="flex flex-col gap-3">
                                      <div className="flex flex-col gap-2">
                                        <label className="font-medium text-sm text-primary">
                                          Receipents ID
                                        </label>
                                        <Input
                                          type="text"
                                          placeholder="u-17236834045"
                                        />
                                      </div>
                                      <div className="flex flex-col gap-2">
                                        <label className="font-medium text-sm text-primary">
                                          Note
                                        </label>
                                        <Input
                                          type="text"
                                          placeholder="this one your money"
                                        />
                                      </div>
                                    </div>
                                  )}
                                </div>
                              </Tab>
                            </Tabs>
                          </div>
                        )}

                        {/* Withdraw Amount */}
                        {(isCompleted || isActive) && index === 2 && (
                          <div className="flex flex-col gap-3 mt-2">
                            <div className="flex flex-col gap-2 w-full">
                              <label className="font-medium text-sm text-primary">
                                Price
                              </label>
                              <div className="flex gap-0.5 rounded-xl bg-surface-0 border border-minimal relative">
                                <span
                                  className="absolute text-sm font-bold text-primary-500 top-1/2 transform -translate-y-1/2 right-22.5 cursor-pointer hover:text-primary-700"
                                  onClick={handleMaxClick}
                                >
                                  Max
                                </span>
                                <input
                                  type="number"
                                  placeholder="Minimum 1"
                                  className="w-full rounded-tl-xl rounded-bl-xl bg-surface-0 py-3 px-4 pr-15.5 outline outline-transparent focus:ring-2 focus:ring-primary-500 border-r border-r-minimal transition-all duration-300 text-sm placeholder:text-secondary"
                                  value={amount}
                                  onChange={handleChange}
                                />
                                <div className="flex items-center px-4 bg-surface-0 select-none rounded-tr-xl rounded-br-xl text-secondary text-sm">
                                  USDT
                                </div>
                              </div>
                            </div>
                            <div className="flex gap-2 items-center">
                              <p className="text-sm text-secondary">
                                Available
                              </p>
                              <p className="font-bold text-secondary text-sm">
                                {maxAmount} USDT
                              </p>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="flex sm:hidden flex-col">
                <div className="flex flex-col gap-2 w-full">
                  <label className="font-medium text-sm text-primary">
                    Asset
                  </label>
                  <Dropdown users={dataAsset} placeholder="Select Asset" />
                </div>
                <div className="mt-8">
                  <Tabs>
                    <Tab title="Address" className="lg:text-sm">
                      <div className="flex flex-col gap-3">
                        <div className="flex flex-col gap-2 w-full">
                          <label className="font-medium text-sm text-primary">
                            Address
                          </label>
                          <div
                            className="py-3 px-4 border border-minimal rounded-xl flex cursor-pointer"
                            onClick={() => setIsWithdrawalAddress(true)}
                          >
                            <p
                              className={`text-sm w-full ${
                                selectedToken
                                  ? "text-primary"
                                  : "text-secondary"
                              }`}
                            >
                              {selectedToken || "Select Address"}
                            </p>
                            <Icon
                              icon="tabler:address-book"
                              className="text-secondary min-w-6 min-h-6"
                            />
                          </div>
                        </div>
                        <div className="flex flex-col gap-2 w-full">
                          <label className="font-medium text-sm text-primary">
                            Select Network
                          </label>
                          <Dropdown
                            users={dataNetwork}
                            placeholder="Select Network"
                          />
                        </div>
                      </div>
                    </Tab>
                    <Tab title="Escrowly User" className="lg:text-sm">
                      <div className="flex flex-col gap-3">
                        <div className="flex gap-3 items-center">
                          {/* Select Email */}
                          <div
                            className="cursor-pointer"
                            onClick={() => setUserType("email")}
                          >
                            <div className="flex gap-3 items-start">
                              {userType === "email" ? (
                                <div className="flex py-1 px-2 border border-minimal bg-primary-500 rounded-full text-sm font-semibold text-surface-0">
                                  Email
                                </div>
                              ) : (
                                <div className="flex py-1 px-2 border border-minimal bg-surface-1 rounded-full text-sm font-semibold text-secondary">
                                  Email
                                </div>
                              )}
                            </div>
                          </div>
                          {/* Select Phone */}
                          <div
                            className="cursor-pointer"
                            onClick={() => setUserType("phone")}
                          >
                            <div className="flex gap-3 items-start">
                              {userType === "phone" ? (
                                <div className="flex py-1 px-2 border border-minimal bg-primary-500 rounded-full text-sm font-semibold text-surface-0">
                                  Phone
                                </div>
                              ) : (
                                <div className="flex py-1 px-2 border border-minimal bg-surface-1 rounded-full text-sm font-semibold text-secondary">
                                  Phone
                                </div>
                              )}
                            </div>
                          </div>
                          {/* Select Escrowly ID */}
                          <div
                            className="cursor-pointer"
                            onClick={() => setUserType("escrowlyId")}
                          >
                            <div className="flex gap-3 items-start">
                              {userType === "escrowlyId" ? (
                                <div className="flex py-1 px-2 border border-minimal bg-primary-500 rounded-full text-sm font-semibold text-surface-0">
                                  Escrowly ID
                                </div>
                              ) : (
                                <div className="flex py-1 px-2 border border-minimal bg-surface-1 rounded-full text-sm font-semibold text-secondary">
                                  Escrowly ID
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                        {userType === "email" && (
                          <div className="flex flex-col gap-3">
                            <div className="flex flex-col gap-2">
                              <label className="font-medium text-sm text-primary">
                                Receipent Email
                              </label>
                              <Input
                                type="email"
                                placeholder="johndoe@example.com"
                              />
                            </div>
                            <div className="flex flex-col gap-2">
                              <label className="font-medium text-sm text-primary">
                                Note
                              </label>
                              <Input
                                type="text"
                                placeholder="this one your money"
                              />
                            </div>
                          </div>
                        )}
                        {userType === "phone" && (
                          <div className="flex flex-col gap-3">
                            <div className="flex flex-col gap-2">
                              <label className="font-medium text-sm text-primary">
                                Phone
                              </label>
                              <div className="flex items-center gap-4 w-full">
                                <Dropdown
                                  users={dataCountry}
                                  defaultUser={selectedCountry}
                                  placeholder="Select Country"
                                />
                                <div className="w-full">
                                  <Input
                                    type="number"
                                    placeholder="139937425"
                                    className="w-full"
                                  />
                                </div>
                              </div>
                            </div>
                            <div className="flex flex-col gap-2">
                              <label className="font-medium text-sm text-primary">
                                Note
                              </label>
                              <Input
                                type="text"
                                placeholder="this one your money"
                              />
                            </div>
                          </div>
                        )}
                        {userType === "escrowlyId" && (
                          <div className="flex flex-col gap-3">
                            <div className="flex flex-col gap-2">
                              <label className="font-medium text-sm text-primary">
                                Receipents ID
                              </label>
                              <Input type="text" placeholder="u-17236834045" />
                            </div>
                            <div className="flex flex-col gap-2">
                              <label className="font-medium text-sm text-primary">
                                Note
                              </label>
                              <Input
                                type="text"
                                placeholder="this one your money"
                              />
                            </div>
                          </div>
                        )}
                      </div>
                    </Tab>
                  </Tabs>
                </div>
                <div className="flex flex-col gap-3 mt-2">
                  <div className="flex flex-col gap-2 w-full">
                    <label className="font-medium text-sm text-primary">
                      Price
                    </label>
                    <div className="flex gap-0.5 rounded-xl bg-surface-0 border border-minimal relative">
                      <span
                        className="absolute text-sm font-bold text-primary-500 top-1/2 transform -translate-y-1/2 right-22.5 cursor-pointer hover:text-primary-700"
                        onClick={handleMaxClick}
                      >
                        Max
                      </span>
                      <input
                        type="number"
                        placeholder="Minimum 1"
                        className="w-full rounded-tl-xl rounded-bl-xl bg-surface-0 py-3 px-4 pr-15.5 outline outline-transparent focus:ring-2 focus:ring-primary-500 border-r border-r-minimal transition-all duration-300 text-sm placeholder:text-secondary"
                        value={amount}
                        onChange={handleChange}
                      />
                      <div className="flex items-center px-4 bg-surface-0 select-none rounded-tr-xl rounded-br-xl text-secondary text-sm">
                        USDT
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2 items-center">
                    <p className="text-sm text-secondary">Available</p>
                    <p className="font-bold text-secondary text-sm">
                      {maxAmount} USDT
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <DialogFooter className="p-4 lg:p-6 border-t border-t-minimal">
            <div className="flex gap-6 items-center w-full">
              <div className="flex flex-col gap-1 w-full">
                <p className="text-xs text-secondary">Received Amount</p>
                <p className="font-bold text-primary text-xl">174.32 USDT</p>
                <div className="flex gap-1 items-center">
                  <a
                    href="#"
                    className="text-xs text-secondary underline decoration-1 decoration-secondary"
                  >
                    Network Fee 1.00 USDT
                  </a>
                  <TooltipProvider>
                    <Tooltip
                      open={isMobile ? openTooltipDisplay : undefined}
                      onOpenChange={setOpenTooltipDisplay}
                    >
                      <TooltipTrigger
                        asChild
                        onClick={() =>
                          isMobile && setOpenTooltipDisplay(!openTooltipDisplay)
                        }
                      >
                        <Icon
                          icon="si:info-fill"
                          width="18"
                          height="18"
                          className="text-secondary"
                        />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Lorem ipsum dolor sit amet.</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>
              </div>
              <Button
                title="Withdraw"
                className="w-full"
                onClick={() => {
                  setIsWithdrawOpen(false);
                  setIsWithdrawalSuccess(true);
                }}
              />
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Popup Deposit */}
      <Dialog open={isDepositOpen} onOpenChange={setIsDepositOpen}>
        <DialogContent className="p-0 gap-0 sm:max-w-150 max-w-full top-auto -translate-y-full sm:top-1/2 sm:-translate-y-1/2 rounded-bl-none rounded-br-none border-0 sm:border sm:rounded-xl max-h-dvh overflow-y-auto">
          <DialogTitle className="p-6 border-b border-b-minimal">
            <div className="flex flex-col gap-2">
              <p className="text-primary font-bold text-xl">Deposit</p>
              <p className="text-secondary font-normal text-base">
                Select your preferred network and deposit address to proceed
                with your transfer.
              </p>
            </div>
          </DialogTitle>
          <div className="p-4 lg:p-6">
            <div className="flex flex-col gap-4 lg:gap-6">
              <div className="flex gap-4 items-center p-4 border border-minimal rounded-xl flex-wrap justify-between">
                <div className="flex gap-2 w-fit items-center">
                  <TooltipProvider>
                    <Tooltip
                      open={isMobile ? openTooltipDisplay : undefined}
                      onOpenChange={setOpenTooltipDisplay}
                    >
                      <TooltipTrigger
                        asChild
                        onClick={() =>
                          isMobile && setOpenTooltipDisplay(!openTooltipDisplay)
                        }
                      >
                        <img
                          src={infoIcon}
                          alt="Display Name"
                          className="w-5 h-5"
                        />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Lorem ipsum dolor sit amet.</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                  <div className="flex flex-col">
                    <label className="text-sm text-secondary">
                      Selected Wallet
                    </label>
                    <p className="text-sm font-bold text-primary flex-1 block sm:hidden">
                      Main Wallet
                    </p>
                  </div>
                </div>
                <p className="text-sm font-bold text-primary flex-1 hidden sm:block">
                  Main Wallet
                </p>
                <button
                  className="text-primary-500 font-bold text-sm cursor-pointer hover:text-primary-700 transition-all duration-300"
                  onClick={() => setIsChangeWallet(true)}
                >
                  Change Wallet
                </button>
              </div>
              <div className="hidden sm:flex flex-col">
                {stepsDeposit.map((step, index) => {
                  const isCompleted = index < currentStep;
                  const isActive = index === currentStep;

                  return (
                    <div
                      key={index}
                      className={`relative flex gap-4 last:pb-0 ${
                        isCompleted || isActive ? "pb-6" : "pb-12"
                      }`}
                    >
                      <div className="flex flex-col items-center">
                        <button
                          onClick={() => setCurrentStep(index)}
                          className="z-10 transition-all duration-300 cursor-pointer"
                        >
                          {isCompleted ? (
                            <img
                              src={defaultCheckCompleted}
                              className="min-w-8 h-8 invert-[25%] brightness-[2]"
                            />
                          ) : (
                            <div
                              className={`w-8 h-8 flex items-center justify-center border-4 rounded-full text-xs font-semibold transition-all duration-300 dark:bg-white ${
                                isActive
                                  ? "border-primary-500 text-primary-500"
                                  : "border-grey-50 text-secondary"
                              } text-sm font-medium`}
                            >
                              {index + 1}
                            </div>
                          )}
                        </button>
                      </div>

                      {index !== stepsDeposit.length - 1 && (
                        <div className="absolute top-10 left-4 transform -translate-x-1/2 w-1 rounded-full bg-grey-50 h-[calc(100%_-_48px)] transition-all duration-300">
                          {(isCompleted || isActive) && (
                            <div className="absolute top-0 left-0 w-1 rounded-full h-full bg-primary-500 transition-all duration-300" />
                          )}
                        </div>
                      )}

                      <div className="w-full">
                        <h3
                          className={`text-sm font-semibold transition-all duration-300 ${
                            isCompleted || isActive
                              ? "text-primary"
                              : "text-secondary"
                          }`}
                        >
                          {step.title}
                        </h3>

                        {/* Select Asset */}
                        {(isCompleted || isActive) && index === 0 && (
                          <Dropdown
                            users={dataAsset}
                            placeholder="Select Asset"
                            className="mt-3"
                          />
                        )}

                        {/* Select Network */}
                        {(isCompleted || isActive) && index === 1 && (
                          <Dropdown
                            users={dataNetwork}
                            placeholder="Select Network"
                            className="mt-3"
                          />
                        )}

                        {/* Deposit Address */}
                        {(isCompleted || isActive) && index === 2 && (
                          <div className="flex flex-col gap-3">
                            <div className="p-4 border border-minimal rounded-xl flex gap-4 items-center mt-2 flex-wrap">
                              <div className="w-25 h-25 p-2 border border-minimal rounded-lg">
                                <img
                                  src={qrCode}
                                  alt="Scan the QR Code"
                                  className="w-full h-full dark:invert-[1]"
                                />
                              </div>
                              <div className="flex flex-col gap-2 flex-1">
                                <p className="text-primary font-bold text-base">
                                  Address
                                </p>
                                <div className="py-1 px-3 bg-surface-1 rounded-lg w-full">
                                  <span className="text-sm uppercase font-bold text-secondary wrap-anywhere">
                                    TP1CNSjCbi1jJ9Bvwqqg5pTpCvUcsom24F
                                  </span>
                                </div>
                                <div className="flex items-center gap-2 py-2 px-3 border border-minimal rounded-lg w-fit cursor-pointer hover:bg-surface-1 transition-all duration-300">
                                  <Icon
                                    icon="tabler:copy"
                                    className="text-secondary w-5 h-5"
                                  />
                                  <button className="cursor-pointer font-bold text-secondary text-sm">
                                    Copy code
                                  </button>
                                </div>
                              </div>
                            </div>
                            <div className="flex gap-2 items-center">
                              <p className="text-sm text-secondary">
                                Contract address ending in
                              </p>
                              <div className="flex gap-1 items-center cursor-pointer">
                                <p className="text-primary font-semibold text-sm wrap-anywhere">
                                  Lj6t
                                </p>
                                <div className="min-w-6 min-h-6 bg-surface-0 rounded-sm hover:bg-surface-1 flex items-center justify-center transition-all duration-300">
                                  <Icon
                                    icon="tabler:copy"
                                    className="text-primary"
                                  />
                                </div>
                              </div>
                            </div>
                            <div className="flex flex-col gap-4">
                              {showList && (
                                <ul className="list-disc text-sm text-secondary pl-4">
                                  <li>
                                    Send only USDT to this deposit address
                                  </li>
                                  <li>
                                    Ensure the network is TRX Tron (TRC20)
                                  </li>
                                </ul>
                              )}

                              <div
                                className="flex items-center gap-1 justify-center cursor-pointer"
                                onClick={() => setShowList(!showList)}
                              >
                                <p className="text-sm text-secondary font-semibold cursor-pointer">
                                  {showList ? "See Less" : "See More"}
                                </p>
                                <Icon
                                  icon="tabler:chevron-down"
                                  className={`text-secondary transition-transform duration-300 ${
                                    showList ? "rotate-180" : "rotate-0"
                                  }`}
                                />
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="flex sm:hidden flex-col gap-4">
                <div className="flex flex-col gap-2 flex-1">
                  <p className="text-primary font-bold text-base">Address</p>
                  <Dropdown users={dataAsset} placeholder="Select Asset" />
                </div>
                <div className="flex flex-col gap-2 flex-1">
                  <p className="text-primary font-bold text-base">Network</p>
                  <Dropdown users={dataNetwork} placeholder="Select Network" />
                </div>
                <div className="flex flex-col gap-2 flex-1">
                  <p className="text-primary font-bold text-base">
                    Deposit Address
                  </p>
                  <div className="flex flex-col gap-3">
                    <div className="p-4 border border-minimal rounded-xl flex gap-4 items-center mt-2 flex-wrap">
                      <div className="w-25 h-25 p-2 border border-minimal rounded-lg">
                        <img
                          src={qrCode}
                          alt="Scan the QR Code"
                          className="w-full h-full dark:invert-[1]"
                        />
                      </div>
                      <div className="flex flex-col gap-2 flex-1">
                        <p className="text-primary font-bold text-base">
                          Address
                        </p>
                        <div className="py-1 px-3 bg-surface-1 rounded-lg w-full">
                          <span className="text-sm uppercase font-bold text-secondary wrap-anywhere">
                            TP1CNSjCbi1jJ9Bvwqqg5pTpCvUcsom24F
                          </span>
                        </div>
                        <div className="flex items-center gap-2 py-2 px-3 border border-minimal rounded-lg w-fit cursor-pointer hover:bg-surface-1 transition-all duration-300">
                          <Icon
                            icon="tabler:copy"
                            className="text-secondary w-5 h-5"
                          />
                          <button className="cursor-pointer font-bold text-secondary text-sm">
                            Copy code
                          </button>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2 items-center">
                      <p className="text-sm text-secondary">
                        Contract address ending in
                      </p>
                      <div className="flex gap-1 items-center cursor-pointer">
                        <p className="text-primary font-semibold text-sm wrap-anywhere">
                          Lj6t
                        </p>
                        <div className="min-w-6 min-h-6 bg-surface-0 rounded-sm hover:bg-surface-1 flex items-center justify-center transition-all duration-300">
                          <Icon icon="tabler:copy" className="text-primary" />
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col gap-4">
                      {showList && (
                        <ul className="list-disc text-sm text-secondary pl-4">
                          <li>Send only USDT to this deposit address</li>
                          <li>Ensure the network is TRX Tron (TRC20)</li>
                        </ul>
                      )}

                      <div
                        className="flex items-center gap-1 justify-center cursor-pointer"
                        onClick={() => setShowList(!showList)}
                      >
                        <p className="text-sm text-secondary font-semibold cursor-pointer">
                          {showList ? "See Less" : "See More"}
                        </p>
                        <Icon
                          icon="tabler:chevron-down"
                          className={`text-secondary transition-transform duration-300 ${
                            showList ? "rotate-180" : "rotate-0"
                          }`}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Popup Transfer */}
      <Dialog open={isTransferOpen} onOpenChange={setIsTransferOpen}>
        <DialogContent className="p-0 gap-0 sm:max-w-150 max-w-full top-auto -translate-y-full sm:top-1/2 sm:-translate-y-1/2 rounded-bl-none rounded-br-none border-0 sm:border sm:rounded-xl max-h-dvh overflow-y-auto">
          <DialogTitle className="p-6 border-b border-b-minimal">
            <div className="flex flex-col gap-2">
              <p className="text-primary font-bold text-xl">Transfer</p>
              <p className="text-secondary font-normal text-base">
                Move your funds between main wallet or escrow wallet.
              </p>
            </div>
          </DialogTitle>
          <div className="p-4 lg:p-6">
            <div className="flex flex-col gap-4 lg:gap-6">
              <div className="border-minimal rounded-xl p-4 border">
                <div className="flex gap-3 items-center">
                  <div className="flex flex-col gap-4">
                    <p className="text-sm text-secondary">From:</p>
                    <p className="text-sm text-secondary">To:</p>
                  </div>
                  <div className="flex flex-col w-full gap-4">
                    <p className="text-sm font-bold text-primary">
                      Main Wallet
                    </p>
                    <p className="text-sm font-bold text-primary">
                      Escrow Wallet
                    </p>
                  </div>
                  <Icon
                    icon="lucide:arrow-down-up"
                    className="min-w-6 min-h-6 text-secondary hover:text-primary cursor-pointer transition-all duration-300"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-2 w-full">
                <label className="font-medium text-sm text-primary">
                  Asset
                </label>
                <Dropdown users={dataAsset} placeholder="Select Asset" />
              </div>
              <div className="flex flex-col gap-2 w-full">
                <label className="font-medium text-sm text-primary">
                  Amount
                </label>
                <div className="flex gap-0.5 rounded-xl bg-surface-0 border border-minimal relative">
                  <span
                    className="absolute text-sm font-bold text-primary-500 top-1/2 transform -translate-y-1/2 right-22.5 cursor-pointer hover:text-primary-700"
                    onClick={handleMaxClick}
                  >
                    Max
                  </span>
                  <input
                    type="number"
                    placeholder="Minimum 1"
                    className="w-full rounded-tl-xl rounded-bl-xl bg-surface-0 py-3 px-4 pr-15.5 outline outline-transparent focus:ring-2 focus:ring-primary-500 border-r border-r-minimal transition-all duration-300 text-sm placeholder:text-secondary"
                    value={amount}
                    onChange={handleChange}
                  />
                  <div className="flex items-center px-4 bg-surface-0 select-none rounded-tr-xl rounded-br-xl text-secondary text-sm">
                    USDT
                  </div>
                </div>
              </div>
              <div className="flex gap-2 items-center">
                <p className="text-sm text-secondary">Available</p>
                <p className="font-bold text-secondary text-sm">
                  {maxAmount} USDT
                </p>
              </div>
            </div>
          </div>
          <DialogFooter className="p-4 lg:p-6 border-t border-t-minimal">
            <Button title="Confirm" className="w-full" />
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Change Wallet */}
      <Dialog open={isChangeWallet} onOpenChange={setIsChangeWallet}>
        <DialogContent className="p-0 gap-0 sm:max-w-150 max-w-full top-auto -translate-y-full sm:top-1/2 sm:-translate-y-1/2 rounded-bl-none rounded-br-none border-0 sm:border sm:rounded-xl max-h-dvh overflow-y-auto">
          <DialogTitle className="p-6 border-b border-b-minimal">
            <div className="flex flex-col gap-2">
              <p className="text-primary font-bold text-xl">Change Wallet</p>
            </div>
          </DialogTitle>
          <div className="p-4 lg:p-6">
            <div className="flex flex-col gap-4 lg:gap-6">
              <div className="flex flex-col gap-3">
                <p className="text-default font-bold text-primary">
                  Wallet to Deposit
                </p>
                <div className="flex gap-4 flex-wrap sm:flex-nowrap items-center">
                  {/* Select Main Wallet */}
                  <div
                    className="w-full cursor-pointer"
                    onClick={() => setWalletType("mainWallet")}
                  >
                    <div className="flex gap-2 items-center">
                      {walletType === "mainWallet" ? (
                        <div className="w-5 h-5 border-[1.5px] border-primary-500 rounded-full flex items-center justify-center bg-primary-500">
                          <Icon icon="tabler:check" className="text-white" />
                        </div>
                      ) : (
                        <div className="w-5 h-5 border-[1.5px] border-tertiary rounded-full flex items-center justify-center"></div>
                      )}
                      <div className="flex items-center gap-4">
                        <div className="flex flex-col gap-1 flex-1">
                          <p className="font-medium text-sm text-primary">
                            MAIN WALLET
                          </p>
                        </div>
                        {walletType === "mainWallet" ? (
                          <div className="flex py-1 px-2 border border-minimal bg-surface-1 rounded-full text-sm font-semibold text-secondary">
                            Selected
                          </div>
                        ) : (
                          ""
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Select Escrow Wallet */}
                  <div
                    className="w-full cursor-pointer"
                    onClick={() => setWalletType("escrowWallet")}
                  >
                    <div className="flex gap-2 items-center">
                      {walletType === "escrowWallet" ? (
                        <div className="w-5 h-5 border-[1.5px] border-primary-500 rounded-full flex items-center justify-center bg-primary-500">
                          <Icon icon="tabler:check" className="text-white" />
                        </div>
                      ) : (
                        <div className="w-5 h-5 border-[1.5px] border-tertiary rounded-full flex items-center justify-center"></div>
                      )}
                      <div className="flex items-center gap-4">
                        <div className="flex flex-col gap-1 flex-1">
                          <p className="font-medium text-sm text-primary">
                            ESCROW WALLET
                          </p>
                        </div>
                        {walletType === "escrowWallet" ? (
                          <div className="flex py-1 px-2 border border-minimal bg-surface-1 rounded-full text-sm font-semibold text-secondary">
                            Selected
                          </div>
                        ) : (
                          ""
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <Button
                title="Confirm"
                className="w-full"
                onClick={() => setIsChangeWallet(false)}
              />
              <div className="flex flex-col gap-3">
                <p className="text-default font-bold text-primary">
                  Wallet Selection History
                </p>
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-secondary">
                      12 Feb 2025 08:12 PM
                    </p>
                    <p className="text-sm text-secondary">
                      Escrow Wallet Selected
                    </p>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-secondary">
                      10 Feb 2025 10:12 PM
                    </p>
                    <p className="text-sm text-secondary">
                      Main Wallet Selected
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Withdrawal Address */}
      <Dialog open={isWithdrawalAddress} onOpenChange={setIsWithdrawalAddress}>
        <DialogContent className="p-0 gap-0 sm:max-w-150 max-w-full top-auto -translate-y-full sm:top-1/2 sm:-translate-y-1/2 rounded-bl-none rounded-br-none border-0 sm:border sm:rounded-xl max-h-dvh overflow-y-auto">
          <DialogTitle className="p-6 border-b border-b-minimal">
            <div className="flex flex-col gap-2">
              <p className="text-primary font-bold text-xl">
                Select an Address
              </p>
            </div>
          </DialogTitle>
          <div className="p-4 lg:p-6">
            <div className="flex flex-col gap-4 lg:gap-6">
              <div className="flex flex-col gap-4">
                {dataListPayment.map((item, index) => (
                  <div
                    key={index}
                    onClick={() => {
                      setSelectedToken(item.token);
                      setIsWithdrawalAddress(false);
                    }}
                    className="border border-minimal p-4 rounded-xl transition-all duration-300 hover:bg-surface-1 cursor-pointer"
                  >
                    <div className="flex items-center gap-2 lg:gap-4 flex-wrap lg:flex-nowrap justify-between">
                      <div className="flex items-center gap-4">
                        <div className="bg-surface-1 rounded-xl flex items-center justify-center w-12 h-12">
                          <img
                            src={item.img}
                            alt={item.title}
                            className="w-6 h-6 lg:w-8 lg:h-8"
                          />
                        </div>
                        <div className="flex flex-col gap-1 flex-1">
                          <div className="flex items-center gap-3">
                            <p className="text-primary font-medium text-sm lg:text-default">
                              {item.title}
                            </p>
                            <div className="bg-primary-0 text-primary-500 py-1 px-2 rounded-xl font-medium text-xs lg:text-sm">
                              {item.coin}
                            </div>
                          </div>
                          <p className="text-secondary text-sm wrap-anywhere hidden sm:block">
                            {item.token}
                          </p>
                        </div>
                      </div>
                      <p className="text-secondary text-sm wrap-anywhere block sm:hidden">
                        {item.token}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <DialogFooter className="p-4 lg:p-6 border-t border-t-minimal">
            <Button
              title="Add Withdrawal Address"
              variant="outline"
              className="w-full"
              onClick={() => {
                setIsAddWithdrawalAddress(true);
              }}
            />
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add Withdrawal Address */}
      <Dialog
        open={isAddWithdrawalAddress}
        onOpenChange={setIsAddWithdrawalAddress}
      >
        <DialogContent className="p-0 gap-0 sm:max-w-150 max-w-full top-auto -translate-y-full sm:top-1/2 sm:-translate-y-1/2 rounded-bl-none rounded-br-none border-0 sm:border sm:rounded-xl max-h-dvh overflow-y-auto">
          <DialogTitle className="p-6 border-b border-b-minimal">
            <div className="flex flex-col gap-2">
              <p className="text-primary font-bold text-xl">
                Add Withdrawal Address
              </p>
            </div>
          </DialogTitle>
          <div className="p-4 lg:p-6">
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-2 w-full">
                <label className="font-medium text-sm text-primary">
                  Asset
                </label>
                <Dropdown users={dataAsset} placeholder="Select Asset" />
              </div>
              <div className="flex flex-col gap-2 w-full">
                <label className="font-medium text-sm text-primary">
                  Address
                </label>
                <Input type="text" placeholder="Address" />
              </div>
              <div className="flex flex-col gap-2 w-full">
                <label className="font-medium text-sm text-primary">
                  Network
                </label>
                <Dropdown users={dataNetwork} placeholder="Select Network" />
              </div>
            </div>
          </div>
          <DialogFooter className="p-4 lg:p-6 border-t border-t-minimal">
            <div className="flex gap-3 w-full">
              <Button
                title="Cancel"
                variant="outline"
                className="w-full"
                onClick={() => {
                  setIsAddWithdrawalAddress(false);
                }}
              />
              <Button
                title="Add New Address"
                className="w-full"
                onClick={() => {
                  setIsAddWithdrawalAddress(false);
                }}
              />
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Popup Withdrawal Successful */}
      <Dialog open={isWithdrawalSuccess} onOpenChange={setIsWithdrawalSuccess}>
        <DialogContent className="p-0 gap-0 sm:max-w-150 max-w-full top-auto -translate-y-full sm:top-1/2 sm:-translate-y-1/2 rounded-bl-none rounded-br-none border-0 sm:border sm:rounded-xl max-h-dvh overflow-y-auto">
          <div className="p-4 lg:p-6 flex flex-col gap-6">
            <div className="flex flex-col gap-2 mb-12">
              <p className="text-sm sm:font-default text-primary font-bold text-center">
                Withdrawal Successful
              </p>
              <div className="flex flex-col gap-1 items-center">
                <p className="text-primary font-bold text-2xl sm:text-3xl">
                  174.32
                </p>
                <p className="text-sm sm:font-default text-secondary font-medium">
                  USDT
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="p-1.5 rounded-full absolute top-0 left-1/2 -translate-1/2 bg-surface-0 z-1">
                <img
                  src={iconSuccess}
                  alt={iconSuccess}
                  className="select-none"
                />
              </div>
              <div className="h-33 bg-surface-1 relative w-full rounded-3xl overflow-hidden select-none">
                <div className="absolute w-18 bg-surface-0/60 h-100 top-1/2 -translate-1/2 left-[70%] rotate-45"></div>
                <div className="absolute w-30 bg-surface-0 h-100 top-1/2 -translate-1/2 -right-22 rotate-45"></div>
              </div>
              <div className="flex flex-col gap-2 absolute bottom-4 items-center justify-center w-full">
                <p className="text-xl font-bold text-primary">Escrowly</p>
                <p className="text-sm font-semibold text-green-600">
                  Confirmed
                </p>
              </div>
            </div>
            <div className="border border-minimal rounded-xl p-4">
              <div className="flex flex-col gap-4">
                <div className="flex justify-between items-center flex-wrap lg:flex-nowrap gap-y-1">
                  <p className="text-secondary text-sm w-full lg:w-fit">
                    Payment Method
                  </p>
                  <div className="flex gap-2 items-center cursor-pointer">
                    <p className="text-primary font-semibold text-sm wrap-anywhere">
                      USDT Tether USD
                    </p>
                    <div className="min-w-6 min-h-6 bg-surface-0 rounded-sm hover:bg-surface-1 flex items-center justify-center transition-all duration-300">
                      <img src={currencyTether} alt="USDT Tether USD" />
                    </div>
                  </div>
                </div>
                <div className="flex justify-between items-center flex-wrap lg:flex-nowrap gap-y-1">
                  <p className="text-secondary text-sm w-full lg:w-fit">
                    Transaction ID
                  </p>
                  <div className="flex gap-2 items-center cursor-pointer">
                    <p className="text-primary font-semibold text-sm wrap-anywhere">
                      CPCA3WYLBXW0XXXVLST8C0WTF9
                    </p>
                    <div className="min-w-6 min-h-6 bg-surface-0 rounded-sm hover:bg-surface-1 flex items-center justify-center transition-all duration-300">
                      <Icon icon="tabler:copy" className="text-primary" />
                    </div>
                  </div>
                </div>
                <div className="flex justify-between items-center flex-wrap lg:flex-nowrap gap-y-1">
                  <p className="text-secondary text-sm w-full lg:w-fit">
                    Invoice Reference
                  </p>
                  <p className="text-primary font-semibold text-sm wrap-anywhere">
                    E3460RTEYW907Y67HSA3
                  </p>
                </div>
                <div className="flex justify-between items-center flex-wrap lg:flex-nowrap gap-y-1">
                  <p className="text-secondary text-sm w-full lg:w-fit">
                    Confirmation Count
                  </p>
                  <p className="text-primary font-semibold text-sm">
                    Your payment has received 2/2 confirmations.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Home;
