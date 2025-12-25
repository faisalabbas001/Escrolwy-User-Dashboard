// import { useState, useEffect } from "react";
// import Chip from "../../components/Chip";
import { Link } from "react-router-dom";
import logo from "../../assets/icons/logo.svg";
import { Icon } from "@iconify/react";
// import successIcon from "../../assets/icons/successIcon.svg";
import currencyTether from "../../assets/icons/currency/tether.svg";
// import Lottie from "lottie-react";
// import animationLottie from "../../assets/loading-lottie.json";

const PaymentReceived = () => {
  // const [animate, setAnimate] = useState(false);

  // useEffect(() => {
  //   setAnimate(true);
  // }, []);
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
        <div className="flex items-stretch gap-7 flex-wrap lg:flex-nowrap justify-center">
          <div className="bg-surface-0 border border-minimal rounded-xl p-4 lg:p-6 max-w-125">
            <div className="flex flex-col gap-6">
              {/* <div className="mx-auto">
                <img
                  src={successIcon}
                  alt="Inquiry Submitted Successfully!"
                  className={`mx-auto transition-transform duration-800 ${
                    animate ? "scale-x-100" : "scale-x-[-1]"
                  }`}
                />
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="text-primary font-bold text-xl lg:text-2xl text-center mb-4">
                  Payment Received
                </h3>
                <p className="text-center text-secondary text-sm">
                  Your payment has been successfully processed.
                </p>
              </div>
              <div className="border border-minimal rounded-xl p-4">
                <div className="flex flex-col gap-4">
                  <div className="flex justify-between items-center">
                    <p className="text-secondary text-sm">Status</p>
                    <Chip variant="success" title="Confirmed" />
                  </div>
                  <div className="flex justify-between items-center flex-wrap lg:flex-nowrap gap-y-1">
                    <p className="text-secondary text-sm w-full lg:w-fit">
                      Escrowly Order ID
                    </p>
                    <p className="text-primary font-medium text-sm">
                      TPAgKfYzRdK8XvEVu4jPKfeuer6
                    </p>
                  </div>
                  <div className="flex justify-between items-center flex-wrap lg:flex-nowrap gap-y-1">
                    <p className="text-secondary text-sm w-full lg:w-fit">
                      Amount Received
                    </p>
                    <p className="text-primary font-medium text-sm">
                      1900.38260351 USDT
                    </p>
                  </div>
                  <div className="flex justify-between items-center flex-wrap lg:flex-nowrap gap-y-1">
                    <p className="text-secondary text-sm w-full lg:w-fit">
                      Network
                    </p>
                    <div className="flex gap-2 items-center">
                      <p className="text-primary font-medium text-sm">
                        Tron (TRC20)
                      </p>
                      <img
                        src={currencyTether}
                        alt="Transaction ID"
                        className="w-4.5 h-4.5"
                      />
                    </div>
                  </div>
                  <div className="flex justify-between items-center flex-wrap lg:flex-nowrap gap-y-1">
                    <p className="text-secondary text-sm w-full lg:w-fit">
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
                    <p className="text-secondary text-sm w-full lg:w-fit">
                      Confirmation Count
                    </p>
                    <p className="text-primary font-medium text-sm">
                      2/2 confirmations.
                    </p>
                  </div>
                </div>
              </div> */}
              <div className="flex flex-col gap-2 mb-12">
                <p className="font-default text-primary font-bold text-center">
                  Withdrawal Successful
                </p>
                <div className="flex flex-col gap-1 items-center">
                  <p className="text-primary font-bold text-3xl">174.32</p>
                  <p className="font-default text-secondary font-medium">
                    USDT
                  </p>
                </div>
              </div>
              {/* <div className="h-61.5 flex items-center justify-center">
                <Lottie animationData={animationLottie} loop={true} />
              </div> */}
              <div className="relative">
                <div className="p-1.5 rounded-full absolute top-0 left-1/2 -translate-1/2 bg-surface-0 z-1">
                  <img
                    src={logo}
                    alt={logo}
                    className="select-none w-24 h-24"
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
                    <p className="text-secondary text-sm w-full">Date</p>
                    <p className="text-primary font-semibold text-sm w-full lg:text-right">
                      12 April 2025 15:00 AM
                    </p>
                  </div>
                  <div className="flex justify-between items-center flex-wrap lg:flex-nowrap gap-y-1">
                    <p className="text-secondary text-sm w-full">
                      Payment Method
                    </p>
                    <div className="flex gap-2 items-center cursor-pointer w-full lg:justify-end">
                      <p className="text-primary font-semibold text-sm">
                        USDT Tether USD
                      </p>
                      <div className="min-w-6 min-h-6 bg-surface-0 rounded-sm hover:bg-surface-1 flex items-center justify-center transition-all duration-300">
                        <img src={currencyTether} alt="USDT Tether USD" />
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-between items-center flex-wrap lg:flex-nowrap gap-y-1">
                    <p className="text-secondary text-sm w-full">
                      Transaction ID
                    </p>
                    <div className="flex gap-2 items-center cursor-pointer w-full">
                      <p className="text-primary font-semibold text-sm wrap-anywhere lg:text-right">
                        CPCA3WYLBXW0XXXVLST8C0WTF9
                      </p>
                      <div className="min-w-6 min-h-6 bg-surface-0 rounded-sm hover:bg-surface-1 flex items-center justify-center transition-all duration-300">
                        <Icon icon="tabler:copy" className="text-primary" />
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-between items-center flex-wrap lg:flex-nowrap gap-y-1">
                    <p className="text-secondary text-sm w-full">
                      Invoice Reference
                    </p>
                    <p className="text-primary font-semibold text-sm wrap-anywhere w-full lg:text-right">
                      E3460RTEYW907Y67HSA3
                    </p>
                  </div>
                  <div className="flex justify-between items-center flex-wrap lg:flex-nowrap gap-y-1">
                    <p className="text-secondary text-sm w-full">
                      Confirmation Count
                    </p>
                    <p className="text-primary font-semibold text-sm w-full lg:text-right">
                      Your payment has received 2/2 confirmations.
                    </p>
                  </div>
                </div>
              </div>
            </div>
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

export default PaymentReceived;
