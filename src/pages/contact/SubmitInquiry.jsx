import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../../components/Button";
import Textarea from "../../components/Textarea";
import Dropdown from "../../components/Dropdown";
import { Link } from "react-router-dom";
import logo from "../../assets/icons/logo.svg";
import successIcon from "../../assets/icons/successIcon.svg";
import { Icon } from "@iconify/react";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogTitle,
  DialogHeader,
  DialogDescription,
} from "@/components/ui/dialog";

const usersDataTwo = [
  {
    id: 1,
    label: "Wade Cooper",
  },
  {
    id: 2,
    label: "Tom Cook",
  },
  {
    id: 3,
    label: "Jane Cooper",
  },
];

const SubmitInquiry = () => {
  const [animate, setAnimate] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    let timeout;
    if (isDialogOpen) {
      timeout = setTimeout(() => {
        navigate("/contact/contact-table");
      }, 3000);
      timeout = setTimeout(() => {
        setAnimate(true);
      }, 0);
    }
    return () => clearTimeout(timeout);
  }, [isDialogOpen, navigate]);

  return (
    <div className="p-4 h-dvh w-full">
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
        <div className="border border-minimal p-4 lg:p-6 rounded-xl bg-surface-0 max-w-3xl w-full mx-auto flex flex-col gap-4">
          <div className="flex flex-col gap-2.5">
            <h3 className="text-primary font-bold text-xl lg:text-2xl text-center">
              Submit an Inquiry
            </h3>
            <p className="text-secondary text-center text-sm">
              Have a question or need assistance? <br /> Fill out the form
              below, and our team will get back to you as soon as possible.
            </p>
          </div>
          <div className="bg-surface-1 rounded-xl p-4">
            <p className="text-primary font-bold mb-3">Inquiry Details</p>
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <label className="font-medium text-sm text-primary">
                  Subject
                </label>
                <Dropdown users={usersDataTwo} placeholder="Please Select" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="font-medium text-sm text-primary">
                  Message
                  <span className="text-secondary">
                    (Please provide as much detail as possible)
                  </span>
                </label>
                <Textarea />
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-2 justify-center">
            <Checkbox id="terms" />
            <label
              htmlFor="terms"
              className="text-xs lg:text-sm peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-primary"
            >
              I have read and agree to the{" "}
              <Link to="#" className="text-primary-500">
                General Escrowly Instructions
              </Link>{" "}
              and{" "}
              <Link to="#" className="text-primary-500">
                Privacy Policy.
              </Link>
            </label>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button title="Submit Inquiry" className="w-full" />
            </DialogTrigger>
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
                Inquiry Submitted Successfully!
              </DialogTitle>
              <DialogDescription className="text-secondary">
                Your inquiry has been received, and our team will get back to
                you as soon as possible.
              </DialogDescription>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </div>
  );
};

export default SubmitInquiry;
