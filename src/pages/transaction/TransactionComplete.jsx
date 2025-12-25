import { useState, useEffect } from "react";
import Button from "../../components/Button";
import Chip from "../../components/Chip";
import { Tabs, Tab } from "../../components/Tabs";
import Dropdown from "../../components/Dropdown";
import { useNavigate } from "react-router-dom";
import { Icon } from "@iconify/react";
import currencyTether from "../../assets/icons/currency/tether.svg";
import currencyUsdc from "../../assets/icons/currency/usdc.svg";
import successIcon from "../../assets/icons/successIcon.svg";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "../../components/Popover";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

// Dummy data Table
const dataDummyTable = [
  {
    id: "13082181",
    trx: "The sale of Refeg",
    createdAt: "Aug 17,2024",
    amount: "$1,050.00",
    role: "Buyer",
    status: [
      {
        variantStatus: "success",
        label: "Awaiting Payment",
      },
      {
        variantStatus: "error",
        label: "Requires Your Action",
      },
    ],
    to: "/detail-trx/buyer",
  },
  {
    id: "13082181",
    trx: "The sale of Refeg",
    createdAt: "Aug 17,2024",
    amount: "$1,050.00",
    role: "Seller",
    status: [
      {
        variantStatus: "warning",
        label: "Awaiting Agreement",
      },
      {
        variantStatus: "rest",
        label: "Requires Seller Action",
      },
    ],
    to: "/detail-trx/seller",
  },
  {
    id: "13082181",
    trx: "The sale of Refeg",
    createdAt: "Aug 17,2024",
    amount: "$1,050.00",
    role: "Broker",
    status: [
      {
        variantStatus: "rest",
        label: "Requires Seller Action",
      },
    ],
    to: "/detail-trx/broker",
  },
  {
    id: "13082181",
    trx: "The sale of Refeg",
    createdAt: "Aug 17,2024",
    amount: "$1,050.00",
    role: "Buyer",
    status: [
      {
        variantStatus: "rest",
        label: "Closed",
      },
    ],
    to: "/detail-trx/closed",
  },
  {
    id: "13082181",
    trx: "The sale of Refeg",
    createdAt: "Aug 17,2024",
    amount: "$1,050.00",
    role: "Buyer",
    status: [
      {
        variantStatus: "info",
        label: "Instant Withdrawal",
      },
    ],
  },
  {
    id: "13082181",
    trx: "The sale of Refeg",
    createdAt: "Aug 17,2024",
    amount: "$1,050.00",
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
    amount: "$1,050.00",
    role: "Buyer",
    status: [
      {
        variantStatus: "rest",
        label: "Cancelled",
      },
    ],
  },
  {
    id: "13082181",
    trx: "The sale of Refeg",
    createdAt: "Aug 17,2024",
    amount: "$1,050.00",
    role: "Buyer",
    status: [
      {
        variantStatus: "rest",
        label: "Cancelled",
      },
    ],
  },
];

// Dummy data Role
const userDataRole = [
  {
    id: 1,
    label: "Seller",
  },
  {
    id: 2,
    label: "Buyer",
  },
  {
    id: 3,
    label: "Broker",
  },
];

// Dummy data Price Range
const userDataPriceRange = [
  {
    id: 1,
    label: "Below 3,000",
  },
  {
    id: 2,
    label: "3,000 - 10,000",
  },
  {
    id: 3,
    label: "10,000 - 50,000",
  },
  {
    id: 4,
    label: "Above 50,000",
  },
];

// Dummy data Transaction Type
const userDataTrxType = [
  {
    id: 1,
    label: "A Domain Name",
  },
  {
    id: 2,
    label: "A Motor Vehicle",
  },
  {
    id: 3,
    label: "Milestone Transactions",
  },
  {
    id: 4,
    label: "Online Goods & Digital Items",
  },
  {
    id: 5,
    label: "Stock & Investment",
  },
  {
    id: 6,
    label: "Luxury Items",
  },
  {
    id: 7,
    label: "Real Estate",
  },
];

// Dummy content Tabs
const dataTabs = [
  {
    label: "All",
  },
  {
    label: "Active",
  },
  {
    label: "Completed",
  },
  {
    label: "Disputed",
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

const dataAddress = [
  {
    id: 1,
    label: "TP1CNSjCbi1jJ9Bvwqqg5pTpCvUcsom24F",
  },
  {
    id: 2,
    label: "TP1CNSjCbi1jJ9Bvwqqg5pTpCvUcsom42q",
  },
  {
    id: 3,
    label: "TP1CNSjCbi1jJ9Bvwqqg5pTpCvUcsom12p",
  },
];

const TransactionComplete = () => {
  const maxAmount = 200;
  const [amount, setAmount] = useState("");

  const [isFirstDialogOpen, setIsFirstDialogOpen] = useState(false);
  const [isSecondDialogOpen, setIsSecondDialogOpen] = useState(false);
  const [animate, setAnimate] = useState(false);

  // Handle Filter Role
  const [selectedUserRole, setSelectedUserRole] = useState();
  const [tempUserRole, setTempUserRole] = useState();
  const handleApplyRole = () => {
    setSelectedUserRole(tempUserRole);
  };

  // Handle Filter Price Range
  const [selectedUserPrice, setSelectedUserPrice] = useState();
  const [tempUserPrice, setTempUserPrice] = useState();
  const handleApplyPriceRange = () => {
    setSelectedUserPrice(tempUserPrice);
  };

  // Handle Filter Transaction Type
  const [selectedUserType, setSelectedUserType] = useState();
  const [tempUserType, setTempUserType] = useState();
  const handleApplyType = () => {
    setSelectedUserType(tempUserType);
  };

  const [dataNetwork, setDataNetwork] = useState([
    { label: "Tron (TRC20)", active: true },
    { label: "Ethereum (ERC-20)", active: false },
    { label: "Solana (SPL)", active: false },
    { label: "Polygon (MATIC)", active: false },
  ]);

  const navigate = useNavigate();

  const handleConfirmClick = () => {
    setIsFirstDialogOpen(false);
    setTimeout(() => {
      setIsSecondDialogOpen(true);
    }, 200);
  };

  useEffect(() => {
    if (isSecondDialogOpen) {
      const timer = setTimeout(() => {
        setAnimate(true);
      }, 0);
      return () => clearTimeout(timer);
    }
  }, [isSecondDialogOpen]);

  const handleMaxClick = () => {
    setAmount(maxAmount);
  };

  const handleChange = (e) => {
    let value = parseFloat(e.target.value);
    if (isNaN(value)) value = "";
    else if (value > maxAmount) value = maxAmount;

    setAmount(value);
  };

  const handleNetwork = (index) => {
    setDataNetwork((prev) =>
      prev.map((item, i) => ({ ...item, active: i === index }))
    );
  };

  return (
    <div className="p-4 h-full w-full">
      <h1 className="text-primary font-bold text-xl lg:text-3xl mb-6">
        Transactions
      </h1>
      <Tabs>
        {dataTabs.map((item, index) => (
          <Tab key={index} title={item.label}>
            <div className="bg-surface-0 border border-minimal rounded-xl p-4 overflow-x-hidden overflow-y-auto max-h-[calc(100dvh_-_200px)] lg:max-h-[calc(100dvh_-_166px)]">
              <div className="flex justify-between items-center mb-4 gap-x-6 gap-y-4 flex-wrap lg:flex-nowrap">
                <div className="flex gap-4 w-full lg:max-w-64">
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
                  <Dialog>
                    <DialogTrigger asChild>
                      <div className="min-h-10.5 min-w-10.5 border border-minimal rounded-full flex items-center justify-center lg:hidden cursor-pointer group">
                        <Icon
                          icon="mdi:filter-outline"
                          className="text-tertiary h-5 w-5 group-hover:text-secondary transition-all duration-300"
                        />
                      </div>
                    </DialogTrigger>
                    <DialogContent className="w-full flex flex-col bg-surface-0 bottom-0 h-[calc(100dvh_-_50px)] max-w-full border-minimal p-4 translate-y-0 top-auto rounded-bl-none rounded-br-none">
                      <DialogHeader>
                        <DialogTitle asChild>
                          <h2 className="text-primary text-left text-default">
                            Filter
                          </h2>
                        </DialogTitle>
                      </DialogHeader>
                      <div className="flex flex-col gap-4 text-left h-full">
                        <div className="flex flex-col gap-2">
                          <label className="font-medium text-sm text-primary">
                            Transaction Type
                          </label>
                          <Dropdown
                            placeholder="Select Type"
                            users={userDataTrxType}
                          />
                        </div>
                        <div className="flex flex-col gap-2">
                          <label className="font-medium text-sm text-primary">
                            Price
                          </label>
                          <Dropdown
                            placeholder="Select Price"
                            users={userDataPriceRange}
                          />
                        </div>
                        <div className="flex flex-col gap-2">
                          <label className="font-medium text-sm text-primary">
                            Role
                          </label>
                          <Dropdown
                            placeholder="Select Role"
                            users={userDataRole}
                          />
                        </div>
                      </div>
                      <DialogFooter className="flex-row">
                        <Button
                          title="Reset"
                          variant="outline"
                          className="flex-1"
                        />
                        <Button title="Apply" className="flex-1" />
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>
                <div className="w-full gap-4 items-center hidden lg:flex">
                  {/* Transaction Type */}
                  <Popover>
                    <PopoverTrigger>
                      <div
                        className={`py-2 px-3 rounded-full border border-dashed border-minimal flex items-center gap-2 ${
                          selectedUserType ? "bg-surface-1" : "bg-surface-0"
                        }`}
                      >
                        <Icon
                          icon="tabler:circle-plus-filled"
                          className="text-tertiary w-5 h-5"
                        />
                        <span
                          className={`font-medium text-sm ${
                            selectedUserType ? "text-primary" : "text-secondary"
                          }`}
                        >
                          {selectedUserType
                            ? selectedUserType.label
                            : "Transaction Type"}
                        </span>
                      </div>
                    </PopoverTrigger>
                    <PopoverContent>
                      <div className="bg-surface-0 min-w-80 border border-minimal rounded-xl p-4 flex flex-col gap-4 drop-shadow-(--drop-shadow-black) z-10 relative">
                        <div className="flex flex-col gap-2">
                          <span className="font-bold text-secondary text-xs">
                            Filter By Transaction Type
                          </span>
                          <Dropdown
                            placeholder="Select Type"
                            users={userDataTrxType}
                            defaultUser={tempUserType}
                            onSelect={setTempUserType}
                          />
                        </div>
                        <div className="flex gap-4 items-center">
                          <Button
                            variant="outline"
                            title="Reset"
                            className="w-full"
                          />
                          <Button
                            title="Apply"
                            className="w-full"
                            onClick={handleApplyType}
                          />
                        </div>
                      </div>
                    </PopoverContent>
                  </Popover>

                  {/* Price Range */}
                  <Popover>
                    <PopoverTrigger>
                      <div
                        className={`py-2 px-3 rounded-full border border-dashed border-minimal flex items-center gap-2 ${
                          selectedUserPrice ? "bg-surface-1" : "bg-surface-0"
                        }`}
                      >
                        <Icon
                          icon="tabler:circle-plus-filled"
                          className="text-tertiary w-5 h-5"
                        />
                        <span
                          className={`font-medium text-sm ${
                            selectedUserPrice
                              ? "text-primary"
                              : "text-secondary"
                          }`}
                        >
                          {selectedUserPrice
                            ? selectedUserPrice.label
                            : "Price Range"}
                        </span>
                      </div>
                    </PopoverTrigger>
                    <PopoverContent>
                      <div className="bg-surface-0 min-w-80 border border-minimal rounded-xl p-4 flex flex-col gap-4 drop-shadow-(--drop-shadow-black) z-10 relative">
                        <div className="flex flex-col gap-2">
                          <span className="font-bold text-secondary text-xs">
                            Filter By Price Range
                          </span>
                          <Dropdown
                            placeholder="Select Price"
                            users={userDataPriceRange}
                            defaultUser={tempUserPrice}
                            onSelect={setTempUserPrice}
                          />
                        </div>
                        <div className="flex gap-4 items-center">
                          <Button
                            variant="outline"
                            title="Reset"
                            className="w-full"
                          />
                          <Button
                            title="Apply"
                            className="w-full"
                            onClick={handleApplyPriceRange}
                          />
                        </div>
                      </div>
                    </PopoverContent>
                  </Popover>

                  {/* Role */}
                  <Popover>
                    <PopoverTrigger>
                      <div
                        className={`py-2 px-3 rounded-full border border-dashed border-minimal flex items-center gap-2 ${
                          selectedUserRole ? "bg-surface-1" : "bg-surface-0"
                        }`}
                      >
                        <Icon
                          icon="tabler:circle-plus-filled"
                          className="text-tertiary w-5 h-5"
                        />
                        <span
                          className={`font-medium text-sm ${
                            selectedUserRole ? "text-primary" : "text-secondary"
                          }`}
                        >
                          {selectedUserRole ? selectedUserRole.label : "Role"}
                        </span>
                      </div>
                    </PopoverTrigger>
                    <PopoverContent>
                      <div className="bg-surface-0 min-w-80 border border-minimal rounded-xl p-4 flex flex-col gap-4 drop-shadow-(--drop-shadow-black) z-10 relative">
                        <div className="flex flex-col gap-2">
                          <span className="font-bold text-secondary text-xs">
                            Filter By Role
                          </span>
                          <Dropdown
                            placeholder="Select Role"
                            users={userDataRole}
                            defaultUser={tempUserRole}
                            onSelect={setTempUserRole}
                          />
                        </div>
                        <div className="flex gap-4 items-center">
                          <Button
                            variant="outline"
                            title="Reset"
                            className="w-full"
                          />
                          <Button
                            title="Apply"
                            className="w-full"
                            onClick={handleApplyRole}
                          />
                        </div>
                      </div>
                    </PopoverContent>
                  </Popover>
                </div>
                <span className="text-secondary text-sm w-fit lg:text-right whitespace-pre">
                  You are viewing <b>10</b> of <b>64</b> enquiries
                </span>
              </div>
              <div className="w-full overflow-x-auto">
                <table className="border border-minimal rounded-xl border-separate xl:table-fixed w-full border-spacing-0 table-custom">
                  <thead className="bg-primary-0/10">
                    <tr>
                      <th className="py-3 px-6 first:pl-4 last:pr-4 relative">
                        <div className="flex gap-1 items-center">
                          <span className="text-secondary font-bold">ID</span>
                          <Icon
                            icon="uil:arrow-down"
                            className="text-secondary"
                          />
                        </div>
                      </th>
                      <th className="py-3 px-6 first:pl-4 last:pr-4 relative">
                        <div className="flex gap-1 items-center">
                          <span className="text-secondary font-bold">
                            Transaction
                          </span>
                          <Icon
                            icon="uil:arrow-down"
                            className="text-secondary"
                          />
                        </div>
                      </th>
                      <th className="py-3 px-6 first:pl-4 last:pr-4 relative">
                        <div className="flex gap-1 items-center">
                          <span className="text-secondary font-bold">
                            Created
                          </span>
                          <Icon
                            icon="uil:arrow-down"
                            className="text-secondary"
                          />
                        </div>
                      </th>
                      <th className="py-3 px-6 first:pl-4 last:pr-4 relative">
                        <div className="flex gap-1 items-center">
                          <span className="text-secondary font-bold">
                            Amount
                          </span>
                          <Icon
                            icon="uil:arrow-down"
                            className="text-secondary"
                          />
                        </div>
                      </th>
                      <th className="py-3 px-6 first:pl-4 last:pr-4 relative">
                        <div className="flex gap-1 items-center">
                          <span className="text-secondary font-bold">Role</span>
                          <Icon
                            icon="uil:arrow-down"
                            className="text-secondary"
                          />
                        </div>
                      </th>
                      <th className="py-3 px-6 first:pl-4 last:pr-4 relative w-54">
                        <div className="flex gap-1 items-center">
                          <span className="text-secondary font-bold">
                            Status
                          </span>
                          <Icon
                            icon="uil:arrow-down"
                            className="text-secondary"
                          />
                        </div>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {dataDummyTable.map((item, index) => (
                      <tr
                        key={index}
                        onClick={() =>
                          index === 4
                            ? setIsFirstDialogOpen(true)
                            : navigate(item.to)
                        }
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
                          <p className="text-primary text-sm">
                            {item.createdAt}
                          </p>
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
              {/* First Dialog */}
              <Dialog
                open={isFirstDialogOpen}
                onOpenChange={setIsFirstDialogOpen}
              >
                <DialogContent className="p-0 gap-0 sm:max-w-150">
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
                        <Dropdown
                          users={dataAsset}
                          placeholder="Select Asset"
                        />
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

              {/* Second Dialog */}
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
                              <Icon
                                icon="tabler:copy"
                                className="text-primary"
                              />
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
              </Dialog>
            </div>
          </Tab>
        ))}
      </Tabs>
    </div>
  );
};

export default TransactionComplete;
