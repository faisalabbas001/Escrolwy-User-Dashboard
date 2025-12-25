import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../../components/Button";
import Stepper from "../../components/Stepper";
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
import iconLoaderGrey from "../../assets/icons/stepper/loader-grey.svg";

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

const dataNetwork = [
  {
    id: 1,
    label: "TRX Tron (TRC20)",
  },
  {
    id: 2,
    label: "TRX Tron (TRC21)",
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

const dataStep = [
  {
    title: "Payment",
    icon: iconLoaderGrey,
  },
  {
    title: "Escrowly",
    icon: iconLoaderGrey,
  },
  {
    title: "Confirm",
    icon: iconLoaderGrey,
  },
];

const Payment = () => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/detail-trx/complete");
  };

  // const [dataNetwork, setDataNetwork] = useState([
  //   { label: "Tron (TRC20)", active: true },
  //   { label: "Ethereum (ERC-20)", active: false },
  //   { label: "Solana (SPL)", active: false },
  //   { label: "Polygon (MATIC)", active: false },
  // ]);

  // const handleNetwork = (index) => {
  //   setDataNetwork((prev) =>
  //     prev.map((item, i) => ({ ...item, active: i === index }))
  //   );
  // };

  const [currentStep, setCurrentStep] = useState(0);

  return (
    <div className="p-4 h-dvh w-full overflow-y-auto">
      <div className="flex flex-col gap-4">
        <div className="flex justify-between items-center bg-surface-0 border border-minimal rounded-xl px-3 py-4">
          <div className="flex items-center gap-3">
            <img src={logo} alt="Escrowly" className="user-drag-none" />
            <p className="font-bold text-xl text-primary">Escrowly</p>
          </div>
          <Link to="/detail-trx/buyer">
            <Icon icon="tabler:x" className="text-secondary w-6 h-6" />
          </Link>
        </div>
        <div className="flex items-stretch gap-7 flex-wrap lg:flex-nowrap">
          <div className="bg-surface-0 border border-minimal rounded-xl p-4 lg:p-6 w-full">
            <h3 className="text-primary font-bold text-xl lg:text-2xl text-center mb-4">
              {currentStep === dataStep.length - 1
                ? "Confirm Details"
                : "Choose your transfer type"}
            </h3>
            {currentStep === dataStep.length - 1 ? (
              <p className="mt-2.5 text-secondary text-center text-sm">
                Review your transaction details before agreeing and viewing the
                wire instructions.
              </p>
            ) : (
              ""
            )}

            <Stepper
              steps={dataStep}
              clickableIcons
              onStepChange={setCurrentStep}
            >
              {/* Payment */}
              <div className="flex flex-col gap-4 mt-6">
                <p className="font-semibold text-primary">
                  Choose transfer type
                </p>
                <div className="flex flex-col gap-2 w-full">
                  <label className="font-medium text-sm text-primary">
                    Asset
                  </label>
                  <Dropdown users={dataCurrency} placeholder="Select" />
                </div>
                <div className="flex flex-col gap-2 w-full">
                  <label className="font-medium text-sm text-primary">
                    Network
                  </label>
                  <Dropdown users={dataNetwork} placeholder="Select" />
                  {/* <div className="flex gap-3 lg:gap-6 flex-wrap lg:flex-nowrap">
                    {dataNetwork.map((item, index) => (
                      <div
                        key={index}
                        onClick={() => handleNetwork(index)}
                        className={`py-2 px-4 rounded-xl border font-semibold cursor-pointer transition-all duration-300 text-sm ${
                          item.active == true
                            ? "bg-primary-0 text-primary-500 border-primary-500"
                            : "border-minimal bg-surface-0 text-secondary"
                        }`}
                      >
                        {item.label}
                      </div>
                    ))}
                  </div> */}
                </div>
                <div className="flex flex-col gap-2 w-full">
                  <label className="font-medium text-sm text-primary">
                    Address
                  </label>
                  <Dropdown users={dataAddress} placeholder="Select" />
                </div>
                <Button title="Continue Payment" />
              </div>

              {/* Escrowly */}
              <div className="flex flex-col gap-4 mt-6">
                <p className="font-semibold text-primary">
                  Choose transfer type
                </p>
                <div className="flex flex-col gap-2 w-full">
                  <label className="font-medium text-sm text-primary">
                    Asset
                  </label>
                  <Dropdown users={dataCurrency} placeholder="Select" />
                </div>
                <div className="flex flex-col gap-2 w-full">
                  <label className="font-medium text-sm text-primary">
                    Network
                  </label>
                  <Dropdown users={dataNetwork} placeholder="Select" />
                  {/* <div className="flex gap-3 lg:gap-6 flex-wrap lg:flex-nowrap">
                    {dataNetwork.map((item, index) => (
                      <div
                        key={index}
                        onClick={() => handleNetwork(index)}
                        className={`py-2 px-4 rounded-xl border font-semibold text-sm cursor-pointer transition-all duration-300 ${
                          item.active == true
                            ? "bg-primary-0 text-primary-500 border-primary-500"
                            : "border-minimal bg-surface-0 text-secondary"
                        }`}
                      >
                        {item.label}
                      </div>
                    ))}
                  </div> */}
                </div>
                <div className="flex flex-col gap-2 w-full">
                  <label className="font-medium text-sm text-primary">
                    Address
                  </label>
                  <Dropdown users={dataAddress} placeholder="Select" />
                </div>
                <Button title="Continue Payment" />
              </div>

              {/* Confirm */}
              <div className="flex flex-col gap-4 mt-6">
                <div className="p-4 border border-minimal rounded-xl">
                  <div className="flex flex-col gap-4">
                    <p className="text-primary font-bold">Payment Method</p>
                    <div className="border border-minimal p-4 rounded-xl bg-surface-1">
                      <div className="flex items-center gap-4">
                        <div className="bg-surface-1 rounded-xl hidden lg:flex items-center justify-center w-12 h-12">
                          <img
                            src={currencyTether}
                            alt="USDT Tether USD"
                            className="w-6 h-6 lg:w-8 lg:h-8"
                          />
                        </div>
                        <div className="flex flex-col gap-1 flex-1">
                          <div className="flex items-center gap-3">
                            <p className="text-primary font-medium text-sm lg:text-default">
                              USDT Tether USD
                            </p>
                            <div className="bg-primary-0 text-primary-500 py-1 px-2 rounded-xl font-medium text-xs lg:text-sm">
                              TRC20
                            </div>
                          </div>
                          <p className="text-secondary text-sm wrap-anywhere">
                            TP1CNSjCbi1jJ9Bvwqqg5pTpCvUcsom24F
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="p-4 border border-minimal rounded-xl">
                  <div className="flex flex-col gap-4">
                    <p className="text-primary font-bold">Payment Amount</p>
                    <p className="text-secondary text-sm">$1,1075,00 USD</p>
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
                <Button title="Pay Now" onClick={handleClick} />
              </div>
            </Stepper>
          </div>
          <div className="w-full lg:w-0.25 bg-minimal">
            <div className="h-0.25 lg:h-full"></div>
          </div>
          <div className="p-3 bg-surface-0 border border-minimal rounded-xl w-full max-w-full lg:max-w-125 h-fit">
            <div className="flex flex-col gap-4">
              <p className="text-primary font-bold text-lg">
                Transaction Details
              </p>
              <div className="flex justify-between bg-surface-1 rounded-xl p-2">
                <p className="text-primary text-sm">Description</p>
                <p className="text-right text-sm text-primary">Amount</p>
              </div>
              <div className="flex justify-between">
                <div className="flex flex-col">
                  <p className="text-primary text-sm">Mobile design</p>
                  <p className="text-secondary text-sm">
                    for my application design app
                  </p>
                </div>
                <p className="text-right text-primary text-sm">$1,000.00</p>
              </div>
              <hr className="border-minimal" />
              <div className="flex flex-col gap-3">
                <div className="flex justify-between">
                  <p className="text-secondary text-sm">Inspection Period</p>
                  <p className="text-right text-primary text-sm">7 days</p>
                </div>
                <div className="flex justify-between">
                  <p className="text-secondary text-sm">Subtotal</p>
                  <p className="text-right text-sm text-primary">$1,000.00</p>
                </div>
                <div className="flex justify-between">
                  <p className="text-secondary text-sm">Escrowly fee</p>
                  <p className="text-right text-sm text-primary">$50.00</p>
                </div>
                <div className="flex justify-between">
                  <p className="text-secondary text-sm">Escrowly fee payer</p>
                  <p className="text-right text-sm text-primary">100% Buyer</p>
                </div>
                <hr className="border-minimal" />
                <div className="flex justify-between">
                  <p className="text-primary font-bold">Total</p>
                  <p className="text-right text-primary font-bold">
                    $1,075,00 USD
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;
