import React, { useState, ReactNode, useEffect } from "react";
import { useTheme } from "next-themes";
import defaultCheckCompleted from "../assets/icons/stepper/check-complete.svg";
import checkLoader from "../assets/icons/stepper/loader.svg";

interface Step {
  title: string;
  subtitle?: string;
  icon: string;
}

interface StepperProps {
  steps: Step[];
  children: ReactNode[];
  orientation?: "horizontal" | "vertical";
  showNavigation?: boolean;
  activeStep?: number;
  clickableIcons?: boolean;
  onStepChange?: (step: number) => void;
  checkCompletedIcon?: string;
}

export default function Stepper({
  steps,
  children,
  orientation = "horizontal",
  showNavigation = false,
  activeStep = 0,
  clickableIcons = false,
  onStepChange,
  checkCompletedIcon,
}: StepperProps) {
  const [currentStep, setCurrentStep] = useState<number>(activeStep);
  const { theme } = useTheme();

  useEffect(() => {
    setCurrentStep(activeStep);
  }, [activeStep]);

  useEffect(() => {
    if (onStepChange) {
      onStepChange(currentStep);
    }
  }, [currentStep, onStepChange]);

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep((prev) => {
        const newStep = prev + 1;
        onStepChange?.(newStep);
        return newStep;
      });
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => {
        const newStep = prev - 1;
        onStepChange?.(newStep);
        return newStep;
      });
    }
  };

  const childrenArray = React.Children.toArray(children);

  return (
    <div
      className={`flex ${
        orientation === "horizontal"
          ? "flex-col items-center"
          : "flex-row gap-7 items-stretch flex-wrap lg:flex-nowrap"
      } pt-3`}
    >
      <div className={orientation === "horizontal" ? "w-full" : "block"}>
        <div
          className={`relative flex ${
            orientation === "horizontal"
              ? "items-center w-full"
              : "flex-col max-w-62.5 w-full px-4 sticky self-start top-0"
          }`}
        >
          {steps.map((step, index) => (
            <div
              key={index}
              className={`relative flex items-center flex-1 ${
                orientation === "horizontal" ? "px-0" : "w-full mt-9 first:mt-0"
              }`}
            >
              {index > 0 && (
                <div
                  className={`absolute rounded-full transition-all duration-300 ${
                    orientation === "horizontal"
                      ? "h-1 top-4 left-0 w-[calc(100%_-_48px)]"
                      : "left-4 top-[calc(50%_-_54px);] h-[calc(100%_-_12px)] w-1"
                  } transform -translate-x-1/2 -translate-y-1/2 ${
                    checkCompletedIcon
                      ? "bg-grey-50"
                      : index <= currentStep
                      ? "bg-primary-500"
                      : "bg-grey-50"
                  }`}
                ></div>
              )}
              <div
                className={`flex relative items-center w-full ${
                  orientation === "horizontal" ? "flex-col" : "flex-row gap-2"
                }`}
              >
                <img
                  src={
                    index < currentStep
                      ? checkCompletedIcon || defaultCheckCompleted
                      : index === currentStep
                      ? checkCompletedIcon || checkLoader
                      : step.icon
                  }
                  alt="Step Icon"
                  className={`w-8 h-8 transition-all duration-300 ${
                    clickableIcons ? "cursor-pointer" : "cursor-default"
                  } ${
                    theme === "dark" &&
                    index < currentStep &&
                    !checkCompletedIcon
                      ? "invert-[25%] brightness-[2]"
                      : ""
                  }`}
                  onClick={
                    clickableIcons ? () => setCurrentStep(index) : undefined
                  }
                />
                <div
                  className={`flex flex-col gap-1 mt-2 w-full ${
                    orientation === "horizontal" ? "text-center" : "text-left"
                  }`}
                >
                  <span
                    className={`text-sm transition-all duration-300 font-bold ${
                      checkCompletedIcon
                        ? "text-tertiary"
                        : index < currentStep
                        ? "text-tertiary"
                        : "text-primary"
                    }`}
                  >
                    {step.title}
                  </span>
                  <span
                    className={`text-sm transition-all duration-300 hidden lg:block ${
                      checkCompletedIcon
                        ? "text-tertiary"
                        : index < currentStep
                        ? "text-tertiary"
                        : "text-secondary"
                    }`}
                  >
                    {step.subtitle}
                  </span>
                </div>
              </div>
            </div>
          ))}
          {childrenArray.slice(steps.length).length > 0 && (
            <div>{childrenArray.slice(steps.length)}</div>
          )}
        </div>
      </div>

      {orientation === "vertical" && (
        <div className="w-full lg:w-0.25 bg-minimal">
          <div className="h-0.25 lg:h-full"></div>
        </div>
      )}

      {/* Body Content */}
      <div className="flex flex-col flex-1 w-full">
        <div className="w-full">{children && children[currentStep]}</div>

        {/* Step Footer */}
        {showNavigation && (
          <StepFooter
            currentStep={currentStep}
            totalSteps={steps.length}
            prevStep={prevStep}
            nextStep={nextStep}
          />
        )}
      </div>
    </div>
  );
}

interface StepFooterProps {
  currentStep: number;
  totalSteps: number;
  prevStep: () => void;
  nextStep: () => void;
}

const StepFooter: React.FC<StepFooterProps> = ({
  currentStep,
  totalSteps,
  prevStep,
  nextStep,
}) => {
  return (
    <div className="flex space-x-4 mt-4">
      <button
        onClick={prevStep}
        disabled={currentStep === 0}
        className="px-4 py-2 bg-gray-300 rounded-md disabled:opacity-50"
      >
        Prev
      </button>
      <button
        onClick={nextStep}
        disabled={currentStep === totalSteps - 1}
        className="px-4 py-2 bg-blue-500 text-white rounded-md disabled:opacity-50"
      >
        Next
      </button>
    </div>
  );
};
