import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import Button from "../../components/Button";
import Textarea from "../../components/Textarea";
import Chip from "../../components/Chip";
import Stepper from "../../components/Stepper";
import Accordion from "../../components/Accordion";
import { AccordionGroup, AccordionItem } from "../../components/AccordionGroup";
import Dropdown from "../../components/Dropdown";
import { Link, useNavigate } from "react-router-dom";
import { Icon } from "@iconify/react";
import successIcon from "../../assets/icons/successIcon.svg";
import iconInfo from "../../assets/icons/info-icon-rect.svg";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogTitle,
  DialogFooter,
  DialogDescription,
  DialogHeader,
} from "@/components/ui/dialog";

import iconSearch from "../../assets/icons/stepper/search.svg";
import iconTruck from "../../assets/icons/stepper/truck.svg";
import iconPayment from "../../assets/icons/stepper/payment.svg";
import iconClosed from "../../assets/icons/stepper/check-closed.svg";
import iconSearchDark from "../../assets/icons/stepper/search-dark.svg";
import iconTruckDark from "../../assets/icons/stepper/truck-dark.svg";
import iconPaymentDark from "../../assets/icons/stepper/payment-dark.svg";
import iconClosedDark from "../../assets/icons/stepper/check-closed-dark.svg";
import logoOverlay from "../../assets/icons/logo-overlay.svg";

import useMediaQuery from "../../lib/useMediaQuery";

const dataReason = [
  {
    id: 1,
    label: "The seller did not deliver the product/service",
  },
  {
    id: 2,
    label: "The product/service is not as described in the agreement",
  },
  {
    id: 3,
    label: "The seller missed the delivery deadline.",
  },
];

const stepVariants = [
  { variant: "warning", title: "Awaiting Agreement" },
  { variant: "success", title: "Awaiting Payment" },
  { variant: "rest", title: "Requires Seller Action" },
  { variant: "error", title: "Requires Your Action" },
  { variant: "rest", title: "Closed" },
];

const Buyer = () => {
  const { theme } = useTheme();
  const steps = [
    {
      title: "Agreement",
      subtitle: "Finalize Buyer & Seller Agreement",
    },
    {
      title: "Payment",
      subtitle: (
        <>
          Finalize Your <br /> Transaction
        </>
      ),
      icon: theme === "dark" ? iconPaymentDark : iconPayment,
    },
    {
      title: "Delivery",
      subtitle: (
        <>
          Finalizing Delivery <br /> Details
        </>
      ),
      icon: theme === "dark" ? iconTruckDark : iconTruck,
    },
    {
      title: "Inspection",
      subtitle: (
        <>
          Verify & Approve <br /> Delivery
        </>
      ),
      icon: theme === "dark" ? iconSearchDark : iconSearch,
    },
    {
      title: "Closed",
      subtitle: (
        <>
          Transaction <br /> Closed
        </>
      ),
      icon: theme === "dark" ? iconClosedDark : iconClosed,
    },
  ];

  const [animate, setAnimate] = useState(false);

  const navigate = useNavigate();

  const handleClickPaymentMethod = () => {
    navigate("/detail-trx/payment");
  };

  const [isFirstDialogOpen, setIsFirstDialogOpen] = useState(false);
  const [isSecondDialogOpen, setIsSecondDialogOpen] = useState(false);

  const handleConfirmClick = () => {
    setIsFirstDialogOpen(false);
    setTimeout(() => {
      setIsSecondDialogOpen(true);
    }, 200);
  };

  const [file, setFile] = useState(null);

  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
    }
  };

  const handleRemoveFile = () => {
    setFile(null);
  };

  const [currentStep, setCurrentStep] = useState(0);

  const isLastStep = currentStep === steps.length - 1;

  const isMobile = useMediaQuery("(max-width: 64rem)");

  const filteredSteps = steps.map((step) => ({
    ...step,
    title: isMobile ? "" : step.title,
  }));

  useEffect(() => {
    if (isSecondDialogOpen) {
      const timer = setTimeout(() => {
        setAnimate(true);
      }, 0);
      return () => clearTimeout(timer);
    }
  }, [isSecondDialogOpen]);

  return (
    <div className="p-4 h-full w-full">
      <div className="flex gap-2 items-center">
        <Icon icon="lucide:arrow-down-up" className="text-secondary" />
        <Icon icon="tabler:chevron-right" className="text-secondary" />
        <div className="rounded-lg py-1 px-2 text-primary-500 bg-primary-0/50 dark:bg-white text-sm font-semibold">
          Transaction Details
        </div>
      </div>
      <div
        className={`flex items-center my-4 lg:my-6 ${
          isLastStep ? "justify-between" : "justify-start"
        }`}
      >
        <h1 className="text-primary font-bold text-xl lg:text-3xl">
          Transactions
        </h1>
        {isLastStep && (
          <button className="bg-primary-500 text-white flex rounded-lg h-10 pl-4 pr-3 items-center gap-6 relative group cursor-pointer">
            <span className="z-2 text-sm lg:text-default font-medium">
              Download Invoice
            </span>
            <Icon icon="tabler:arrow-right" className="w-4 h-4 z-2" />
            <div className="w-9 h-9 bg-primary-800 absolute right-0.5 z-1 rounded-lg transition-all duration-500 group-hover:w-[calc(100%-4px)]" />
          </button>
        )}
      </div>
      <div className="bg-surface-0 border border-minimal rounded-xl p-4 overflow-x-hidden overflow-y-auto max-h-[calc(100dvh_-_182px)] lg:max-h-[calc(100dvh_-_166px)]">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-4 lg:gap-2">
            <div className="flex justify-between items-center flex-wrap lg:flex-nowrap gap-y-3">
              <h1 className="text-xl lg:text-2xl text-primary font-semibold w-full">
                Test Transactions
              </h1>
              <Chip
                variant={stepVariants[currentStep]?.variant}
                title={stepVariants[currentStep]?.title}
              />
            </div>
            <div className="flex gap-2 items-center flex-wrap lg:flex-nowrap">
              <span className="text-primary text-sm w-full md:w-fit">
                Transaction:
              </span>
              <div className="px-3 py-2 rounded-lg bg-surface-1 text-primary text-sm">
                #13082200
              </div>
              <div className="flex items-center gap-2 p-2 border border-minimal rounded-lg w-fit cursor-pointer transaction-all duration-300 hover:bg-surface-1">
                <Icon icon="tabler:copy" className="text-secondary w-4 h-4" />
              </div>
            </div>
            <div className="text-primary text-sm">
              <span className="font-semibold">Upedge Sdn. Bhd.</span> (You) is
              buying <span className="font-semibold">General merchandise</span>{" "}
              from{" "}
              <Link className="text-primary-500" to="#">
                (islam.fahad@gmail.com.)
              </Link>
            </div>
            <div className="text-primary text-sm">
              The <span className="font-semibold">inspection period</span> for
              this transaction is{" "}
              <span className="font-semibold">7 calendar days.</span>
            </div>
          </div>
          <Stepper
            steps={filteredSteps}
            clickableIcons
            orientation={isMobile ? "horizontal" : "vertical"}
            onStepChange={(newStep) => setCurrentStep(newStep)}
          >
            {/* Step Aggrement */}
            <div className="flex flex-col gap-4">
              <div className="w-full bg-minimal block lg:hidden mt-4">
                <div className="h-0.25"></div>
              </div>
              {isMobile ? (
                <div className="py-2 px-3 border border-minimal bg-primary-transparent rounded-xl w-full">
                  <div className="flex items-center gap-2">
                    <img
                      src={iconInfo}
                      alt="Agreement"
                      className="dark:invert-[1]"
                    />
                    <div className="flex flex-col gap-1">
                      <p className="text-primary text-sm font-bold">
                        Agreement
                      </p>
                      <p className="text-primary text-xs">
                        While reviewing seller may agree or request changes.
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                ""
              )}
              <div className="w-full bg-minimal block lg:hidden">
                <div className="h-0.25"></div>
              </div>

              <div className="bg-surface-1 rounded-xl p-4">
                <div className="flex-col flex gap-4">
                  <div className="flex gap-2 items-center">
                    <Icon
                      icon="tabler:file-text-filled"
                      className="text-primary-500 h-5 w-5"
                    />
                    <p className="font-semibold text-primary text-sm lg:text-default">
                      Item Details
                    </p>
                  </div>

                  <div className="flex justify-between items-center">
                    <div className="flex flex-col">
                      <p className="text-primary text-sm">Test Integration</p>
                      <p className="text-secondary text-sm">description</p>
                    </div>
                    <p className="text-primary text-sm">$1,000.00</p>
                  </div>
                  <div className="flex justify-between items-center">
                    <p className="text-primary text-sm">Subtotal: </p>
                    <p className="text-primary text-sm">$1,000.00</p>
                  </div>
                  <div className="flex justify-between items-center">
                    <p className="text-primary text-sm">Escrowly fee</p>
                    <p className="text-primary text-sm">$50.00</p>
                  </div>
                  <div className="flex justify-between items-center pt-2 border-t border-t-minimal">
                    <p className="text-primary font-semibold text-sm lg:text-default">
                      Total (USD)
                    </p>
                    <p className="text-primary font-semibold text-sm lg:text-default">
                      $1,050.00
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-surface-1 rounded-xl p-4">
                <Accordion
                  id="accordion-1"
                  header={
                    <div className="flex items-center gap-2 flex-1">
                      <Icon
                        icon="tabler:clock-filled"
                        className="text-primary-500 h-5 w-5"
                      />
                      <span className="font-semibold text-primary text-sm lg:text-default">
                        History
                      </span>
                    </div>
                  }
                >
                  <div className="flex flex-col gap-4 pt-4">
                    <div className="flex gap-2 lg:gap-4 items-start flex-wrap lg:flex-nowrap">
                      <p className="w-full text-sm text-primary">
                        Both parties have accepted the offer, awaiting buyer
                        payment.
                      </p>
                      <p className="w-full text-sm text-primary text-left lg:text-right">
                        February 15, 2025, 10:30 PM GMT+7
                      </p>
                    </div>
                    <div className="flex gap-2 lg:gap-4 items-start flex-wrap lg:flex-nowrap">
                      <p className="w-full text-sm text-primary">
                        Both parties have accepted the offer, awaiting buyer
                        payment.
                      </p>
                      <p className="w-full text-sm text-primary text-left lg:text-right">
                        February 15, 2025, 10:30 PM GMT+7
                      </p>
                    </div>
                  </div>
                </Accordion>
              </div>

              <div className="bg-surface-1 rounded-xl p-4">
                <Accordion
                  id="accordion-2"
                  header={
                    <div className="flex items-center gap-2 flex-1">
                      <Icon
                        icon="mingcute:question-fill"
                        className="text-primary-500 h-5 w-5"
                      />
                      <span className="font-semibold text-primary text-sm lg:text-default">
                        Frequently Asked Question
                      </span>
                    </div>
                  }
                >
                  <div className="flex flex-col gap-4 pt-4">
                    <AccordionGroup>
                      <AccordionItem
                        id="accordion-group-1"
                        title="How does online Escrowly work?"
                      >
                        <p className="text-secondary text-sm">
                          Description full here Description full here
                          Description full here Description full here
                          Description full here Description full here
                          Description full here Description full here
                          Description full here
                        </p>
                      </AccordionItem>
                      <AccordionItem
                        id="accordion-group-2"
                        title="How long does the Escrowly process take?"
                      >
                        <p className="text-secondary text-sm">
                          Description full here Description full here
                          Description full here Description full here
                          Description full here Description full here
                          Description full here Description full here
                          Description full here
                        </p>
                      </AccordionItem>
                      <AccordionItem
                        id="accordion-group-3"
                        title="How does Escrowly.com protect me?"
                      >
                        <p className="text-secondary text-sm">
                          Description full here Description full here
                          Description full here Description full here
                          Description full here Description full here
                          Description full here Description full here
                          Description full here
                        </p>
                      </AccordionItem>
                    </AccordionGroup>

                    <Link to="" className="text-primary-500 text-sm">
                      Need more help?
                    </Link>
                  </div>
                </Accordion>
              </div>

              <Button
                title="Cancel Transaction"
                variant="outline"
                className="text-red-500 w-full hover:!bg-red-0 hover:text-red-600"
              />
            </div>

            {/* Step Payment */}
            <div className="flex flex-col gap-4">
              <div className="bg-surface-0 rounded-xl p-4 relative border border-minimal overflow-hidden mt-4 lg:mt-0">
                <div className="flex flex-col gap-3 z-10 relative">
                  <div className="flex gap-2 items-center">
                    <Icon
                      icon="material-symbols:info-rounded"
                      className="text-primary-500 h-6 w-6"
                    />
                    <p className="font-semibold text-primary text-sm lg:text-default">
                      Pay for the transaction
                    </p>
                  </div>
                  <p className="text-sm text-secondary">
                    Please click on the button below and follow the instructions
                    to send the payment for the transaction.
                  </p>
                  <Button
                    title="Select a Payment Method"
                    className="w-full lg:w-fit"
                    onClick={handleClickPaymentMethod}
                  />
                </div>
                <img
                  src={logoOverlay}
                  alt="Escrowly"
                  className="absolute w-53.75 h-53.75 top-1/2 -translate-y-1/2 -right-15 z-0 user-drag-none"
                />
              </div>

              <div className="bg-surface-1 rounded-xl p-4">
                <div className="flex-col flex gap-4">
                  <div className="flex gap-2 items-center">
                    <Icon
                      icon="tabler:file-text-filled"
                      className="text-primary-500 h-5 w-5"
                    />
                    <p className="font-semibold text-primary text-sm lg:text-default">
                      Item Details
                    </p>
                  </div>

                  <div className="flex justify-between items-center">
                    <div className="flex flex-col">
                      <p className="text-primary text-sm">Test Integration</p>
                      <p className="text-secondary text-sm">description</p>
                    </div>
                    <p className="text-primary text-sm">$1,000.00</p>
                  </div>
                  <div className="flex justify-between items-center">
                    <p className="text-primary text-sm">Subtotal: </p>
                    <p className="text-primary text-sm">$1,000.00</p>
                  </div>
                  <div className="flex justify-between items-center">
                    <p className="text-primary text-sm">Escrowly fee</p>
                    <p className="text-primary text-sm">$50.00</p>
                  </div>
                  <div className="flex justify-between items-center pt-2 border-t border-t-minimal">
                    <p className="text-primary font-semibold text-sm lg:text-default">
                      Total (USD)
                    </p>
                    <p className="text-primary font-semibold text-sm lg:text-default">
                      $1,050.00
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-surface-1 rounded-xl p-4">
                <Accordion
                  id="accordion-1"
                  header={
                    <div className="flex items-center gap-2 flex-1">
                      <Icon
                        icon="tabler:clock-filled"
                        className="text-primary-500 h-5 w-5"
                      />
                      <span className="font-semibold text-primary text-sm lg:text-default">
                        History
                      </span>
                    </div>
                  }
                >
                  <div className="flex flex-col gap-4 pt-4">
                    <div className="flex gap-2 lg:gap-4 items-start flex-wrap lg:flex-nowrap">
                      <p className="w-full text-sm text-primary">
                        Both parties have accepted the offer, awaiting buyer
                        payment.
                      </p>
                      <p className="w-full text-sm text-primary text-left lg:text-right">
                        February 15, 2025, 10:30 PM GMT+7
                      </p>
                    </div>
                    <div className="flex gap-2 lg:gap-4 items-start flex-wrap lg:flex-nowrap">
                      <p className="w-full text-sm text-primary">
                        Both parties have accepted the offer, awaiting buyer
                        payment.
                      </p>
                      <p className="w-full text-sm text-primary text-left lg:text-right">
                        February 15, 2025, 10:30 PM GMT+7
                      </p>
                    </div>
                  </div>
                </Accordion>
              </div>

              <div className="bg-surface-1 rounded-xl p-4">
                <Accordion
                  id="accordion-2"
                  header={
                    <div className="flex items-center gap-2 flex-1">
                      <Icon
                        icon="mingcute:question-fill"
                        className="text-primary-500 h-5 w-5"
                      />
                      <span className="font-semibold text-primary text-sm lg:text-default">
                        Frequently Asked Question
                      </span>
                    </div>
                  }
                >
                  <div className="flex flex-col gap-4 pt-4">
                    <AccordionGroup>
                      <AccordionItem
                        id="accordion-group-1"
                        title="How does online Escrowly work?"
                      >
                        <p className="text-secondary text-sm">
                          Description full here Description full here
                          Description full here Description full here
                          Description full here Description full here
                          Description full here Description full here
                          Description full here
                        </p>
                      </AccordionItem>
                      <AccordionItem
                        id="accordion-group-2"
                        title="How long does the Escrowly process take?"
                      >
                        <p className="text-secondary text-sm">
                          Description full here Description full here
                          Description full here Description full here
                          Description full here Description full here
                          Description full here Description full here
                          Description full here
                        </p>
                      </AccordionItem>
                      <AccordionItem
                        id="accordion-group-3"
                        title="How does Escrowly.com protect me?"
                      >
                        <p className="text-secondary text-sm">
                          Description full here Description full here
                          Description full here Description full here
                          Description full here Description full here
                          Description full here Description full here
                          Description full here
                        </p>
                      </AccordionItem>
                    </AccordionGroup>

                    <Link to="" className="text-primary-500 text-sm">
                      Need more help?
                    </Link>
                  </div>
                </Accordion>
              </div>

              <Button
                title="Cancel Transaction"
                variant="outline"
                className="text-red-500 w-full hover:!bg-red-0 hover:text-red-600"
              />
            </div>

            {/* Step Delivery */}
            <div className="flex flex-col gap-4">
              <div className="bg-surface-0 rounded-xl p-4 relative border border-minimal overflow-hidden mt-4 lg:mt-0">
                <div className="flex flex-col gap-3 z-10 relative">
                  <div className="flex gap-2 items-center">
                    <Icon
                      icon="material-symbols:info-rounded"
                      className="text-primary-500 h-6 w-6"
                    />
                    <p className="font-semibold text-primary text-sm lg:text-default">
                      Waiting for Seller Confirmation
                    </p>
                  </div>
                  <p className="text-sm text-secondary">
                    Waiting for seller confirmation and proof of delivery
                    verification.
                  </p>
                </div>
                <img
                  src={logoOverlay}
                  alt="Escrowly"
                  className="absolute w-53.75 h-53.75 top-1/2 -translate-y-1/2 -right-15 z-0 user-drag-none"
                />
              </div>

              <div className="bg-surface-1 rounded-xl p-4">
                <div className="flex-col flex gap-4">
                  <div className="flex gap-2 items-center">
                    <Icon
                      icon="tabler:file-text-filled"
                      className="text-primary-500 h-5 w-5"
                    />
                    <p className="font-semibold text-primary text-sm lg:text-default">
                      Item Details
                    </p>
                  </div>

                  <div className="flex justify-between items-center">
                    <div className="flex flex-col">
                      <p className="text-primary text-sm">Test Integration</p>
                      <p className="text-secondary text-sm">description</p>
                    </div>
                    <p className="text-primary text-sm">$1,000.00</p>
                  </div>
                  <div className="flex justify-between items-center">
                    <p className="text-primary text-sm">Subtotal: </p>
                    <p className="text-primary text-sm">$1,000.00</p>
                  </div>
                  <div className="flex justify-between items-center">
                    <p className="text-primary text-sm">Escrowly fee</p>
                    <p className="text-primary text-sm">$50.00</p>
                  </div>
                  <div className="flex justify-between items-center pt-2 border-t border-t-minimal">
                    <p className="text-primary font-semibold text-sm lg:text-default">
                      Total (USD)
                    </p>
                    <p className="text-primary font-semibold text-sm lg:text-default">
                      $1,050.00
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-surface-1 rounded-xl p-4">
                <Accordion
                  id="accordion-1"
                  header={
                    <div className="flex items-center gap-2 flex-1">
                      <Icon
                        icon="tabler:clock-filled"
                        className="text-primary-500 h-5 w-5"
                      />
                      <span className="font-semibold text-primary text-sm lg:text-default">
                        History
                      </span>
                    </div>
                  }
                >
                  <div className="flex flex-col gap-4 pt-4">
                    <div className="flex gap-2 lg:gap-4 items-start flex-wrap lg:flex-nowrap">
                      <p className="w-full text-sm text-primary">
                        Both parties have accepted the offer, awaiting buyer
                        payment.
                      </p>
                      <p className="w-full text-sm text-primary text-left lg:text-right">
                        February 15, 2025, 10:30 PM GMT+7
                      </p>
                    </div>
                    <div className="flex gap-2 lg:gap-4 items-start flex-wrap lg:flex-nowrap">
                      <p className="w-full text-sm text-primary">
                        Both parties have accepted the offer, awaiting buyer
                        payment.
                      </p>
                      <p className="w-full text-sm text-primary text-left lg:text-right">
                        February 15, 2025, 10:30 PM GMT+7
                      </p>
                    </div>
                  </div>
                </Accordion>
              </div>

              <div className="bg-surface-1 rounded-xl p-4">
                <Accordion
                  id="accordion-2"
                  header={
                    <div className="flex items-center gap-2 flex-1">
                      <Icon
                        icon="mingcute:question-fill"
                        className="text-primary-500 h-5 w-5"
                      />
                      <span className="font-semibold text-primary text-sm lg:text-default">
                        Frequently Asked Question
                      </span>
                    </div>
                  }
                >
                  <div className="flex flex-col gap-4 pt-4">
                    <AccordionGroup>
                      <AccordionItem
                        id="accordion-group-1"
                        title="How does online Escrowly work?"
                      >
                        <p className="text-secondary text-sm">
                          Description full here Description full here
                          Description full here Description full here
                          Description full here Description full here
                          Description full here Description full here
                          Description full here
                        </p>
                      </AccordionItem>
                      <AccordionItem
                        id="accordion-group-2"
                        title="How long does the Escrowly process take?"
                      >
                        <p className="text-secondary text-sm">
                          Description full here Description full here
                          Description full here Description full here
                          Description full here Description full here
                          Description full here Description full here
                          Description full here
                        </p>
                      </AccordionItem>
                      <AccordionItem
                        id="accordion-group-3"
                        title="How does Escrowly.com protect me?"
                      >
                        <p className="text-secondary text-sm">
                          Description full here Description full here
                          Description full here Description full here
                          Description full here Description full here
                          Description full here Description full here
                          Description full here
                        </p>
                      </AccordionItem>
                    </AccordionGroup>

                    <Link to="" className="text-primary-500 text-sm">
                      Need more help?
                    </Link>
                  </div>
                </Accordion>
              </div>

              <Button
                title="Cancel Transaction"
                variant="outline"
                className="text-red-500 w-full hover:!bg-red-0 hover:text-red-600"
              />
            </div>

            {/* Step Inspection */}
            <div className="flex flex-col gap-4">
              <div className="bg-surface-0 rounded-xl p-4 relative border border-minimal overflow-hidden mt-4 lg:mt-0">
                <div className="flex flex-col gap-3 z-10 relative">
                  <div className="flex gap-2 items-center">
                    <Icon
                      icon="material-symbols:info-rounded"
                      className="text-primary-500 h-6 w-6"
                    />
                    <p className="font-semibold text-primary text-sm lg:text-default">
                      Verify & Approve Delivery
                    </p>
                  </div>
                  <p className="text-sm text-secondary">
                    Review the shipment details and confirm if the order has
                    been received as expected. Approving the delivery will
                    release the payment to the seller.
                  </p>

                  <div className="flex gap-4 flex-wrap lg:flex-nowrap">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button
                          title="Dispute Transaction"
                          variant="outline"
                          className="w-full lg:w-fit"
                        />
                      </DialogTrigger>
                      <DialogContent
                        noIconClose
                        className="p-0 gap-0 sm:max-w-150"
                      >
                        <DialogTitle className="p-6 border-b border-b-minimal">
                          <div className="flex flex-col gap-2">
                            <p className="text-primary font-bold text-xl">
                              Dispute Transaction
                            </p>
                            <p className="text-secondary font-normal text-base">
                              Report an issue with your transaction. If you
                              didn’t receive the product or service as expected,
                              you can raise a dispute and request a resolution.
                            </p>
                          </div>
                        </DialogTitle>
                        <div className="p-4 flex gap-4 flex-col overflow-y-auto overflow-x-hidden max-h-[calc(100dvh_-_272px)]">
                          <div className="flex flex-col gap-2 w-full">
                            <label className="font-medium text-sm text-primary">
                              Reason
                            </label>
                            <Dropdown
                              users={dataReason}
                              placeholder="Select Reason"
                            />
                          </div>
                          <div className="flex flex-col gap-2 w-full">
                            <label className="font-medium text-sm text-primary">
                              Explanation
                            </label>
                            <Textarea placeholder="Explanation" />
                          </div>
                          <div className="flex flex-col gap-2 w-full">
                            <label className="font-medium text-sm text-primary">
                              Evidences
                            </label>
                            <div className="flex flex-col gap-4">
                              <label className="border-1 border-dashed border-minimal rounded-xl w-full flex flex-col items-center justify-center p-6 cursor-pointer hover:border-gray-400 transition bg-surface-1">
                                <input
                                  type="file"
                                  className="hidden"
                                  onChange={handleFileChange}
                                />
                                <div className="flex flex-col items-center text-gray-600">
                                  <Icon
                                    icon="tabler:circle-plus-filled"
                                    className="w-8 h-8 text-secondary mb-4"
                                  />
                                  <p className="font-medium text-secondary mb-2">
                                    Drag & drop or click to choose files
                                  </p>
                                  <p className="text-sm text-secondary text-center">
                                    Maximum size 10 MB <br />
                                    Supported format: jpg, jpeg, png, pdf, gif,
                                    docx
                                  </p>
                                </div>
                              </label>

                              {file && (
                                <div className="flex items-center justify-between p-3 bg-surface-1 rounded-xl border border-minimal">
                                  <div className="flex items-center gap-3">
                                    {file.type.startsWith("image/") && (
                                      <img
                                        src={URL.createObjectURL(file)}
                                        alt="preview"
                                        className="w-10 h-10 rounded-md object-cover"
                                      />
                                    )}
                                    <div>
                                      <p className="font-medium text-primary text-sm">
                                        {file.name}
                                      </p>
                                      <p className="text-sm text-secondary">
                                        {(file.size / (1024 * 1024)).toFixed(1)}{" "}
                                        MB
                                      </p>
                                    </div>
                                  </div>
                                  <button
                                    onClick={handleRemoveFile}
                                    className="text-secondary transition cursor-pointer"
                                  >
                                    <Icon
                                      icon="tabler:trash"
                                      className="w-6 h-6"
                                    />
                                  </button>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                        <DialogFooter className="p-4 lg:p-6 border-t border-t-minimal">
                          <div className="flex gap-3 w-full">
                            <Button
                              title="Cancel"
                              variant="outline"
                              className="w-full"
                            />
                            <Button
                              title="Dispute Now"
                              className="w-full bg-red-500 hover:bg-red-700"
                            />
                          </div>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                    <>
                      {/* Dialog Pertama */}
                      <Dialog
                        open={isFirstDialogOpen}
                        onOpenChange={setIsFirstDialogOpen}
                      >
                        <DialogTrigger asChild>
                          <Button
                            title="Goods Received"
                            onClick={() => setIsFirstDialogOpen(true)}
                            className="w-full lg:w-fit"
                          />
                        </DialogTrigger>
                        <DialogContent
                          noIconClose
                          className="p-0 gap-0 sm:max-w-150"
                        >
                          <DialogTitle className="p-6">
                            <div className="flex flex-col gap-2">
                              <p className="text-sm font-bold text-primary-500">
                                Final Step
                              </p>
                              <p className="text-primary font-bold text-xl">
                                Approve Property Transfer
                              </p>
                              <p className="text-secondary font-normal text-base">
                                You are about to confirm that you have
                                successfully received the goods or services as
                                agreed in this escrow transaction.
                              </p>
                            </div>
                          </DialogTitle>
                          <div className="flex flex-col gap-6 px-4 lg:px-6">
                            <div className="text-secondary">
                              <p className="text-sm">
                                By clicking <b>Confirm & Release Funds</b> you
                                acknowledge and agree that:
                              </p>
                              <ul className="list-disc pl-6 text-sm">
                                <li>
                                  You’ve received and checked the item(s) or
                                  service(s) as agreed.
                                </li>
                                <li>
                                  You are satisfied with the condition and
                                  completion of the transaction.
                                </li>
                                <li>
                                  Once funds are released, the transaction is
                                  final and cannot be undone.
                                </li>
                                <li>
                                  Escrowly will not be responsible for disputes
                                  or claims after confirmation.
                                </li>
                              </ul>
                            </div>
                            <p className="text-secondary mb-6 text-sm">
                              If you have any concerns or disputes, please do
                              not proceed and instead contact Escrowly Support
                              immediately.
                            </p>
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
                                title="Confirm & Release Funds"
                                className="w-full"
                                onClick={handleConfirmClick}
                              />
                            </div>
                          </DialogFooter>
                        </DialogContent>
                      </Dialog>

                      {/* Dialog Kedua */}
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
                            Transaction Completed
                          </DialogTitle>
                          <DialogDescription className="text-secondary">
                            Transaction has been completed successfully. <br />
                            Funds are now being released and will arrive shortly
                            🎉
                          </DialogDescription>
                        </DialogContent>
                      </Dialog>
                    </>
                  </div>
                </div>
                <img
                  src={logoOverlay}
                  alt="Escrowly"
                  className="absolute w-53.75 h-53.75 top-1/2 -translate-y-1/2 -right-15 z-0 user-drag-none"
                />
              </div>

              <div className="bg-surface-1 rounded-xl p-4">
                <div className="flex-col flex gap-4">
                  <div className="flex gap-2 items-center">
                    <Icon
                      icon="tabler:file-text-filled"
                      className="text-primary-500 h-5 w-5"
                    />
                    <p className="font-semibold text-primary text-sm lg:text-default">
                      Item Details
                    </p>
                  </div>

                  <div className="flex justify-between items-center">
                    <div className="flex flex-col">
                      <p className="text-primary text-sm">Test Integration</p>
                      <p className="text-secondary text-sm">description</p>
                    </div>
                    <p className="text-primary text-sm">$1,000.00</p>
                  </div>
                  <div className="flex justify-between items-center">
                    <p className="text-primary text-sm">Subtotal: </p>
                    <p className="text-primary text-sm">$1,000.00</p>
                  </div>
                  <div className="flex justify-between items-center">
                    <p className="text-primary text-sm">Escrowly fee</p>
                    <p className="text-primary text-sm">$50.00</p>
                  </div>
                  <div className="flex justify-between items-center pt-2 border-t border-t-minimal">
                    <p className="text-primary font-semibold text-sm lg:text-default">
                      Total (USD)
                    </p>
                    <p className="text-primary font-semibold text-sm lg:text-default">
                      $1,050.00
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-surface-1 rounded-xl p-4">
                <Accordion
                  id="accordion-1"
                  header={
                    <div className="flex items-center gap-2 flex-1">
                      <Icon
                        icon="tabler:clock-filled"
                        className="text-primary-500 h-5 w-5"
                      />
                      <span className="font-semibold text-primary text-sm lg:text-default">
                        History
                      </span>
                    </div>
                  }
                >
                  <div className="flex flex-col gap-4 pt-4">
                    <div className="flex gap-2 lg:gap-4 items-start flex-wrap lg:flex-nowrap">
                      <p className="w-full text-sm text-primary">
                        Both parties have accepted the offer, awaiting buyer
                        payment.
                      </p>
                      <p className="w-full text-sm text-primary text-left lg:text-right">
                        February 15, 2025, 10:30 PM GMT+7
                      </p>
                    </div>
                    <div className="flex gap-2 lg:gap-4 items-start flex-wrap lg:flex-nowrap">
                      <p className="w-full text-sm text-primary">
                        Both parties have accepted the offer, awaiting buyer
                        payment.
                      </p>
                      <p className="w-full text-sm text-primary text-left lg:text-right">
                        February 15, 2025, 10:30 PM GMT+7
                      </p>
                    </div>
                  </div>
                </Accordion>
              </div>

              <div className="bg-surface-1 rounded-xl p-4">
                <Accordion
                  id="accordion-2"
                  header={
                    <div className="flex items-center gap-2 flex-1">
                      <Icon
                        icon="mingcute:question-fill"
                        className="text-primary-500 h-5 w-5"
                      />
                      <span className="font-semibold text-primary text-sm lg:text-default">
                        Frequently Asked Question
                      </span>
                    </div>
                  }
                >
                  <div className="flex flex-col gap-4 pt-4">
                    <AccordionGroup>
                      <AccordionItem
                        id="accordion-group-1"
                        title="How does online Escrowly work?"
                      >
                        <p className="text-secondary text-sm">
                          Description full here Description full here
                          Description full here Description full here
                          Description full here Description full here
                          Description full here Description full here
                          Description full here
                        </p>
                      </AccordionItem>
                      <AccordionItem
                        id="accordion-group-2"
                        title="How long does the Escrowly process take?"
                      >
                        <p className="text-secondary text-sm">
                          Description full here Description full here
                          Description full here Description full here
                          Description full here Description full here
                          Description full here Description full here
                          Description full here
                        </p>
                      </AccordionItem>
                      <AccordionItem
                        id="accordion-group-3"
                        title="How does Escrowly.com protect me?"
                      >
                        <p className="text-secondary text-sm">
                          Description full here Description full here
                          Description full here Description full here
                          Description full here Description full here
                          Description full here Description full here
                          Description full here
                        </p>
                      </AccordionItem>
                    </AccordionGroup>

                    <Link to="" className="text-primary-500 text-sm">
                      Need more help?
                    </Link>
                  </div>
                </Accordion>
              </div>

              <Button
                title="Cancel Transaction"
                variant="outline"
                className="text-red-500 w-full hover:!bg-red-0 hover:text-red-600"
              />
            </div>

            {/* Step Closed */}
            <div className="flex flex-col gap-4">
              <div className="bg-surface-1 rounded-xl p-4 mt-4 lg:mt-0">
                <div className="flex-col flex gap-4">
                  <div className="flex gap-2 items-center">
                    <Icon
                      icon="tabler:file-text-filled"
                      className="text-primary-500 h-5 w-5"
                    />
                    <p className="font-semibold text-primary text-sm lg:text-default">
                      Item Details
                    </p>
                  </div>

                  <div className="flex justify-between items-center">
                    <div className="flex flex-col">
                      <p className="text-primary text-sm">Test Integration</p>
                      <p className="text-secondary text-sm">description</p>
                    </div>
                    <p className="text-primary text-sm">$1,000.00</p>
                  </div>
                  <div className="flex justify-between items-center">
                    <p className="text-primary text-sm">Subtotal: </p>
                    <p className="text-primary text-sm">$1,000.00</p>
                  </div>
                  <div className="flex justify-between items-center">
                    <p className="text-primary text-sm">Escrowly fee</p>
                    <p className="text-primary text-sm">$50.00</p>
                  </div>
                  <div className="flex justify-between items-center pt-2 border-t border-t-minimal">
                    <p className="text-primary font-semibold text-sm lg:text-default">
                      Total (USD)
                    </p>
                    <p className="text-primary font-semibold text-sm lg:text-default">
                      $1,050.00
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-surface-1 rounded-xl p-4">
                <Accordion
                  id="accordion-1"
                  header={
                    <div className="flex items-center gap-2 flex-1">
                      <Icon
                        icon="tabler:clock-filled"
                        className="text-primary-500 h-5 w-5"
                      />
                      <span className="font-semibold text-primary text-sm lg:text-default">
                        History
                      </span>
                    </div>
                  }
                >
                  <div className="flex flex-col gap-4 pt-4">
                    <div className="flex gap-2 lg:gap-4 items-start flex-wrap lg:flex-nowrap">
                      <p className="w-full text-sm text-primary">
                        Both parties have accepted the offer, awaiting buyer
                        payment.
                      </p>
                      <p className="w-full text-sm text-primary text-left lg:text-right">
                        February 15, 2025, 10:30 PM GMT+7
                      </p>
                    </div>
                    <div className="flex gap-2 lg:gap-4 items-start flex-wrap lg:flex-nowrap">
                      <p className="w-full text-sm text-primary">
                        Both parties have accepted the offer, awaiting buyer
                        payment.
                      </p>
                      <p className="w-full text-sm text-primary text-left lg:text-right">
                        February 15, 2025, 10:30 PM GMT+7
                      </p>
                    </div>
                  </div>
                </Accordion>
              </div>

              <div className="bg-surface-1 rounded-xl p-4">
                <Accordion
                  id="accordion-2"
                  header={
                    <div className="flex items-center gap-2 flex-1">
                      <Icon
                        icon="mingcute:question-fill"
                        className="text-primary-500 h-5 w-5"
                      />
                      <span className="font-semibold text-primary text-sm lg:text-default">
                        Frequently Asked Question
                      </span>
                    </div>
                  }
                >
                  <div className="flex flex-col gap-4 pt-4">
                    <AccordionGroup>
                      <AccordionItem
                        id="accordion-group-1"
                        title="How does online Escrowly work?"
                      >
                        <p className="text-secondary text-sm">
                          Description full here Description full here
                          Description full here Description full here
                          Description full here Description full here
                          Description full here Description full here
                          Description full here
                        </p>
                      </AccordionItem>
                      <AccordionItem
                        id="accordion-group-2"
                        title="How long does the Escrowly process take?"
                      >
                        <p className="text-secondary text-sm">
                          Description full here Description full here
                          Description full here Description full here
                          Description full here Description full here
                          Description full here Description full here
                          Description full here
                        </p>
                      </AccordionItem>
                      <AccordionItem
                        id="accordion-group-3"
                        title="How does Escrowly.com protect me?"
                      >
                        <p className="text-secondary text-sm">
                          Description full here Description full here
                          Description full here Description full here
                          Description full here Description full here
                          Description full here Description full here
                          Description full here
                        </p>
                      </AccordionItem>
                    </AccordionGroup>

                    <Link to="" className="text-primary-500 text-sm">
                      Need more help?
                    </Link>
                  </div>
                </Accordion>
              </div>
            </div>

            {isMobile
              ? ""
              : currentStep === 0 && (
                  <div className="mt-4 py-2 px-3 border border-minimal bg-primary-transparent rounded-xl w-fit">
                    <div className="flex items-center gap-2">
                      <img
                        src={iconInfo}
                        alt="Agreement"
                        className="dark:invert-[1]"
                      />
                      <div className="flex flex-col gap-1">
                        <p className="text-primary text-sm font-bold">
                          Agreement
                        </p>
                        <p className="text-primary text-xs">
                          While reviewing seller may agree or request changes.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
          </Stepper>
        </div>
      </div>
    </div>
  );
};

export default Buyer;
