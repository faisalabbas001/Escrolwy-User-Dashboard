import Button from "../../components/Button";
import Chip from "../../components/Chip";
import { Link } from "react-router-dom";
import logo from "../../assets/icons/logo.svg";
import { Icon } from "@iconify/react";
import qrCode from "../../assets/icons/qr-code.svg";

const PaymentComplete = () => {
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
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <h3 className="text-primary font-bold text-xl lg:text-2xl text-center mb-4">
                  Complete Your Payment
                </h3>
                <p className="text-center text-secondary text-sm">
                  Scan the QR code or use the provided details to complete your
                  payment securely. <br />
                  Ensure the correct amount is sent to avoid delays in
                  processing.
                </p>
              </div>
              <Link to="/detail-trx/received">
                <div className="w-37.5 h-37.5 lg:w-50 lg:h-50 border border-minimal rounded-xl p-4 mx-auto">
                  <img
                    src={qrCode}
                    alt="Scan the QR Code"
                    className="w-full h-full dark:invert-[1]"
                  />
                </div>
              </Link>
              <div className="flex gap-4 items-end flex-wrap lg:flex-nowrap">
                <div className="rounded-xl bg-surface-0 border border-minimal py-3 px-4 text-primary-500 w-full text-sm">
                  <a
                    href="https://Escrowly.com/log-in?tid1212111"
                    className="text-primary-500 no-underline hover:underline dark:text-white"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    https://Escrowly.com/log-in?tid1212111
                  </a>
                </div>
                <Button
                  title="Copy Link"
                  variant="outline"
                  className="w-full lg:w-fit hover:!bg-surface-1"
                />
              </div>
              <div className="border border-minimal rounded-xl p-4">
                <div className="flex flex-col gap-4">
                  <div className="flex justify-between items-center">
                    <p className="text-secondary text-sm">Status</p>
                    <Chip variant="warning" title="Waiting for your funds" />
                  </div>
                  <div className="flex justify-between items-center flex-wrap lg:flex-nowrap gap-y-1">
                    <p className="text-secondary text-sm w-full lg:w-fit">
                      Send to Address
                    </p>
                    <div className="flex gap-2 items-center cursor-pointer">
                      <p className="text-primary font-semibold text-sm wrap-anywhere">
                        0x1849130b4d18e0252ce6xxx1d2b1202abdf439d1
                      </p>
                      <div className="min-w-6 min-h-6 bg-surface-0 rounded-sm hover:bg-surface-1 flex items-center justify-center transition-all duration-300">
                        <Icon icon="tabler:copy" className="text-primary" />
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-between items-center flex-wrap lg:flex-nowrap gap-y-1">
                    <p className="text-secondary text-sm w-full lg:w-fit">
                      Total Amount To Send
                    </p>
                    <div className="flex flex-col text-left lg:text-right">
                      <p className="text-primary font-medium text-sm">
                        0,01558919 ETH
                      </p>
                      <p className="text-secondary text-sm">
                        (TOTAL CONFIRMED 3)
                      </p>
                    </div>
                  </div>
                  <div className="flex justify-between items-center flex-wrap lg:flex-nowrap gap-y-1">
                    <p className="text-secondary text-sm w-full lg:w-fit">
                      Received So Far
                    </p>
                    <div className="flex flex-col text-left lg:text-right">
                      <p className="text-primary font-medium text-sm">
                        0,01558919 ETH
                      </p>
                      <p className="text-secondary text-sm">(UNCONFIRMED)</p>
                    </div>
                  </div>
                  <div className="flex justify-between items-center flex-wrap lg:flex-nowrap gap-y-1">
                    <p className="text-secondary text-sm w-full lg:w-fit">
                      Balance Remaining
                    </p>
                    <p className="text-primary font-medium text-sm">
                      0,01558919 ETH
                    </p>
                  </div>
                  <div className="flex justify-between items-center flex-wrap lg:flex-nowrap gap-y-1">
                    <p className="text-secondary text-sm w-full lg:w-fit">
                      Payment ID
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
                      Time Left For Us to Confirm Funds
                    </p>
                    <div className="flex flex-col text-left lg:text-right gap-1">
                      <p className="font-bold text-primary-500 text-sm">
                        29 minutes 15s
                      </p>
                      <Link
                        to="/detail-trx/deposit-issue"
                        className="text-sm text-primary-500"
                      >
                        Deposit issue?
                      </Link>
                    </div>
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

export default PaymentComplete;
