import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import Chip from "../../components/Chip";
import Stepper from "../../components/Stepper";
import Accordion from "../../components/Accordion";
import { AccordionGroup, AccordionItem } from "../../components/AccordionGroup";
import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";
import iconInfo from "../../assets/icons/info-icon-rect.svg";
import iconSearch from "../../assets/icons/stepper/search.svg";
import iconTruck from "../../assets/icons/stepper/truck.svg";
import iconPayment from "../../assets/icons/stepper/payment.svg";
import iconClosed from "../../assets/icons/stepper/check-closed.svg";
import iconSearchDark from "../../assets/icons/stepper/search-dark.svg";
import iconTruckDark from "../../assets/icons/stepper/truck-dark.svg";
import iconPaymentDark from "../../assets/icons/stepper/payment-dark.svg";
import iconClosedDark from "../../assets/icons/stepper/check-closed-dark.svg";
import successIcon from "../../assets/icons/successIcon.svg";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogHeader,
  DialogDescription,
} from "@/components/ui/dialog";

import useMediaQuery from "../../lib/useMediaQuery";

const stepVariants = [
  { variant: "warning", title: "Awaiting Agreement" },
  { variant: "success", title: "Awaiting Payment" },
  { variant: "rest", title: "Requires Seller Action" },
  { variant: "error", title: "Requires Your Action" },
  { variant: "rest", title: "Closed" },
];

const Broker = () => {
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

  const [currentStep, setCurrentStep] = useState(0);

  const isLastStep = currentStep === steps.length - 1;

  const [showDialog, setShowDialog] = useState(false);

  const [hasDialogShown, setHasDialogShown] = useState(false);

  useEffect(() => {
    if (currentStep === 4 && !hasDialogShown) {
      setHasDialogShown(true);
      setTimeout(() => {
        setShowDialog(true);
        setTimeout(() => {
          setAnimate(true);
        }, 10);
      }, 2000);
    }
  }, [currentStep, hasDialogShown]);

  const isMobile = useMediaQuery("(max-width: 64rem)");

  const filteredSteps = steps.map((step) => ({
    ...step,
    title: isMobile ? "" : step.title,
  }));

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
              brokering a transaction where{" "}
              <Link className="text-primary-500" to="#">
                {" "}
                islam.fahad@gmail.com{" "}
              </Link>{" "}
              is selling{" "}
              <span className="font-semibold">General Merchandise</span> to{" "}
              <Link className="text-primary-500" to="#">
                {" "}
                islam.fahad@gmail.com{" "}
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
            </div>

            {/* Step Payment */}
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

            {/* Step Delivery */}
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

            {/* Step Inspection */}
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
      {showDialog && (
        <Dialog open={showDialog} onOpenChange={setShowDialog}>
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
              Transaction Completed Successfully!
            </DialogTitle>
            <DialogDescription className="text-secondary">
              The Buyer has accepted the transaction. <br />
              Your broker commission payment is being processed, thank you for
              facilitating a secure transaction!
            </DialogDescription>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
};

export default Broker;
