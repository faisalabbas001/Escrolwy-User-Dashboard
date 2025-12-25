import { useNavigate } from "react-router-dom";
import Button from "../../components/Button";
import { Tabs, Tab } from "../../components/Tabs";
import Input from "../../components/Input";
import Dropdown from "../../components/Dropdown";
import { Link } from "react-router-dom";
import logo from "../../assets/icons/logo.svg";
import { Icon } from "@iconify/react";
// import { Checkbox } from "@/components/ui/checkbox";
// import currencyBinance from "../../assets/icons/currency/binance.svg";
// import currencyBitcoin from "../../assets/icons/currency/bitcoin.svg";
// import currencyCardano from "../../assets/icons/currency/cardano.svg";
// import currencyDoge from "../../assets/icons/currency/doge.svg";
// import currencyEthereum from "../../assets/icons/currency/ethereum.svg";
// import currencyLtc from "../../assets/icons/currency/ltc.svg";
// import currencySolana from "../../assets/icons/currency/solana.svg";
// import currencyUsd from "../../assets/icons/currency/usd.svg";
// import currencyXrp from "../../assets/icons/currency/xrp.svg";
import currencyTether from "../../assets/icons/currency/tether.svg";
import currencyUsdc from "../../assets/icons/currency/usdc.svg";
import iconInfo from "../../assets/icons/info-icon-rect.svg";
import logoOverlay from "../../assets/icons/logo-overlay.svg";
import imgEnglish from "../../assets/icons/country/english.svg";
import imgCanada from "../../assets/icons/country/canada.svg";
import imgEuro from "../../assets/icons/country/euro.svg";
import imgUae from "../../assets/icons/country/uae.svg";
import imgChina from "../../assets/icons/country/china.svg";
import imgJapan from "../../assets/icons/country/japan.svg";
import imgAustralia from "../../assets/icons/country/australia.svg";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

import useMediaQuery from "../../lib/useMediaQuery";

const dataPrice = [
  {
    id: 1,
    label: "USD",
    img: imgEnglish,
  },
  {
    id: 2,
    label: "CAD",
    img: imgCanada,
  },
  {
    id: 3,
    label: "EUR",
    img: imgEuro,
  },
  {
    id: 4,
    label: "AED",
    img: imgUae,
  },
  {
    id: 5,
    label: "CNY",
    img: imgChina,
  },
  {
    id: 6,
    label: "JPY",
    img: imgJapan,
  },
  {
    id: 7,
    label: "AUD",
    img: imgAustralia,
  },
];

const dataCurrency = [
  {
    id: 1,
    label: "USDT",
    img: currencyTether,
  },
  {
    id: 2,
    label: "USDC",
    img: currencyUsdc,
  },
];

const dataCategory = [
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

const dataDisclosure = [
  {
    id: 1,
    label: "Confidential",
  },
  {
    id: 2,
    label: "Normal",
  },
  {
    id: 3,
    label: "Default",
  },
];

const dataInspection = [
  {
    id: 1,
    label: "Hours",
  },
  {
    id: 2,
    label: "Days",
  },
];

const StartTransaction = () => {
  const navigate = useNavigate();

  // const handleClick = () => {
  //   navigate("/transaction/transaction-create");
  // };
  const handleClickPovBuyer = () => {
    navigate("/detail-trx/buyer");
  };
  const handleClickPovSeller = () => {
    navigate("/detail-trx/seller");
  };
  const handleClickPovBroker = () => {
    navigate("/detail-trx/broker");
  };

  const isMobile = useMediaQuery("(max-width: 64rem)");
  return (
    <div className="p-4 h-dvh w-full overflow-y-auto">
      <div className="flex flex-col gap-4">
        <div className="flex justify-between items-center bg-surface-0 border border-minimal rounded-xl px-3 py-4">
          <div className="flex items-center gap-3">
            <img src={logo} alt="Escrowly" className="user-drag-none" />
            <p className="font-bold text-xl text-primary">Escrowly</p>
          </div>
          <Link to="/transaction">
            <Icon icon="tabler:x" className="text-secondary w-6 h-6" />
          </Link>
        </div>
        <div className="border border-minimal p-4 lg:p-6 rounded-xl bg-surface-0 max-w-175 w-full 4xl mx-auto relative overflow-hidden">
          <div className="flex flex-col gap-6 z-10 relative">
            <div className="flex flex-col gap-2.5">
              <h3 className="text-primary font-bold text-xl lg:text-2xl text-center">
                Start a Transaction
              </h3>
            </div>
            <Tabs variant="pills">
              <Tab title={isMobile ? "Buyer" : "I'm a Buyer"}>
                <div className="flex flex-col gap-6">
                  {/* Transaction Details */}
                  <div className="bg-surface-1 rounded-xl p-4">
                    <div className="flex justify-between items-center mb-3">
                      <p className="text-primary font-bold">
                        Transaction Details
                      </p>
                      <div className="bg-surface-0 border border-minimal py-1 px-3 rounded-xl text-secondary font-medium text-xs lg:text-sm">
                        I am Buying
                      </div>
                    </div>
                    <div className="flex flex-col gap-4">
                      <div className="flex flex-col gap-2">
                        <label className="font-medium text-sm text-primary">
                          Transaction Title
                        </label>
                        <Input type="text" placeholder="Title" />
                      </div>
                      <div className="flex items-center gap-4 flex-wrap lg:flex-nowrap">
                        <div className="flex flex-col gap-2 w-full">
                          <label className="font-medium text-sm text-primary">
                            Currency
                          </label>
                          <Dropdown users={dataCurrency} placeholder="Select" />
                        </div>
                        <div className="flex flex-col gap-2 w-full">
                          <label className="font-medium text-sm text-primary">
                            Inspection Period
                          </label>
                          <div className="flex items-center rounded-xl bg-surface-0 border border-minimal outline outline-transparent focus:ring-2 focus:ring-primary-500">
                            <input
                              type="number"
                              placeholder="1"
                              className="w-full pl-4 pr-3 py-3 border-r border-r-minimal outline-0 text-sm placeholder:text-secondary"
                            />

                            <Dropdown
                              users={dataInspection}
                              placeholder="Days"
                              className="min-w-34 border-0 rounded-tl-none rounded-bl-none"
                              icon="mdi:chevron-up-down"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Item Details */}
                  <div className="bg-surface-1 rounded-xl p-4">
                    <p className="text-primary font-bold mb-3">Item Details</p>
                    <div className="flex flex-col gap-4">
                      <div className="flex items-center gap-4 flex-wrap lg:flex-nowrap">
                        <div className="flex flex-col gap-2 w-full">
                          <label className="font-medium text-sm text-primary">
                            Item Name
                          </label>
                          <Input type="text" placeholder="Item name" />
                        </div>
                        <div className="flex flex-col gap-2 w-full">
                          <label className="font-medium text-sm text-primary">
                            Price
                          </label>
                          <div className="flex items-center rounded-xl bg-surface-0 border border-minimal outline outline-transparent focus:ring-2 focus:ring-primary-500">
                            <input
                              type="number"
                              placeholder="$0.00"
                              className="w-full pl-4 pr-3 py-3 border-r border-r-minimal outline-0 text-sm placeholder:text-secondary"
                            />

                            <Dropdown
                              users={dataPrice}
                              placeholder="Currency"
                              className="min-w-34 border-0 rounded-tl-none rounded-bl-none"
                            />
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="font-medium text-sm text-primary">
                          Item Category
                        </label>
                        <Dropdown
                          users={dataCategory}
                          placeholder="Select Category"
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <div className="flex items-center gap-2 flex-1">
                          <label className="font-medium text-sm text-primary">
                            Item Description
                          </label>
                          <TooltipProvider>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <img src={iconInfo} alt="Item Description" />
                              </TooltipTrigger>
                              <TooltipContent>
                                <p>Lorem Ipsum</p>
                              </TooltipContent>
                            </Tooltip>
                          </TooltipProvider>
                        </div>
                        <Input type="text" placeholder="Description" />
                      </div>
                    </div>
                  </div>

                  {/* Seller Details */}
                  <div className="bg-surface-1 rounded-xl p-4">
                    <p className="text-primary font-bold mb-3">
                      Seller Details
                    </p>
                    <div className="flex flex-col gap-4">
                      <div className="flex items-center gap-4 flex-wrap lg:flex-nowrap">
                        <div className="flex flex-col gap-2 w-full">
                          <label className="font-medium text-sm text-primary">
                            Email
                          </label>
                          <Input type="email" placeholder="Email" />
                        </div>
                        <div className="flex flex-col gap-2 w-full">
                          <label className="font-medium text-sm text-primary">
                            Phone Number{" "}
                            <span className="text-secondary">(optional)</span>
                          </label>
                          <Input type="number" placeholder="Phone Number" />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Transaction Summary */}
                  <div className="bg-surface-1 rounded-xl p-4">
                    <div className="flex justify-between items-center mb-3 flex-wrap lg:flex-nowrap gap-y-2">
                      <p className="text-primary font-bold">
                        Transaction Summary
                      </p>
                      <Link to="#" className="text-primary-500 text-sm">
                        How the totals are calculated?
                      </Link>
                    </div>
                    <div className="flex flex-col gap-4">
                      <div className="flex items-center justify-between">
                        <p className="text-primary w-full text-sm">Subtotal:</p>
                        <p className="text-primary w-full text-sm text-right">
                          $1,000.00
                        </p>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="text-primary w-full flex items-center gap-3">
                          <p className="text-primary text-sm">
                            Escrowly fee paid by:
                          </p>
                          <div className="flex items-center gap-1">
                            <p className="font-semibold text-primary-500 text-sm">
                              Buyer
                            </p>
                            <Icon
                              icon="tabler:chevron-down"
                              className="text-secondary w-4 h-4"
                            />
                          </div>
                        </div>
                        <p className="text-primary text-sm text-right">
                          $50.00
                        </p>
                      </div>
                      <hr className="border-minimal" />
                      <div className="flex items-center justify-between">
                        <p className="text-primary w-full text-sm">
                          Buyer price:
                        </p>
                        <p className="text-primary w-full text-sm text-right">
                          $1,050.00
                        </p>
                      </div>
                      <div className="flex items-center justify-between">
                        <p className="text-primary w-full text-sm">
                          Seller proceeds:
                        </p>
                        <p className="text-primary w-full text-sm text-right">
                          $1,000.00
                        </p>
                      </div>
                    </div>
                  </div>

                  <label
                    htmlFor="terms"
                    className="text-xs lg:text-sm peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-primary"
                  >
                    By proceeding, you agree to the Escrowly {""}
                    <Link to="#" className="text-primary-500">
                      Policy
                    </Link>
                  </label>
                  <Button
                    title="Start Transaction"
                    className="w-full"
                    onClick={handleClickPovBuyer}
                  />
                </div>
              </Tab>
              <Tab title={isMobile ? "Seller" : "I'm a Seller"}>
                <div className="flex flex-col gap-6">
                  {/* Transaction Details */}
                  <div className="bg-surface-1 rounded-xl p-4">
                    <div className="flex justify-between items-center mb-3">
                      <p className="text-primary font-bold">
                        Transaction Details
                      </p>
                      <div className="bg-surface-0 border border-minimal py-1 px-3 rounded-xl text-secondary font-medium text-xs lg:text-sm">
                        I am Selling
                      </div>
                    </div>
                    <div className="flex flex-col gap-4">
                      <div className="flex flex-col gap-2">
                        <label className="font-medium text-sm text-primary">
                          Transaction Title
                        </label>
                        <Input type="text" placeholder="Title" />
                      </div>
                      <div className="flex items-center gap-4 flex-wrap lg:flex-nowrap">
                        <div className="flex flex-col gap-2 w-full">
                          <label className="font-medium text-sm text-primary">
                            Currency
                          </label>
                          <Dropdown users={dataCurrency} placeholder="Select" />
                        </div>
                        <div className="flex flex-col gap-2 w-full">
                          <label className="font-medium text-sm text-primary">
                            Inspection Period
                          </label>
                          <div className="flex items-center rounded-xl bg-surface-0 border border-minimal outline outline-transparent focus:ring-2 focus:ring-primary-500">
                            <input
                              type="number"
                              placeholder="1"
                              className="w-full pl-4 pr-3 py-3 border-r border-r-minimal outline-0 text-sm placeholder:text-secondary"
                            />

                            <Dropdown
                              users={dataInspection}
                              placeholder="Days"
                              className="min-w-34 border-0 rounded-tl-none rounded-bl-none"
                              icon="mdi:chevron-up-down"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Item Details */}
                  <div className="bg-surface-1 rounded-xl p-4">
                    <p className="text-primary font-bold mb-3">Item Details</p>
                    <div className="flex flex-col gap-4">
                      <div className="flex items-center gap-4 flex-wrap lg:flex-nowrap">
                        <div className="flex flex-col gap-2 w-full">
                          <label className="font-medium text-sm text-primary">
                            Item Name
                          </label>
                          <Input type="text" placeholder="Item name" />
                        </div>
                        <div className="flex flex-col gap-2 w-full">
                          <label className="font-medium text-sm text-primary">
                            Price
                          </label>
                          <div className="flex items-center rounded-xl bg-surface-0 border border-minimal outline outline-transparent focus:ring-2 focus:ring-primary-500">
                            <input
                              type="number"
                              placeholder="$0.00"
                              className="w-full pl-4 pr-3 py-3 border-r border-r-minimal outline-0 text-sm placeholder:text-secondary"
                            />

                            <Dropdown
                              users={dataPrice}
                              placeholder="Currency"
                              className="min-w-34 border-0 rounded-tl-none rounded-bl-none"
                            />
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="font-medium text-sm text-primary">
                          Item Category
                        </label>
                        <Dropdown
                          users={dataCategory}
                          placeholder="Select Category"
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <div className="flex items-center gap-2 flex-1">
                          <label className="font-medium text-sm text-primary">
                            Item Description
                          </label>
                          <TooltipProvider>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <img src={iconInfo} alt="Item Description" />
                              </TooltipTrigger>
                              <TooltipContent>
                                <p>Lorem Ipsum</p>
                              </TooltipContent>
                            </Tooltip>
                          </TooltipProvider>
                        </div>
                        <Input type="text" placeholder="Description" />
                      </div>
                    </div>
                  </div>

                  {/* Buyer Details */}
                  <div className="bg-surface-1 rounded-xl p-4">
                    <p className="text-primary font-bold mb-3">Buyer Details</p>
                    <div className="flex flex-col gap-4">
                      <div className="flex items-center gap-4 flex-wrap lg:flex-nowrap">
                        <div className="flex flex-col gap-2 w-full">
                          <label className="font-medium text-sm text-primary">
                            Email
                          </label>
                          <Input type="email" placeholder="Email" />
                        </div>
                        <div className="flex flex-col gap-2 w-full">
                          <label className="font-medium text-sm text-primary">
                            Phone Number{" "}
                            <span className="text-secondary">(optional)</span>
                          </label>
                          <Input type="number" placeholder="Phone Number" />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Transaction Summary */}
                  <div className="bg-surface-1 rounded-xl p-4">
                    <div className="flex justify-between items-center mb-3 flex-wrap lg:flex-nowrap gap-y-2">
                      <p className="text-primary font-bold">
                        Transaction Summary
                      </p>
                      <Link to="#" className="text-primary-500 text-sm">
                        How the totals are calculated?
                      </Link>
                    </div>
                    <div className="flex flex-col gap-4">
                      <div className="flex items-center justify-between">
                        <p className="text-primary w-full text-sm">Subtotal:</p>
                        <p className="text-primary w-full text-sm text-right">
                          $1,000.00
                        </p>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="text-primary w-full flex items-center gap-3">
                          <p className="text-primary text-sm">
                            Escrowly fee paid by:
                          </p>
                          <div className="flex items-center gap-1">
                            <p className="font-semibold text-primary-500 text-sm">
                              Buyer
                            </p>
                            <Icon
                              icon="tabler:chevron-down"
                              className="text-secondary w-4 h-4"
                            />
                          </div>
                        </div>
                        <p className="text-primary text-sm text-right">
                          $50.00
                        </p>
                      </div>
                      <hr className="border-minimal" />
                      <div className="flex items-center justify-between">
                        <p className="text-primary w-full text-sm">
                          Buyer price:
                        </p>
                        <p className="text-primary w-full text-sm text-right">
                          $1,050.00
                        </p>
                      </div>
                      <div className="flex items-center justify-between">
                        <p className="text-primary w-full text-sm">
                          Seller proceeds:
                        </p>
                        <p className="text-primary w-full text-sm text-right">
                          $1,000.00
                        </p>
                      </div>
                    </div>
                  </div>

                  <label
                    htmlFor="terms"
                    className="text-xs lg:text-sm peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-primary"
                  >
                    By proceeding, you agree to the Escrowly {""}
                    <Link to="#" className="text-primary-500">
                      Policy
                    </Link>
                  </label>
                  <Button
                    title="Start Transaction"
                    className="w-full"
                    onClick={handleClickPovSeller}
                  />
                </div>
              </Tab>
              <Tab title={isMobile ? "Broker" : "I'm a Broker"}>
                <div className="flex flex-col gap-6">
                  {/* Transaction Details */}
                  <div className="bg-surface-1 rounded-xl p-4">
                    <div className="flex justify-between items-center mb-3">
                      <p className="text-primary font-bold">
                        Transaction Details
                      </p>
                      <div className="bg-surface-0 border border-minimal py-1 px-3 rounded-xl text-secondary font-medium text-xs lg:text-sm">
                        I am Brokering
                      </div>
                    </div>
                    <div className="flex flex-col gap-4">
                      <div className="flex flex-col gap-2">
                        <label className="font-medium text-sm text-primary">
                          Transaction Title
                        </label>
                        <Input type="text" placeholder="Title" />
                      </div>
                      <div className="flex items-center gap-4 flex-wrap lg:flex-nowrap">
                        <div className="flex flex-col gap-2 w-full">
                          <label className="font-medium text-sm text-primary">
                            Currency
                          </label>
                          <Dropdown users={dataCurrency} placeholder="Select" />
                        </div>
                        <div className="flex flex-col gap-2 w-full">
                          <label className="font-medium text-sm text-primary">
                            Inspection Period
                          </label>
                          <div className="flex items-center rounded-xl bg-surface-0 border border-minimal outline outline-transparent focus:ring-2 focus:ring-primary-500">
                            <input
                              type="number"
                              placeholder="1"
                              className="w-full pl-4 pr-3 py-3 border-r border-r-minimal outline-0 text-sm placeholder:text-secondary"
                            />

                            <Dropdown
                              users={dataInspection}
                              placeholder="Days"
                              className="min-w-34 border-0 rounded-tl-none rounded-bl-none"
                              icon="mdi:chevron-up-down"
                            />
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col gap-2 w-full">
                        <label className="font-medium text-sm text-primary">
                          Transaction Disclosure
                        </label>
                        <Dropdown users={dataDisclosure} placeholder="Select" />
                      </div>
                      <div className="bg-primary-transparent rounded-xl p-4 relative border border-minimal overflow-hidden">
                        <div className="flex flex-col gap-1">
                          <div className="flex gap-2 items-center">
                            <Icon
                              icon="material-symbols:info-rounded"
                              className="text-primary-500 h-4 w-4 lg:h-5 lg:w-5"
                            />
                            <p className="font-semibold text-primary text-xs lg:text-sm">
                              Confidential Transaction Enabled
                            </p>
                          </div>
                          <p className="text-xs lg:text-sm text-secondary">
                            If you set the Transaction Disclosure as
                            confidential, the email addresses of both the Buyer
                            and Seller will be hidden.
                          </p>
                        </div>
                        <img
                          src={logoOverlay}
                          alt="Escrowly"
                          className="absolute w-53.75 h-53.75 top-1/2 -translate-y-1/2 -right-15 z-0 user-drag-none"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Item Details */}
                  <div className="bg-surface-1 rounded-xl p-4">
                    <p className="text-primary font-bold mb-3">Item Details</p>
                    <div className="flex flex-col gap-4">
                      <div className="flex items-center gap-4 flex-wrap lg:flex-nowrap">
                        <div className="flex flex-col gap-2 w-full">
                          <label className="font-medium text-sm text-primary">
                            Item Name
                          </label>
                          <Input type="text" placeholder="Item name" />
                        </div>
                        <div className="flex flex-col gap-2 w-full">
                          <label className="font-medium text-sm text-primary">
                            Price
                          </label>
                          <div className="flex items-center rounded-xl bg-surface-0 border border-minimal outline outline-transparent focus:ring-2 focus:ring-primary-500">
                            <input
                              type="number"
                              placeholder="$0.00"
                              className="w-full pl-4 pr-3 py-3 border-r border-r-minimal outline-0 text-sm placeholder:text-secondary"
                            />

                            <Dropdown
                              users={dataPrice}
                              placeholder="Currency"
                              className="min-w-34 border-0 rounded-tl-none rounded-bl-none"
                            />
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="font-medium text-sm text-primary">
                          Item Category
                        </label>
                        <Dropdown
                          users={dataCategory}
                          placeholder="Select Category"
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <div className="flex items-center gap-2 flex-1">
                          <label className="font-medium text-sm text-primary">
                            Item Description
                          </label>
                          <TooltipProvider>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <img src={iconInfo} alt="Item Description" />
                              </TooltipTrigger>
                              <TooltipContent>
                                <p>Lorem Ipsum</p>
                              </TooltipContent>
                            </Tooltip>
                          </TooltipProvider>
                        </div>
                        <Input type="text" placeholder="Description" />
                      </div>
                    </div>
                  </div>

                  {/* Seller Details */}
                  <div className="bg-surface-1 rounded-xl p-4">
                    <p className="text-primary font-bold mb-3">
                      Seller Details
                    </p>
                    <div className="flex flex-col gap-4">
                      <div className="flex items-center gap-4 flex-wrap lg:flex-nowrap">
                        <div className="flex flex-col gap-2 w-full">
                          <label className="font-medium text-sm text-primary">
                            Email
                          </label>
                          <Input type="email" placeholder="Email" />
                        </div>
                        <div className="flex flex-col gap-2 w-full">
                          <label className="font-medium text-sm text-primary">
                            Phone Number{" "}
                            <span className="text-secondary">(optional)</span>
                          </label>
                          <Input type="number" placeholder="Phone Number" />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Buyer Details */}
                  <div className="bg-surface-1 rounded-xl p-4">
                    <p className="text-primary font-bold mb-3">Buyer Details</p>
                    <div className="flex flex-col gap-4">
                      <div className="flex items-center gap-4 flex-wrap lg:flex-nowrap">
                        <div className="flex flex-col gap-2 w-full">
                          <label className="font-medium text-sm text-primary">
                            Email
                          </label>
                          <Input type="email" placeholder="Email" />
                        </div>
                        <div className="flex flex-col gap-2 w-full">
                          <label className="font-medium text-sm text-primary">
                            Phone Number{" "}
                            <span className="text-secondary">(optional)</span>
                          </label>
                          <Input type="number" placeholder="Phone Number" />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Transaction Summary */}
                  <div className="bg-surface-1 rounded-xl p-4">
                    <div className="flex justify-between items-center mb-3 flex-wrap lg:flex-nowrap gap-y-2">
                      <p className="text-primary font-bold">
                        Transaction Summary
                      </p>
                      <Link to="#" className="text-primary-500 text-sm">
                        How the totals are calculated?
                      </Link>
                    </div>
                    <div className="flex flex-col gap-4">
                      <div className="flex items-center justify-between">
                        <p className="text-primary w-full text-sm">Subtotal:</p>
                        <p className="text-primary w-full text-sm text-right">
                          $1,000.00
                        </p>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="text-primary w-full flex items-center gap-3">
                          <p className="text-primary text-sm">
                            Escrowly fee paid by:
                          </p>
                          <div className="flex items-center gap-1">
                            <p className="font-semibold text-primary-500 text-sm">
                              Buyer
                            </p>
                            <Icon
                              icon="tabler:chevron-down"
                              className="text-secondary w-4 h-4"
                            />
                          </div>
                        </div>
                        <p className="text-primary text-sm text-right">
                          $50.00
                        </p>
                      </div>
                      <hr className="border-minimal" />
                      <div className="flex items-center justify-between">
                        <p className="text-primary w-full text-sm">
                          Buyer price:
                        </p>
                        <p className="text-primary w-full text-sm text-right">
                          $1,050.00
                        </p>
                      </div>
                      <div className="flex items-center justify-between">
                        <p className="text-primary w-full text-sm">
                          Seller proceeds:
                        </p>
                        <p className="text-primary w-full text-sm text-right">
                          $1,000.00
                        </p>
                      </div>
                    </div>
                  </div>

                  <label
                    htmlFor="terms"
                    className="text-xs lg:text-sm peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-primary"
                  >
                    By proceeding, you agree to the Escrowly {""}
                    <Link to="#" className="text-primary-500">
                      Policy
                    </Link>
                  </label>
                  <Button
                    title="Start Transaction"
                    className="w-full"
                    onClick={handleClickPovBroker}
                  />
                </div>
              </Tab>
            </Tabs>
          </div>
          <img
            src={logoOverlay}
            alt="Start a Transaction"
            className="user-drag-none absolute -top-8 -right-19 z-0 w-68 h-68"
          />
        </div>
      </div>
    </div>
  );
};

export default StartTransaction;
