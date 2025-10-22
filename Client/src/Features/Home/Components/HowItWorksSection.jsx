import React from "react";
import {
  Stepper,
  StepperIndicator,
  StepperItem,
  StepperSeparator,
  StepperTrigger,
} from "@/components/ui/stepper";

const HowItWorksSection = () => {
  const steps = [1, 2, 3, 4];

  return (
    <section className="relative w-full py-10 flex flex-col items-center justify-center overflow-hidden mb-4">
      <div className="relative mx-auto w-full px-8 text-center z-10">
        <h2 className="bebas-neue text-7xl tracking-wider">
          How{" "}
          <span className="inline-block align-middle bg-black text-white p-2">
            TRAJECTORY
          </span>{" "}
          Works
        </h2>
        <div className="w-full flex justify-center">
          <div className="bg-white/80 rounded-3xl shadow-md p-6 w-full">
            <Stepper defaultValue={1} className="w-full flex flex-col items-center gap-8">
              <div className="flex w-full flex-col md:flex-row items-center md:items-stretch gap-6 md:gap-8">
                {steps.map((step) => (
                  <StepperItem key={step} step={step} className="flex-1">
                    <StepperTrigger className="w-full justify-center md:justify-start gap-4 bg-muted/60 px-4 py-3 rounded-full">
                      <StepperIndicator className="size-10" />
                      <span className="lora text-lg font-medium text-black">
                        Step {step}
                      </span>
                    </StepperTrigger>
                    {step < steps.length && (
                      <StepperSeparator className="hidden md:block h-0.5 my-4 bg-muted flex-1" />
                    )}
                  </StepperItem>
                ))}
              </div>
            </Stepper>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;

