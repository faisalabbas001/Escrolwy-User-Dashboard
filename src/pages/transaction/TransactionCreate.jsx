import { useNavigate } from "react-router-dom";
import Button from "../../components/Button";
import { Link } from "react-router-dom";
import logo from "../../assets/icons/logo.svg";
import qrCode from "../../assets/icons/qr-code.svg";
import iconWhatsapp from "../../assets/icons/social-media/whatsapp.svg";
import iconEmail from "../../assets/icons/social-media/email.svg";
import iconMessager from "../../assets/icons/social-media/messager.svg";
import iconTwitter from "../../assets/icons/social-media/twitter.svg";
import { Icon } from "@iconify/react";

const TransactionCreate = () => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/transaction/transaction-all");
  };

  return (
    <div className="p-4 h-dvh w-full overflow-y-auto">
      <div className="flex flex-col gap-4">
        <div className="flex justify-between items-center bg-surface-0 border border-minimal rounded-xl px-3 py-4">
          <div className="flex items-center gap-3">
            <img src={logo} alt="Escrowly" className="user-drag-none" />
            <p className="font-bold text-xl text-primary">Escrowly</p>
          </div>
          <Link to="/contact">
            <Icon icon="tabler:x" className="text-secondary w-6 h-6" />
          </Link>
        </div>
        <div className="border border-minimal p-4 lg:p-6 rounded-xl bg-surface-0 max-w-full lg:max-w-3xl mx-auto flex flex-col gap-6">
          <div className="flex flex-col gap-2.5">
            <h3 className="text-primary font-bold text-2xl text-center">
              Transaction Created
            </h3>
            <p className="text-secondary text-center text-sm">
              Your transaction has been created waiting for both parties to
              agree. <br />
              Share the URL or QR code for the seller to accept the terms.
            </p>
          </div>
          <div className="mx-auto w-37.5 h-37.5 lg:w-52 lg:h-52 p-4 bg-surface-0 border border-minimal rounded-xl">
            <img
              src={qrCode}
              alt="Transaction Created"
              className="w-full h-full"
            />
          </div>
          <div className="flex items-center gap-3 justify-center">
            <div className="flex flex-col gap-2 p-3">
              <img
                src={iconWhatsapp}
                alt="Whatsapp"
                className="w-12 h-12 mx-auto"
              />
              <span className="text-center text-primary text-sm">WhatsApp</span>
            </div>
            <div className="flex flex-col gap-2 p-3">
              <img src={iconEmail} alt="Email" className="w-12 h-12 mx-auto" />
              <span className="text-center text-primary text-sm">Email</span>
            </div>
            <div className="flex flex-col gap-2 p-3">
              <img
                src={iconMessager}
                alt="Messager"
                className="w-12 h-12 mx-auto"
              />
              <span className="text-center text-primary text-sm">Messager</span>
            </div>
            <div className="flex flex-col gap-2 p-3">
              <img
                src={iconTwitter}
                alt="Twitter"
                className="w-12 h-12 mx-auto"
              />
              <span className="text-center text-primary text-sm">Twitter</span>
            </div>
          </div>
          <div className="flex gap-4 items-end flex-wrap lg:flex-nowrap">
            <div className="flex flex-col gap-2 flex-1">
              <label className="font-medium text-sm text-primary">URL</label>
              <div className="rounded-xl bg-surface-0 border border-minimal py-3 px-4 text-primary-500 text-sm">
                https://Escrowly.com/log-in?tid1212110
              </div>
            </div>
            <Button
              title="Copy Link"
              variant="outline"
              className="w-full lg:w-fit hover:!bg-surface-1"
            />
          </div>
          <Button
            title="View Transaction"
            className="w-full"
            onClick={handleClick}
          />
        </div>
      </div>
    </div>
  );
};

export default TransactionCreate;
