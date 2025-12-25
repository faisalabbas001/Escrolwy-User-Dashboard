import Chip from "../../components/Chip";
import Stepper from "../../components/Stepper";
import Accordion from "../../components/Accordion";
import { AccordionGroup, AccordionItem } from "../../components/AccordionGroup";
import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";
import iconClosed from "../../assets/icons/stepper/check-closed.svg";
import iconClosedGreen from "../../assets/icons/stepper/check-closed-green.svg";
import useMediaQuery from "../../lib/useMediaQuery";

// Dummy data Stepper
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
    icon: iconClosed,
  },
  {
    title: "Delivery",
    subtitle: (
      <>
        Finalizing Delivery <br /> Details
      </>
    ),
    icon: iconClosed,
  },
  {
    title: "Inspection",
    subtitle: (
      <>
        Verify & Approve <br /> Delivery
      </>
    ),
    icon: iconClosed,
  },
  {
    title: "Closed",
    subtitle: (
      <>
        Transaction <br /> Closed
      </>
    ),
    icon: iconClosed,
  },
];

const stepsClosed = [
  {
    title: "Transaction Closed",
    icon: iconClosed,
  },
];

const Closed = () => {
  const isMobile = useMediaQuery("(max-width: 64rem)");
  return (
    <div className="p-4 h-full w-full">
      <div className="flex gap-2 items-center">
        <Icon icon="lucide:arrow-down-up" className="text-secondary" />
        <Icon icon="tabler:chevron-right" className="text-secondary" />
        <div className="rounded-lg py-1 px-2 text-primary-500 bg-primary-0/50 dark:bg-white text-sm font-semibold">
          Transaction Details
        </div>
      </div>
      <div className="flex items-center my-4 lg:my-6 justify-between">
        <h1 className="text-primary font-bold text-xl lg:text-3xl">
          Transactions
        </h1>
        <button className="bg-primary-500 text-white flex rounded-lg h-10 pl-4 pr-3 items-center gap-6 relative group cursor-pointer">
          <span className="z-2 text-sm lg:text-default font-medium">
            Download Invoice
          </span>
          <Icon icon="tabler:arrow-right" className="w-4 h-4 z-2" />
          <div className="w-9 h-9 bg-primary-800 absolute right-0.5 z-1 rounded-lg transition-all duration-500 group-hover:w-[calc(100%-4px)]" />
        </button>
      </div>
      <div className="bg-surface-0 border border-minimal rounded-xl p-4 overflow-x-hidden overflow-y-auto max-h-[calc(100dvh_-_182px)] lg:max-h-[calc(100dvh_-_166px)]">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-4 lg:gap-2">
            <div className="flex justify-between items-center flex-wrap lg:flex-nowrap gap-y-3">
              <h1 className="text-2xl text-primary font-semibold w-full">
                Transactions Closed
              </h1>
              <Chip variant="rest" title="Closed" />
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
            steps={isMobile ? stepsClosed : steps}
            orientation={isMobile ? "horizontal" : "vertical"}
            checkCompletedIcon={iconClosedGreen}
            // activeStep={isMobile && steps === stepsClosed ? 4 : 0}
            activeStep={isMobile ? 0 : 4}
          >
            {isMobile
              ? [
                  <div key="1" className="flex flex-col gap-4">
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
                            <p className="text-primary text-sm">
                              Test Integration
                            </p>
                            <p className="text-secondary text-sm">
                              description
                            </p>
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
                              Both parties have accepted the offer, awaiting
                              buyer payment.
                            </p>
                            <p className="w-full text-sm text-primary text-left lg:text-right">
                              February 15, 2025, 10:30 PM GMT+7
                            </p>
                          </div>
                          <div className="flex gap-2 lg:gap-4 items-start flex-wrap lg:flex-nowrap">
                            <p className="w-full text-sm text-primary">
                              Both parties have accepted the offer, awaiting
                              buyer payment.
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
                  </div>,
                ]
              : [
                  <div key="0" className="flex flex-col gap-4" />,
                  <div key="1" className="flex flex-col gap-4" />,
                  <div key="2" className="flex flex-col gap-4" />,
                  <div key="3" className="flex flex-col gap-4" />,
                  <div key="4" className="flex flex-col gap-4">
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
                            <p className="text-primary text-sm">
                              Test Integration
                            </p>
                            <p className="text-secondary text-sm">
                              description
                            </p>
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
                              Both parties have accepted the offer, awaiting
                              buyer payment.
                            </p>
                            <p className="w-full text-sm text-primary text-left lg:text-right">
                              February 15, 2025, 10:30 PM GMT+7
                            </p>
                          </div>
                          <div className="flex gap-2 lg:gap-4 items-start flex-wrap lg:flex-nowrap">
                            <p className="w-full text-sm text-primary">
                              Both parties have accepted the offer, awaiting
                              buyer payment.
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
                  </div>,
                ]}
          </Stepper>
        </div>
      </div>
    </div>
  );
};

export default Closed;
