import { useNavigate } from "react-router-dom";
import Button from "../../components/Button";
import Input from "../../components/Input";
import Textarea from "../../components/Textarea";
import Dropdown from "../../components/Dropdown";
import { Link } from "react-router-dom";
import logo from "../../assets/icons/logo.svg";
import { Icon } from "@iconify/react";
import currencyBinance from "../../assets/icons/currency/binance.svg";
import currencyBitcoin from "../../assets/icons/currency/bitcoin.svg";
import currencyCardano from "../../assets/icons/currency/cardano.svg";
import currencyDoge from "../../assets/icons/currency/doge.svg";
import currencyEthereum from "../../assets/icons/currency/ethereum.svg";
import currencyLtc from "../../assets/icons/currency/ltc.svg";
import currencySolana from "../../assets/icons/currency/solana.svg";
import currencyTether from "../../assets/icons/currency/tether.svg";
import currencyUsd from "../../assets/icons/currency/usd.svg";
import currencyUsdc from "../../assets/icons/currency/usdc.svg";
import currencyXrp from "../../assets/icons/currency/xrp.svg";

const dataCurrency = [
  {
    id: 1,
    label: "USDT",
    img: currencyTether,
  },
  {
    id: 2,
    label: "BNB",
    img: currencyBinance,
  },
  {
    id: 3,
    label: "BTC",
    img: currencyBitcoin,
  },
  {
    id: 4,
    label: "ADA",
    img: currencyCardano,
  },
  {
    id: 5,
    label: "DOGE",
    img: currencyDoge,
  },
  {
    id: 6,
    label: "ET",
    img: currencyEthereum,
  },
  {
    id: 7,
    label: "LTC",
    img: currencyLtc,
  },
  {
    id: 8,
    label: "SOL",
    img: currencySolana,
  },
  {
    id: 9,
    label: "USD",
    img: currencyUsd,
  },
  {
    id: 10,
    label: "USDC",
    img: currencyUsdc,
  },
  {
    id: 11,
    label: "XRP",
    img: currencyXrp,
  },
];

const DepositIssue = () => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/detail-trx/complete");
  };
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
        <div className="border border-minimal p-6 rounded-xl bg-surface-0 max-w-175 w-full 4xl mx-auto relative overflow-hidden">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2.5">
              <h3 className="text-primary font-bold text-2xl text-center">
                Application for Deposit Issue
              </h3>
              <p className="text-secondary">
                Please fill in the application form and we will assist you in
                restrieving your assets
              </p>
            </div>
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-2 w-full">
                <label className="font-medium text-sm text-primary">
                  Currency
                </label>
                <Dropdown users={dataCurrency} placeholder="Select" />
              </div>
              <div className="flex flex-col gap-2 w-full">
                <label className="font-medium text-sm text-primary">
                  Destination
                </label>
                <Input placeholder="Destination" />
              </div>
              <div className="flex flex-col gap-2 w-full">
                <label className="font-medium text-sm text-primary">
                  Amount
                </label>
                <Input placeholder="Amount" />
              </div>
              <div className="flex flex-col gap-2 w-full">
                <label className="font-medium text-sm text-primary">
                  TxID/TxHash
                </label>
                <Input placeholder="TxID/TxHash" />
              </div>
              <div className="flex flex-col gap-2 w-full">
                <label className="font-medium text-sm text-primary">
                  Description
                </label>
                <Textarea placeholder="Description" />
              </div>
            </div>
            <Button
              title="Submit Issue"
              className="w-full"
              onClick={handleClick}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DepositIssue;
