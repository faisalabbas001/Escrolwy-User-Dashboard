import Button from "../../components/Button";
import Input from "../../components/Input";
import InputPassword from "../../components/InputPassword";
import { Link } from "react-router-dom";
import logo from "../../assets/icons/logo.svg";
import { Checkbox } from "@/components/ui/checkbox";
import iconGoogle from "../../assets/icons/social-media/google.svg";
import iconApple from "../../assets/icons/social-media/apple.svg";
import { useNavigate } from "react-router-dom";

const SignIn = () => {
  const navigate = useNavigate();

  const handleSignIn = () => {
    navigate("/");
  };
  return (
    <div className="p-4 h-dvh w-full">
      <div className="flex flex-col gap-4">
        <div className="flex justify-between items-center rounded-xl px-3 py-4">
          <div className="flex items-center gap-3">
            <img src={logo} alt="Escrowly" className="user-drag-none" />
            <p className="font-bold text-xl text-primary">Escrowly</p>
          </div>
        </div>
        <div className="border border-minimal rounded-xl bg-surface-0 max-w-170 w-full mx-auto flex flex-col gap-12 p-6 md:py-15 md:px-30">
          <div className="flex flex-col gap-2">
            <h3 className="text-primary text-xl lg:text-2xl text-center">
              Sign In
            </h3>
            <p className="text-secondary text-center text-sm">
              The Global Leader In Online Crypto Escrow
            </p>
          </div>
          <div className="flex gap-4 items-center justify-center flex-wrap md:flex-nowrap">
            <button className="flex gap-4 justify-center items-center py-3 px-6 border border-minimal text-sm font-medium text-primary rounded-xl cursor-pointer whitespace-nowrap transition-all duration-300 hover:shadow-lg hover:shadow-primary-500/5">
              <img
                src={iconGoogle}
                alt="Continue with Google"
                className="w-5 h-5 object-contain object-center"
              />
              Continue with Google
            </button>
            <button className="flex gap-4 justify-center items-center py-3 px-6 border border-minimal text-sm font-medium text-primary rounded-xl cursor-pointer whitespace-nowrap transition-all duration-300 hover:shadow-lg hover:shadow-primary-500/5">
              <img
                src={iconApple}
                alt="Continue with Apple"
                className="w-5 h-5 object-contain object-center dark:invert-100"
              />
              Continue with Apple
            </button>
          </div>
          <div className="flex items-center gap-4">
            <hr className="w-full h-0.25 border-minimal" />
            <span className="text-sm text-secondary">or</span>
            <hr className="w-full h-0.25 border-minimal" />
          </div>
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label className="font-medium text-sm text-primary">
                Email address
              </label>
              <Input type="email" placeholder="example@doamin.com" />
            </div>
            <div className="flex flex-col gap-3">
              <div className="flex flex-col gap-2 w-full">
                <div className="flex justify-between">
                  <label className="font-medium text-sm text-primary">
                    Password
                  </label>
                  <Link to="/" className="font-medium text-sm text-primary-500">
                    Forgot password?
                  </Link>
                </div>
                <InputPassword placeholder="Min 8 chars" noIconLeft />
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="terms" />
                <label
                  htmlFor="terms"
                  className="text-xs lg:text-sm peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-secondary"
                >
                  I agree to the{" "}
                  <Link to="#" className="text-primary-500 font-medium">
                    Terms & Conditions
                  </Link>{" "}
                  of Escrowly
                </label>
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <Button
                title="Sign In"
                className="w-full"
                onClick={handleSignIn}
              />
              <div className="text-sm text-secondary">
                Dont have an account?{" "}
                <Link to="/sign-up" className="text-primary-500 font-medium">
                  Open an Account
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignIn;
