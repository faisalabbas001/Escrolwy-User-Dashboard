import React, { useState } from "react";
import Button from "../../components/Button";
import Dropdown from "../../components/Dropdown";
import Input from "../../components/Input";
import InputPassword from "../../components/InputPassword";
import Textarea from "../../components/Textarea";
import { Tabs, Tab } from "../../components/Tabs";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "../../components/Popover";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Icon } from "@iconify/react";
import logoOverlay from "../../assets/icons/logo-overlay.svg";
import infoIcon from "../../assets/icons/info-icon.svg";
import { Switch } from "@/components/ui/switch";
import iconKey from "../../assets/icons/account/key.svg";
import iconTrx from "../../assets/icons/account/transcation.svg";
import iconAcc from "../../assets/icons/account/account.svg";
import iconMilestone from "../../assets/icons/account/event.svg";
import iconMarketing from "../../assets/icons/account/marketing.svg";
import iconSms from "../../assets/icons/account/sms.svg";
import iconInfo from "../../assets/icons/info-icon-rect.svg";
import currencyTether from "../../assets/icons/currency/tether.svg";
import currencyUsdc from "../../assets/icons/currency/usdc.svg";
import qrCode from "../../assets/icons/qr-code.svg";
import currencyUsd from "../../assets/icons/currency/usd.svg";
import iconCs from "../../assets/icons/icon-cs.svg";
import iconAccount3d from "../../assets/icons/3d-account.svg";
import iconCompany3d from "../../assets/icons/3d-company.svg";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import useMediaQuery from "../../lib/useMediaQuery";
import iconChecked from "../../assets/icons/iconChecked.svg";
import imgEnglish from "../../assets/icons/country/english.svg";
import imgChina from "../../assets/icons/country/china.svg";
import imgFrance from "../../assets/icons/country/france.svg";
import imgGermany from "../../assets/icons/country/germany.svg";
import imgRussian from "../../assets/icons/country/russian.svg";

// Dummy data Language
const dataLanguage = [
  {
    id: 1,
    label: "English",
    img: imgEnglish,
  },
  {
    id: 2,
    label: "中文(简体)",
    img: imgChina,
  },
  {
    id: 3,
    label: "Français",
    img: imgFrance,
  },
  {
    id: 4,
    label: "Deutsch",
    img: imgGermany,
  },
  {
    id: 5,
    label: "Русский",
    img: imgRussian,
  },
];

// Dummy data Account Notifications
const dataAccountNotifications = [
  {
    img: iconTrx,
    label: "Transaction Event Notifications",
    idSwitch: "trx-notif",
  },
  {
    img: iconAcc,
    label: "Account Event Notifications",
    idSwitch: "acc-event",
  },
  {
    img: iconMilestone,
    label: "Milestone Event Notifications",
    idSwitch: "milestone-event",
  },
  {
    img: iconMarketing,
    label: "Marketing Emails",
    idSwitch: "marketing-email",
  },
  {
    img: iconSms,
    label: "Transaction SMS Notifications",
    idSwitch: "trx-sms",
  },
];

// Dummy data Assets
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

// Dummy data Network
const dataNetwork = [
  {
    id: 1,
    label: "Tron (TRC20)",
  },
  {
    id: 2,
    label: "Tron (TRC21)",
  },
  {
    id: 3,
    label: "Tron (TRC22)",
  },
];

// Dummy data Country
const dataCountry = [
  {
    id: 1,
    label: "Indonesia",
  },
  {
    id: 2,
    label: "Singapore",
  },
  {
    id: 3,
    label: "Malaysia",
  },
];

// Dummy data List Payment
const dataListPayment = [
  {
    img: currencyTether,
    title: "USDT Tether USD",
    coin: "TRC20",
    token: "TP1CNSjCbi1jJ9Bvwqqg5pTpCvUcsom24F",
    classButton:
      "py-2 px-3 rounded-lg font-bold text-primary cursor-pointer transition-all duration-300 hover:bg-surface-1 text-sm",
    labelButton: "Default",
  },
  {
    img: currencyUsdc,
    title: "USDT",
    coin: "ERC20",
    token: "TP1CNSjCbi1jJ9Bvwqqg5pTpCvUcsom24F",
    classButton:
      "py-2 px-3 font-bold text-primary-500 cursor-pointer rounded-lg transition-all duration-300 hover:bg-primary-0 text-sm",
    labelButton: "Set as Default",
  },
];

const AccountNotification = () => {
  const [selectedLanguage, setSelectedLanguage] = useState(null);

  const [accountType, setAccountType] = useState("individual");

  const [date, setDate] = React.useState();

  const [switchStates, setSwitchStates] = useState({});

  const toggleSwitch = (id) => {
    setSwitchStates((prev) => ({
      ...prev,
      [id]: !prev[id], // Toggle switch state
    }));
  };

  const toggleTooltip = (id) => {
    setOpenTooltipStates((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };
  const [openTooltipStates, setOpenTooltipStates] = useState({});
  const [openTooltipDisplay, setOpenTooltipDisplay] = useState(false);
  const [openTooltipCompany, setOpenTooltipCompany] = useState(false);
  const isMobile = useMediaQuery("(max-width: 64rem)");

  return (
    <div className="p-4 h-full w-full">
      <h1 className="text-primary font-bold text-xl lg:text-3xl mb-6">
        Account Settings
      </h1>
      <Tabs active={3}>
        <Tab title="Account Info">
          <div className="bg-surface-0 border border-minimal rounded-xl p-4 lg:p-6 gap-6 flex flex-col overflow-x-hidden overflow-y-auto max-h-[calc(100dvh_-_200px)] lg:max-h-[calc(100dvh_-_166px)]">
            <h2 className="font-semibold text-primary text-lg lg:text-xl">
              Account Info
            </h2>
            <div className="flex flex-col gap-4">
              <div className="flex gap-4 flex-wrap lg:flex-nowrap">
                <div className="flex flex-col gap-2 w-full">
                  <label className="font-medium text-sm text-primary">
                    Registered Company Name
                  </label>
                  <Input type="text" placeholder="Registered Company Name" />
                </div>
                <div className="flex flex-col gap-2 w-full">
                  <div className="flex gap-2">
                    <label className="font-medium text-sm text-primary">
                      Display Name
                    </label>
                    <TooltipProvider>
                      <Tooltip
                        open={isMobile ? openTooltipDisplay : undefined}
                        onOpenChange={setOpenTooltipDisplay}
                      >
                        <TooltipTrigger
                          asChild
                          onClick={() =>
                            isMobile &&
                            setOpenTooltipDisplay(!openTooltipDisplay)
                          }
                        >
                          <img src={infoIcon} alt="Display Name" />
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>
                            This is the name that is visible to other users that
                            you are transacting with.
                          </p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </div>
                  <Input type="text" placeholder="Display Name" />
                </div>
              </div>
              <div className="flex gap-4 flex-wrap lg:flex-nowrap">
                <div className="flex flex-col gap-2 w-full">
                  <label className="font-medium text-sm text-primary">
                    Email Address
                  </label>
                  <Input type="email" placeholder="Email Address" />
                </div>
                <div className="flex flex-col gap-2 w-full">
                  <label className="font-medium text-sm text-primary">
                    Primary Phone
                  </label>
                  <Input type="number" placeholder="Primary Phone" />
                </div>
              </div>
              <div className="flex flex-col gap-2 w-full">
                <div className="flex gap-2">
                  <label className="font-medium text-sm text-primary">
                    Company Representative Name
                  </label>
                  <TooltipProvider>
                    <Tooltip
                      open={isMobile ? openTooltipCompany : undefined}
                      onOpenChange={setOpenTooltipCompany}
                    >
                      <TooltipTrigger
                        asChild
                        onClick={() =>
                          isMobile && setOpenTooltipCompany(!openTooltipCompany)
                        }
                      >
                        <img src={infoIcon} alt="Company Representative Name" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>
                          This is either an owner, officer or authorsed
                          representative of the company.
                        </p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>
                <Input type="text" placeholder="Company Representative Name" />
              </div>
              <div className="flex flex-col gap-2 w-full">
                <label className="font-medium text-sm text-primary">
                  Company Billing Address{" "}
                  <span className="text-secondary">(optional)</span>
                </label>
                <Textarea
                  type="text"
                  placeholder="Company Representative Name"
                />
              </div>
              <Button title="Update Account" />
            </div>
          </div>
        </Tab>
        <Tab title="Password">
          <div className="bg-surface-0 border border-minimal rounded-xl p-4 lg:p-6 gap-6 flex flex-col overflow-x-hidden overflow-y-auto max-h-[calc(100dvh_-_200px)] lg:max-h-[calc(100dvh_-_166px)]">
            <h2 className="font-semibold text-primary text-lg lg:text-xl">
              Password
            </h2>
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-2 w-full">
                <label className="font-medium text-sm text-primary">
                  Current Password
                </label>
                <InputPassword placeholder="Current Password" />
              </div>
              <div className="flex flex-col gap-2 w-full">
                <label className="font-medium text-sm text-primary">
                  New Password
                </label>
                <InputPassword placeholder="New Password" />
              </div>
              <div className="flex flex-col gap-2 w-full">
                <label className="font-medium text-sm text-primary">
                  Confirm Password
                </label>
                <InputPassword placeholder="Confirm Password" />
              </div>
              <Button title="Update Password" />
            </div>
          </div>
        </Tab>
        <Tab title="Two Factor Auth">
          <div className="bg-surface-0 border border-minimal rounded-xl p-4 lg:p-6 gap-6 flex flex-col overflow-x-hidden overflow-y-auto max-h-[calc(100dvh_-_200px)] lg:max-h-[calc(100dvh_-_166px)]">
            <div className="flex flex-col gap-1">
              <h2 className="font-semibold text-primary text-lg lg:text-xl">
                Two Factor Authentication
              </h2>
              <p className="text-secondary text-base">
                Two-factor authentication increases the security on your
                account. Whenever you sign-in to your account, you’ll need to
                enter your password and a security code.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <div className="border border-minimal p-4 rounded-xl">
                <div className="flex items-center justify-between gap-4 flex-wrap lg:flex-nowrap">
                  <div className="flex items-center gap-4">
                    <div className="bg-surface-1 min-w-12 min-h-12 rounded-full flex items-center justify-center">
                      <img src={iconKey} alt="Two Factor Authentication" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <p className="text-primary font-medium">
                        Authenticator App
                      </p>
                      <p className="text-secondary text-sm">
                        Generate security codes via an authenticator app
                      </p>
                    </div>
                  </div>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button title="Set-up" className="w-full lg:w-fit" />
                    </DialogTrigger>
                    <DialogContent className="p-0 gap-0 sm:max-w-150">
                      <DialogTitle className="p-6 border-b border-b-minimal">
                        <div className="flex flex-col gap-2">
                          <p className="text-primary font-bold text-xl">
                            Scan to Set-up
                          </p>
                          <p className="text-secondary font-normal text-base">
                            Scan the QR code with Authy or Google Authenticator
                            to set up two-factor authentication (2FA) for added
                            security.
                          </p>
                        </div>
                      </DialogTitle>
                      <div className="p-6 overflow-y-auto overflow-x-hidden max-h-[calc(100dvh_-_272px)]">
                        <div className="flex flex-col gap-8">
                          <div className="flex flex-col gap-2">
                            <div className="flex items-center gap-3">
                              <div className="bg-primary-0 text-primary-500 py-1 px-2 rounded-xl font-medium text-xs lg:text-sm border border-primary-500 text-nowrap">
                                Step 1
                              </div>
                              <p className="font-semibold text-primary text-base">
                                Download and install <i>Authy</i> or{" "}
                                <i>Google Authenticator</i>
                              </p>
                            </div>
                            <p className="text-secondary text-base">
                              Download and install Authy or Google Authenticator
                              on your phone or tablet to generate secure
                              authentication codes for your account.
                            </p>
                          </div>
                          <div className="flex flex-col gap-2">
                            <div className="flex items-center gap-3">
                              <div className="bg-primary-0 text-primary-500 py-1 px-2 rounded-xl font-medium text-xs lg:text-sm border border-primary-500 text-nowrap">
                                Step 2
                              </div>
                              <p className="font-semibold text-primary text-base">
                                Scan the QR Code
                              </p>
                            </div>
                            <p className="text-secondary text-base">
                              Open the authenticator app and scan the image
                              using your phones camera.
                            </p>
                            <div className="p-4 border border-minimal rounded-xl flex gap-4 items-center">
                              <div className="w-28 h-28 lg:w-36 lg:h-36">
                                <img
                                  src={qrCode}
                                  alt="Scan the QR Code"
                                  className="w-full h-full dark:invert-[1]"
                                />
                              </div>
                              <div className="flex flex-col gap-3 flex-1">
                                <div className="flex flex-col gap-1">
                                  <p className="text-primary font-bold text-base">
                                    Unable to scan the QR code?
                                  </p>
                                  <p className="text-sm text-secondary">
                                    Please enter the code below:
                                  </p>
                                </div>
                                <div className="py-1 px-3 bg-surface-1 rounded-lg w-full">
                                  <span className="text-sm uppercase font-bold text-secondary">
                                    RIZTGYSB3HEZZRA1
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
                          </div>
                          <div className="flex flex-col gap-4">
                            <div className="flex flex-col gap-2">
                              <div className="flex items-center gap-3">
                                <div className="bg-primary-0 text-primary-500 py-1 px-2 rounded-xl font-medium text-xs lg:text-sm border border-primary-500 text-nowrap">
                                  Step 3
                                </div>
                                <p className="font-semibold text-primary text-base">
                                  Enter your Authentication Code
                                </p>
                              </div>
                              <p className="text-secondary text-base">
                                Please enter the authentication code sent to
                                your registered device to verify your identity
                                and proceed securely.
                              </p>
                            </div>
                            <InputOTP maxLength={5}>
                              <InputOTPGroup>
                                <InputOTPSlot index={0} />
                                <InputOTPSlot index={1} />
                                <InputOTPSlot index={2} />
                                <InputOTPSlot index={3} />
                                <InputOTPSlot index={4} />
                              </InputOTPGroup>
                            </InputOTP>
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
                          <Button title="Verify" className="w-full" />
                        </div>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>
              </div>
            </div>
          </div>
        </Tab>
        <Tab title="Notifications">
          <div className="bg-surface-0 border border-minimal rounded-xl p-4 lg:p-6 gap-6 flex flex-col overflow-x-hidden overflow-y-auto max-h-[calc(100dvh_-_200px)] lg:max-h-[calc(100dvh_-_166px)]">
            <h2 className="font-semibold text-primary text-lg lg:text-xl">
              Notifications
            </h2>
            <div className="flex flex-col gap-4">
              {dataAccountNotifications.map((item, index) => (
                <div
                  key={index}
                  className="border border-minimal p-4 rounded-xl hover:bg-primary/[0.04] transition-all duration-300 cursor-pointer"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 lg:w-12 lg:h-12 bg-surface-1 rounded-full flex items-center justify-center">
                      <img
                        src={item.img}
                        alt={item.label}
                        className="w-5 h-5 lg:w-6 lg:h-6"
                      />
                    </div>
                    <div className="flex items-center gap-2 flex-1">
                      <p className="text-primary font-medium text-base">
                        {item.label}
                      </p>
                      <TooltipProvider>
                        <Tooltip
                          open={
                            isMobile
                              ? openTooltipStates[item.idSwitch]
                              : undefined
                          }
                          onOpenChange={(open) =>
                            setOpenTooltipStates((prev) => ({
                              ...prev,
                              [item.idSwitch]: open,
                            }))
                          }
                        >
                          <TooltipTrigger
                            asChild
                            onClick={() =>
                              isMobile && toggleTooltip(item.idSwitch)
                            }
                          >
                            <img
                              src={iconInfo}
                              alt={item.label}
                              className="dark:invert-[1]"
                            />
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>Lorem Ipsum</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </div>
                    <Switch
                      onClick={() => toggleSwitch(item.idSwitch)}
                      id={item.idSwitch}
                      checked={switchStates[item.idSwitch] || false}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Tab>
        <Tab title="Payment Methods">
          <div className="bg-surface-0 border border-minimal rounded-xl p-4 lg:p-6 gap-6 flex flex-col overflow-x-hidden overflow-y-auto max-h-[calc(100dvh_-_200px)] lg:max-h-[calc(100dvh_-_166px)]">
            <div className="flex justify-between items-center">
              <h2 className="font-semibold text-primary text-lg lg:text-xl">
                Payment Methods
              </h2>
              <Dialog>
                <DialogTrigger asChild>
                  <Button title="Add New Method" />
                </DialogTrigger>
                <DialogContent className="p-0 gap-0 sm:max-w-150">
                  <DialogTitle className="p-6 border-b border-b-minimal">
                    <div className="flex flex-col gap-2">
                      <p className="text-primary font-bold text-xl">
                        Add New Method
                      </p>
                      <p className="text-secondary font-normal text-base">
                        Select & Configure Crypto Payment
                      </p>
                    </div>
                  </DialogTitle>
                  <div className="p-4 lg:p-6">
                    <div className="flex flex-col gap-4">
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
                          Address
                        </label>
                        <Input type="text" placeholder="Address" />
                      </div>
                      <div className="flex flex-col gap-2 w-full">
                        <label className="font-medium text-sm text-primary">
                          Network
                        </label>
                        <Dropdown
                          users={dataNetwork}
                          placeholder="Select Network"
                        />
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
                      <Button title="Add New Method" className="w-full" />
                    </div>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
            <div className="flex flex-col gap-4">
              {dataListPayment.map((item, index) => (
                <div
                  key={index}
                  className="border border-minimal p-4 rounded-xl transition-all duration-300 hover:bg-surface-1"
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
                    <div className="flex gap-4 items-center w-full justify-between lg:w-fit">
                      <button className={item.classButton}>
                        {item.labelButton}
                      </button>
                      <button className="bg-transparent p-2 transition-all duration-300 rounded-lg hover:bg-surface-0 cursor-pointer">
                        <Icon
                          icon="iconoir:trash"
                          className="text-red-500 w-6 h-6 cursor-pointer"
                        />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Tab>
        <Tab title="Payment Limits">
          <div className="bg-surface-0 border border-minimal rounded-xl p-4 lg:p-6 gap-6 flex flex-col overflow-x-hidden overflow-y-auto max-h-[calc(100dvh_-_200px)] lg:max-h-[calc(100dvh_-_166px)]">
            <div className="flex flex-col gap-1">
              <h2 className="font-semibold text-primary text-lg lg:text-xl">
                Your Monthly Transfer Limit
              </h2>
              <p className="text-secondary text-sm">
                Set and manage your monthly payment limits. Start with standard
                limits and unlock higher transaction limits by completing
                business application, giving you more flexibility and control.
              </p>
            </div>
            <div className="flex gap-6 flex-wrap lg:flex-nowrap">
              <div className="border border-minimal p-4 rounded-xl w-full relative overflow-hidden">
                <div className="flex flex-col gap-4 z-1 relative h-full">
                  <div className="flex flex-col gap-1">
                    <p className="text-primary font-semibold text-lg">
                      Current Limit
                    </p>
                    <p className="text-secondary text-sm">
                      Your Current Monthly Transfer Limit
                    </p>
                  </div>
                  <ul className="divide-y divide-minimal/10 h-full">
                    <li>
                      <div className="p-3 flex gap-4 items-start">
                        <img src={currencyUsd} alt="USD" />
                        <div className="flex flex-col">
                          <p className="text-primary font-medium">
                            $2,000,000 USD
                          </p>
                          <p className="text-secondary text-sm">
                            Crypto Withdrawal Limit
                          </p>
                        </div>
                      </div>
                    </li>
                  </ul>
                  <Button
                    variant="nude"
                    title="This is your current plan"
                    className="text-secondary hover:bg-surface-0 w-fit mx-auto"
                  />
                </div>
                <img
                  src={logoOverlay}
                  alt="Verified Plus+"
                  className="absolute w-53.75 h-53.75 -bottom-17 -right-17.5 z-0 user-drag-none"
                />
              </div>
              <div className="border border-minimal p-4 bg-primary-500 rounded-xl max-w-full lg:max-w-80 w-full relative overflow-hidden">
                <div className="flex flex-col gap-4 z-1 relative">
                  <div className="flex flex-col gap-1">
                    <p className="text-white font-semibold text-lg">
                      Verified Plus+
                    </p>
                    <p className="text-white text-sm">
                      Your New Monthly Transfer Limit
                    </p>
                  </div>
                  <ul className="divide-y divide-minimal/10">
                    <li>
                      <div className="p-3 flex gap-4 items-start">
                        <img src={currencyUsd} alt="USD" />
                        <div className="flex flex-col">
                          <p className="text-white font-medium">
                            $10,000,000 USD
                          </p>
                          <p className="text-white/80 text-sm">
                            Crypto Withdrawal Limit
                          </p>
                        </div>
                      </div>
                    </li>
                    <li>
                      <div className="p-3 flex gap-4 items-start">
                        <img src={iconCs} alt="USD" />
                        <div className="flex flex-col">
                          <p className="text-white font-medium">
                            Higher Priority Support Tickets
                          </p>
                          <p className="text-white/80 text-sm">
                            Support Ticket
                          </p>
                        </div>
                      </div>
                    </li>
                  </ul>
                  <Button
                    variant="outline"
                    title="Increase Payout Limit"
                    className="text-primary-500 hover:!bg-primary-600 hover:text-white dark:!bg-white dark:hover:!bg-surface-0"
                  />
                </div>
                <img
                  src={logoOverlay}
                  alt="Verified Plus+"
                  className="absolute w-53.75 h-53.75 -bottom-17 -right-17.5 z-0 user-drag-none"
                />
              </div>
            </div>
          </div>
        </Tab>
        <Tab title="Account Type">
          <div className="bg-surface-0 border border-minimal rounded-xl p-4 lg:p-6 gap-6 flex flex-col overflow-x-hidden overflow-y-auto max-h-[calc(100dvh_-_200px)] lg:max-h-[calc(100dvh_-_166px)]">
            <div className="flex flex-col gap-1">
              <h2 className="font-semibold text-primary text-lg lg:text-xl">
                Verify Your Account
              </h2>
              <p className="text-secondary text-sm">
                We verify the identity of all users to protect both sides of the
                transaction. Your verified account details must match the
                information provided during registration to ensure secure
                transactions on Escrowly.com
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <p className="text-primary font-bold text-lg">Account type</p>
              <div className="flex gap-4 flex-wrap lg:flex-nowrap">
                {/* Select Individual */}
                <div
                  className="rounded-xl p-4 bg-surface-0 dark:bg-surface-2 cursor-pointer drop-shadow-(--drop-shadow-black) w-full"
                  onClick={() => setAccountType("individual")}
                >
                  <div className="flex gap-3 items-start">
                    <div className="w-16 h-16 bg-surface-1 rounded-xl flex items-center justify-center">
                      <img
                        src={iconAccount3d}
                        alt="Account type"
                        className="w-10 h-10"
                      />
                    </div>
                    <div className="flex flex-col gap-1 flex-1">
                      <p className="font-semibold text-primary">Individual</p>
                      <p className="text-secondary text-sm">
                        Buy or sell under your own name.
                      </p>
                    </div>
                    {accountType === "individual" ? (
                      <div className="w-5 h-5 border-[1.5px] border-primary-500 rounded-full flex items-center justify-center bg-primary-500">
                        <Icon icon="tabler:check" className="text-white" />
                      </div>
                    ) : (
                      <div className="w-5 h-5 border-[1.5px] border-tertiary rounded-full flex items-center justify-center"></div>
                    )}
                  </div>
                </div>

                {/* Select Company */}
                <div
                  className="rounded-xl p-4 bg-surface-0 dark:bg-surface-2 cursor-pointer drop-shadow-(--drop-shadow-black) w-full"
                  onClick={() => setAccountType("company")}
                >
                  <div className="flex gap-3 items-start">
                    <div className="w-16 h-16 bg-surface-1 rounded-xl flex items-center justify-center">
                      <img
                        src={iconCompany3d}
                        alt="Account type"
                        className="w-10 h-10"
                      />
                    </div>
                    <div className="flex flex-col gap-1 flex-1">
                      <p className="font-semibold text-primary">Company</p>
                      <p className="text-secondary text-sm">
                        Buy or sell under your business name.
                      </p>
                    </div>
                    {accountType === "company" ? (
                      <div className="w-5 h-5 border-[1.5px] border-primary-500 rounded-full flex items-center justify-center bg-primary-500">
                        <Icon icon="tabler:check" className="text-white" />
                      </div>
                    ) : (
                      <div className="w-5 h-5 border-[1.5px] border-tertiary rounded-full flex items-center justify-center"></div>
                    )}
                  </div>
                </div>
              </div>

              {/* Individual Form */}
              {accountType === "individual" && (
                <div className="flex gap-6 flex-col">
                  <div className="flex gap-4 flex-wrap lg:flex-nowrap">
                    <div className="flex flex-col gap-2 w-full">
                      <label className="font-medium text-sm text-primary">
                        First Name
                      </label>
                      <Input type="text" placeholder="First Name" />
                    </div>
                    <div className="flex flex-col gap-2 w-full">
                      <label className="font-medium text-sm text-primary">
                        Middle Name (Optional)
                      </label>
                      <Input type="text" placeholder="Middle Name" />
                    </div>
                    <div className="flex flex-col gap-2 w-full">
                      <label className="font-medium text-sm text-primary">
                        Last Name
                      </label>
                      <Input type="text" placeholder="Last Name" />
                    </div>
                  </div>
                  <div className="flex gap-4 flex-wrap lg:flex-nowrap">
                    <div className="flex flex-col gap-2 w-full">
                      <label className="font-medium text-sm text-primary">
                        Date of Birth
                      </label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <div className="rounded-xl bg-surface-0 border border-minimal py-3 px-4 outline outline-transparent focus:ring-2 focus:ring-primary-500 transition-all duration-300">
                            <div
                              className={`flex items-center ${!date} && "text-muted-foreground"`}
                            >
                              {date ? (
                                <span className="w-full text-primary text-sm">
                                  {format(date, "dd/MM/yyyy")}
                                </span>
                              ) : (
                                <span className="w-full text-sm text-secondary">
                                  Pick a date
                                </span>
                              )}
                              <Icon
                                icon="lucide:calendar"
                                className="w-6 h-6 text-secondary"
                              />
                            </div>
                          </div>
                        </PopoverTrigger>
                        <PopoverContent
                          className="w-auto p-0 z-10 bg-surface-0 border border-minimal rounded-xl"
                          align="start"
                        >
                          <Calendar
                            mode="single"
                            selected={date}
                            onSelect={setDate}
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                    </div>
                    <div className="flex flex-col gap-2 w-full">
                      <label className="font-medium text-sm text-primary">
                        Phone Number
                      </label>
                      <Input type="text" placeholder="Phone Number" />
                    </div>
                  </div>
                  <div className="flex flex-col gap-2 w-full">
                    <label className="font-medium text-sm text-primary">
                      Country
                    </label>
                    <Dropdown
                      users={dataCountry}
                      placeholder="Select Country"
                    />
                  </div>
                  <div className="flex flex-col gap-2 w-full">
                    <label className="font-medium text-sm text-primary">
                      Address <span className="text-secondary">(Optional)</span>
                    </label>
                    <Textarea type="text" placeholder="Address" />
                  </div>
                </div>
              )}

              {/* Company Form */}
              {accountType === "company" && (
                <div className="flex gap-6 flex-col">
                  <div className="flex flex-col gap-2 w-full">
                    <label className="font-medium text-sm text-primary">
                      Company Name
                    </label>
                    <Input type="text" placeholder="Company Name" />
                  </div>
                  <div className="flex flex-col gap-2 w-full">
                    <label className="font-medium text-sm text-primary">
                      Country
                    </label>
                    <Dropdown
                      users={dataCountry}
                      placeholder="Select Country"
                    />
                  </div>
                  <div className="flex flex-col gap-2 w-full">
                    <label className="font-medium text-sm text-primary">
                      Address <span className="text-secondary">(optional)</span>
                    </label>
                    <Textarea type="text" placeholder="Address" />
                  </div>
                </div>
              )}
            </div>

            <Button title="Verify Now" />
          </div>
        </Tab>
        <Tab title="Languages">
          <div className="bg-surface-0 border border-minimal rounded-xl p-4 lg:p-6 gap-6 flex flex-col overflow-x-hidden overflow-y-auto max-h-[calc(100dvh_-_200px)] lg:max-h-[calc(100dvh_-_166px)]">
            <div className="flex flex-col gap-1">
              <h2 className="font-semibold text-primary text-lg lg:text-xl">
                Select Language
              </h2>
              <p className="text-secondary text-sm">
                Choose your preferred language for the app interface and
                notifications. Your selection will personalize your experience
                across the platform.
              </p>
            </div>
            <ul
              className="min-w-full w-max rounded-xl bg-surface-0 flex flex-col gap-2 max-h-72 overflow-y-auto"
              role="listbox"
            >
              {dataLanguage.map((i, index) => (
                <li
                  key={index}
                  className={`relative rounded-xl cursor-pointer py-3 px-4 flex items-center gap-3 text-primary select-none 
            hover:bg-surface-1 ${
              selectedLanguage === index ? "bg-surface-1" : "bg-surface-0"
            }`}
                  role="option"
                  onClick={() => setSelectedLanguage(index)}
                >
                  <img
                    alt={i.label}
                    className="w-5 h-5 rounded-full"
                    src={i.img}
                  />
                  <div className="flex items-center justify-between gap-2 w-full">
                    <span className="text-ellipsis-1 text-sm">{i.label}</span>
                    {selectedLanguage === index && (
                      <img
                        src={iconChecked}
                        alt="Checked"
                        className="w-5 h-5"
                      />
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Tab>
      </Tabs>
    </div>
  );
};

export default AccountNotification;
