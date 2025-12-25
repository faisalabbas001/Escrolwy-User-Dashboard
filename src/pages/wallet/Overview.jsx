import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Icon } from "@iconify/react";
import Chip from "../../components/Chip";
import iconChecked from "../../assets/icons/iconChecked.svg";
import imgRect from "../../assets/bg-rect.svg";
import Button from "../../components/Button";
import Input from "../../components/Input";
import Dropdown from "../../components/Dropdown";
import { Tabs, Tab } from "../../components/Tabs";
import infoIcon from "../../assets/icons/info-icon.svg";
import qrCode from "../../assets/icons/qr-code.svg";
import currencyUsdc from "../../assets/icons/currency/usdc.svg";
import defaultCheckCompleted from "../../assets/icons/stepper/check-complete.svg";
import iconSuccess from "../../assets/icons/successIcon.svg";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import currencyTether from "../../assets/icons/currency/tether.svg";
// import currencyDoge from "../../assets/icons/currency/doge.svg";
// import currencySolana from "../../assets/icons/currency/solana.svg";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import useMediaQuery from "../../lib/useMediaQuery";

const dataDummyWallets = [
  {
    name: "Main Wallet",
    amount: "1,000.00 USDT",
    equals: "1,005.00 USD",
  },
  {
    name: "Escrow Wallet",
    amount: "522.00 USDT",
    equals: "522.00 USD",
  },
];

const dataDummyTable = [
  {
    id: "13082181",
    trx: "Buying design of my mobile apps",
    createdAt: "Aug 17,2024",
    amount: "$250",
    role: "Buyer",
    status: [
      {
        variantStatus: "rest",
        label: "Requires Seller Action",
      },
    ],
  },
  {
    id: "13082181",
    trx: "The sale of Refeg",
    createdAt: "Aug 17,2024",
    amount: "$250",
    role: "Seller",
    status: [
      {
        variantStatus: "success",
        label: "Awaiting Payment",
      },
    ],
  },
];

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

const dataAssetsBalance = [
  { id: 1, label: "USDT" },
  { id: 2, label: "USDC" },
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
const WalletOverview = () => {
  // Stepper
  const [currentStep, setCurrentStep] = useState(0);

  // State to control dropdown open/close
  const [isOpen, setIsOpen] = useState(false);

  // State for selected user (default to LTC if available)
  const [selectedUser, setSelectedUser] = useState(
    dataAssetsBalance.find((user) => user.label === "USDT") || null
  );

  // State to toggle balance visibility
  const [showBalance, setShowBalance] = useState(true);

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

  // State to control tooltip
  const [openTooltipDisplay, setOpenTooltipDisplay] = useState(false);

  // Ref for detecting clicks outside of dropdown
  const dropdownRef = useRef(null);

  // State for current wallet type (mainWallet or escrowWallet)
  const [walletType, setWalletType] = useState("mainWallet");

  // State for user type (email, phone or escrowId)
  const [userType, setUserType] = useState("email");

  // State to control list visibility
  const [showList, setShowList] = useState(false);

  // Detect screen size for responsive design (mobile view)
  const isMobile = useMediaQuery("(max-width: 64rem)");

  // Amount
  const maxAmount = 1000;
  const [amount, setAmount] = useState("");
  const handleMaxClick = () => {
    setAmount(maxAmount);
  };
  const handleChange = (e) => {
    let value = parseFloat(e.target.value);
    if (isNaN(value)) value = "";
    else if (value > maxAmount) value = maxAmount;
    setAmount(value);
  };

  // Toggle dropdown open/close
  const toggleDropdown = () => setIsOpen((prev) => !prev);

  // Handle selecting user/coin from dropdown
  const selectUser = (user) => {
    setSelectedUser(user);
    setIsOpen(false);
  };

  // Handle click outside dropdown to close it
  const handleClickOutside = (event) => {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
      setIsOpen(false);
    }
  };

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

  const navigate = useNavigate();

  const handleClickTrxAll = () => {
    navigate("/transaction/transaction-all");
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

  // Add event listener to detect click outside on component mount
  // Remove event listener on component unmount
  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Address Book
  const [selectedToken, setSelectedToken] = useState("");
  return (
    <div className="p-4 h-full w-full overflow-y-auto">
      <h1 className="text-primary font-bold text-xl lg:text-3xl mb-6">
        Wallet Overview
      </h1>
      <div className="flex flex-col gap-4">
        {/* Total Balance */}
        <div className="p-4 bg-surface-0 border-minimal rounded-xl relative z-1">
          <img
            src={imgRect}
            alt="Escrowly"
            className="absolute top-0 right-0 w-4/5 h-full -z-1 select-none object-cover object-center"
          />
          <div className="flex justify-between items-center mb-1 flex-wrap gap-x-6 gap-y-2">
            <div className="flex items-center gap-2">
              <p className="text-primary font-bold text-default lg:text-lg">
                Total Balance
              </p>
              <Icon
                icon={showBalance ? "tabler:eye" : "tabler:eye-off"}
                className="w-5 h-5 text-secondary cursor-pointer hover:text-primary"
                onClick={() => setShowBalance(!showBalance)}
              />
            </div>
            <p className="text-sm text-secondary">
              Last Login: Apr 6, 2025 12:43PM
            </p>
          </div>
          <div className="flex gap-2 flex-col mb-4">
            <div className="flex items-center gap-4">
              <h3 className="text-primary font-bold text-2xl lg:text-3xl">
                {showBalance ? "1522.83911029" : "••••••••••"}
              </h3>
              <div ref={dropdownRef} className="relative">
                <button
                  type="button"
                  className="grid place-items-center w-full cursor-pointer grid-cols-1 rounded-xl bg-surface-1 py-2 px-3 text-left text-primary border border-minimal focus:ring-2 focus:ring-primary-500 transition-all duration-300"
                  onClick={toggleDropdown}
                  aria-haspopup="listbox"
                  aria-expanded={isOpen}
                >
                  <span className="col-start-1 row-start-1 flex items-center gap-3 pr-6">
                    {selectedUser ? (
                      <>
                        {selectedUser.img && (
                          <img
                            src={selectedUser.img}
                            alt={selectedUser.label}
                            className="w-6 h-6 rounded-full"
                          />
                        )}
                        <span className="block truncate text-sm font-semibold text-secondary">
                          {selectedUser.label}
                        </span>
                      </>
                    ) : (
                      <span className="text-secondary text-sm">Select</span>
                    )}
                  </span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    className={`col-start-1 row-start-1 w-3 h-3 justify-self-end text-secondary transform transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  >
                    <path
                      fill="none"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={4}
                      d="m6 9l6 6l6-6"
                    ></path>
                  </svg>
                </button>

                {isOpen && (
                  <ul
                    className="absolute w-max z-10 mt-1 p-3 rounded-xl border border-minimal bg-surface-0 flex flex-col gap-2 max-h-72 overflow-y-auto"
                    role="listbox"
                  >
                    {dataAssetsBalance.map((user) => (
                      <li
                        key={user.id}
                        className={`relative rounded-xl cursor-pointer py-3 px-4 flex items-center gap-3 text-primary select-none hover:bg-surface-1 ${
                          selectedUser && selectedUser.id === user.id
                            ? "bg-surface-1"
                            : "bg-surface-0"
                        }`}
                        onClick={() => selectUser(user)}
                        role="option"
                      >
                        {user.img && (
                          <img
                            src={user.img}
                            alt={user.label}
                            className="w-5 h-5 rounded-full"
                          />
                        )}
                        <div className="flex items-center justify-between gap-2 w-full">
                          <span className="text-ellipsis-1 text-sm">
                            {user.label}
                          </span>
                          {selectedUser && selectedUser.id === user.id && (
                            <img src={iconChecked} alt="Escrowly" />
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
            <p className="text-sm text-secondary">
              = {showBalance ? "1523.89 USD" : "••••••••••"}
            </p>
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
            <button
              className="bg-surface-0 rounded-full py-2 px-3 border border-minimal dark:text-primary-300 text-primary-500 flex gap-2 items-center cursor-pointer text-sm font-medium"
              onClick={handleClickTrxAll}
            >
              <Icon icon="tabler:clock" className="w-4 h-4 " />
              <p>Transaction History</p>
            </button>
          </div>
        </div>

        {/* My Wallets */}
        <div className="p-6 bg-surface-0 border-minimal rounded-xl flex flex-col gap-4">
          <h1 className="text-primary font-bold text-xl lg:text-2xl">
            My Wallets
          </h1>
          <div className="flex justify-between items-center gap-x-6 gap-y-4 flex-wrap lg:flex-nowrap">
            <div className="relative w-full lg:max-w-64">
              <div className="absolute inset-y-0 left-0 flex items-center pl-5">
                <Icon
                  icon="iconamoon:search-thin"
                  className="w-4 h-4 text-tertiary"
                />
              </div>
              <input
                type="text"
                className="pl-11 border border-minimal rounded-full py-2.5 px-5 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all duration-300 w-full text-dark-blue-60 text-sm"
                placeholder="Search"
              />
            </div>
            <span className="text-secondary text-sm w-fit lg:text-right whitespace-pre">
              You are viewing <b>2</b> of <b>2</b> wallets
            </span>
          </div>
          <div className="w-full overflow-x-auto">
            <table className="border border-minimal rounded-xl border-separate xl:table-fixed w-full border-spacing-0 table-custom">
              <thead className="bg-primary-0/10">
                <tr>
                  <th className="py-3 px-6 first:pl-4 last:pr-4 relative">
                    <div className="flex gap-1 items-center">
                      <span className="text-secondary font-bold">
                        Wallet Name
                      </span>
                      <Icon icon="uil:arrow-down" className="text-secondary" />
                    </div>
                  </th>
                  <th className="py-3 px-6 first:pl-4 last:pr-4 relative">
                    <div className="flex gap-1 items-center">
                      <span className="text-secondary font-bold">Amount</span>
                      <Icon icon="uil:arrow-down" className="text-secondary" />
                    </div>
                  </th>
                  <th className="py-3 px-6 first:pl-4 last:pr-4 relative">
                    <div className="flex gap-1 items-center">
                      <span className="text-secondary font-bold">
                        Equals to
                      </span>
                      <Icon icon="uil:arrow-down" className="text-secondary" />
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {dataDummyWallets.map((item, index) => (
                  <tr
                    key={index}
                    className="cursor-pointer hover:bg-primary-500/3 transition-all duration-300"
                  >
                    <td className="px-6 first:pl-4 last:pr-4 relative h-20">
                      <p className="text-primary text-sm">{item.name}</p>
                    </td>
                    <td className="px-6 first:pl-4 last:pr-4 relative h-20">
                      <p className="text-primary text-sm">
                        {showBalance ? item.amount : "••••••••••"}
                      </p>
                    </td>
                    <td className="px-6 first:pl-4 last:pr-4 relative h-20">
                      <p className="text-primary text-sm">
                        {showBalance ? item.equals : "••••••••••"}
                      </p>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="p-6 bg-surface-0 border-minimal rounded-xl flex flex-col gap-4">
          <div className="flex justify-between items-center gap-x-6 gap-y-4 flex-wrap lg:flex-nowrap">
            <h1 className="text-primary font-bold text-xl lg:text-2xl">
              Recent Transactions
            </h1>
            <a
              href="#"
              className="text-sm w-fit lg:text-right whitespace-pre font-bold text-primary-500"
            >
              View All
            </a>
          </div>
          <div className="w-full overflow-x-auto">
            <table className="border border-minimal rounded-xl border-separate xl:table-fixed w-full border-spacing-0 table-custom">
              <thead className="bg-primary-0/10">
                <tr>
                  <th className="py-3 px-6 first:pl-4 last:pr-4 relative">
                    <div className="flex gap-1 items-center">
                      <span className="text-secondary font-bold">ID</span>
                      <Icon icon="uil:arrow-down" className="text-secondary" />
                    </div>
                  </th>
                  <th className="py-3 px-6 first:pl-4 last:pr-4 relative">
                    <div className="flex gap-1 items-center">
                      <span className="text-secondary font-bold">
                        Transaction
                      </span>
                      <Icon icon="uil:arrow-down" className="text-secondary" />
                    </div>
                  </th>
                  <th className="py-3 px-6 first:pl-4 last:pr-4 relative">
                    <div className="flex gap-1 items-center">
                      <span className="text-secondary font-bold">Created</span>
                      <Icon icon="uil:arrow-down" className="text-secondary" />
                    </div>
                  </th>
                  <th className="py-3 px-6 first:pl-4 last:pr-4 relative">
                    <div className="flex gap-1 items-center">
                      <span className="text-secondary font-bold">Amount</span>
                      <Icon icon="uil:arrow-down" className="text-secondary" />
                    </div>
                  </th>
                  <th className="py-3 px-6 first:pl-4 last:pr-4 relative">
                    <div className="flex gap-1 items-center">
                      <span className="text-secondary font-bold">Role</span>
                      <Icon icon="uil:arrow-down" className="text-secondary" />
                    </div>
                  </th>
                  <th className="py-3 px-6 first:pl-4 last:pr-4 relative w-54">
                    <div className="flex gap-1 items-center">
                      <span className="text-secondary font-bold">Status</span>
                      <Icon icon="uil:arrow-down" className="text-secondary" />
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {dataDummyTable.map((item, index) => (
                  <tr
                    key={index}
                    className="cursor-pointer hover:bg-primary-500/3 transition-all duration-300"
                  >
                    <td className="px-6 first:pl-4 last:pr-4 relative h-20">
                      <p className="text-primary text-sm">{item.id}</p>
                    </td>
                    <td className="px-6 first:pl-4 last:pr-4 relative h-20">
                      <p className="text-primary text-sm text-ellipsis-2">
                        {item.trx}
                      </p>
                    </td>
                    <td className="px-6 first:pl-4 last:pr-4 relative h-20">
                      <p className="text-primary text-sm">{item.createdAt}</p>
                    </td>
                    <td className="px-6 first:pl-4 last:pr-4 relative h-20">
                      <p className="text-primary text-sm">{item.amount}</p>
                    </td>
                    <td className="px-6 first:pl-4 last:pr-4 relative h-20">
                      <p className="text-primary text-sm">{item.role}</p>
                    </td>
                    <td className="px-6 first:pl-4 last:pr-4 relative h-20">
                      <div className="flex flex-col gap-2">
                        {item.status.map((data, index) => (
                          <Chip
                            key={index}
                            variant={data.variantStatus}
                            title={data.label}
                          />
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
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

export default WalletOverview;
