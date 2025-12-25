import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Contact from "./pages/contact/Contact";
import SubmitInquiry from "./pages/contact/SubmitInquiry";
import ContactTable from "./pages/contact/ContactTable";
import Transaction from "./pages/transaction/Transaction";
import StartTransaction from "./pages/transaction/StartTransaction";
import TransactionCreate from "./pages/transaction/TransactionCreate";
import TransactionAll from "./pages/transaction/TransactionAll";
import TransactionActive from "./pages/transaction/TransactionActive";
import TransactionComplete from "./pages/transaction/TransactionComplete";
import TransactionDispute from "./pages/transaction/TransactionDispute";
import AccountAuth from "./pages/account/AccountAuth";
import AccountInfo from "./pages/account/AccountInfo";
import AccountNotification from "./pages/account/AccountNotification";
import AccountPassword from "./pages/account/AccountPassword";
import AccountPayLimit from "./pages/account/AccountPayLimit";
import AccountPayMethod from "./pages/account/AccountPayMethod";
import AccountVerification from "./pages/account/AccountVerification";
import AccountLanguage from "./pages/account/AccountLanguage";
import Payment from "./pages/detail-trx/Payment";
import PaymentComplete from "./pages/detail-trx/PaymentComplete";
import PaymentReceived from "./pages/detail-trx/PaymentReceived";
import DepositIssue from "./pages/detail-trx/DepositIssue";
import Buyer from "./pages/detail-trx/Buyer";
import Seller from "./pages/detail-trx/Seller";
import Broker from "./pages/detail-trx/Broker";
import Closed from "./pages/detail-trx/Closed";
import WalletOverview from "./pages/wallet/Overview";
import WalletMain from "./pages/wallet/Main";
import WalletEscrow from "./pages/wallet/Escrow";
import SignIn from "./pages/sign-in/SignIn";
import SignUp from "./pages/sign-up/SignUp";

const router = createBrowserRouter([
  { path: "/contact/submit-inquiry", element: <SubmitInquiry /> },
  { path: "/transaction/start-transaction", element: <StartTransaction /> },
  { path: "/detail-trx/payment", element: <Payment /> },
  { path: "/detail-trx/complete", element: <PaymentComplete /> },
  { path: "/detail-trx/received", element: <PaymentReceived /> },
  { path: "/detail-trx/deposit-issue", element: <DepositIssue /> },
  {
    path: "/transaction/transaction-create",
    element: <TransactionCreate />,
  },
  { path: "/sign-in", element: <SignIn /> },
  { path: "/sign-up", element: <SignUp /> },
  {
    path: "/",
    element: <Layout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/contact", element: <Contact /> },
      { path: "/transaction", element: <Transaction /> },
      { path: "/contact/contact-table", element: <ContactTable /> },
      { path: "/transaction/transaction-all", element: <TransactionAll /> },
      {
        path: "/transaction/transaction-active",
        element: <TransactionActive />,
      },
      {
        path: "/transaction/transaction-complete",
        element: <TransactionComplete />,
      },
      {
        path: "/transaction/transaction-dispute",
        element: <TransactionDispute />,
      },
      { path: "/account/account-auth", element: <AccountAuth /> },
      { path: "/account/account-info", element: <AccountInfo /> },
      {
        path: "/account/account-notification",
        element: <AccountNotification />,
      },
      { path: "/account/account-password", element: <AccountPassword /> },
      { path: "/account/account-payment-limit", element: <AccountPayLimit /> },
      {
        path: "/account/account-payment-method",
        element: <AccountPayMethod />,
      },
      {
        path: "/account/account-verification",
        element: <AccountVerification />,
      },
      {
        path: "/account/account-language",
        element: <AccountLanguage />,
      },
      { path: "/detail-trx/buyer", element: <Buyer /> },
      { path: "/detail-trx/seller", element: <Seller /> },
      { path: "/detail-trx/broker", element: <Broker /> },
      { path: "/detail-trx/closed", element: <Closed /> },
      { path: "/wallet/overview", element: <WalletOverview /> },
      { path: "/wallet/main", element: <WalletMain /> },
      { path: "/wallet/escrow", element: <WalletEscrow /> },
    ],
  },
]);

const App = () => {
  return <RouterProvider router={router} />;
};

export default App;
