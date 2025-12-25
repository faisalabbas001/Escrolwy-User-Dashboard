import Button from "../../components/Button";
import { useNavigate } from "react-router-dom";

import logo from "../../assets/icons/logo.svg";

import useMediaQuery from "../../lib/useMediaQuery";

const Contact = () => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/contact/submit-inquiry");
  };

  const isMobile = useMediaQuery("(max-width: 64rem)");

  return (
    <div className="p-4 h-full w-full">
      <div className="p4 h-full">
        <h1 className="text-primary font-bold text-xl lg:text-3xl">
          Contact Us
        </h1>
        <div className="flex flex-col gap-4 text-center m-auto h-full justify-center">
          <img
            src={logo}
            alt="Escrowly"
            className="user-drag-none w-40 h-40 lg:w-52 lg:h-52 mx-auto"
          />
          <div className="flex flex-col gap-2">
            <p className="font-medium text-primary text-lg lg:text-2xl">
              No Messages
            </p>
            <p className="text-secondary text-sm lg:text-xl">
              Once you submit an enquiry, it will appear here for tracking and
              follow-up.
            </p>
          </div>
          <Button
            title="Submit an Inquiry"
            variant={isMobile ? "primary" : "outline"}
            className="w-fit mx-auto"
            onClick={handleClick}
          />
        </div>
      </div>
    </div>
  );
};

export default Contact;
