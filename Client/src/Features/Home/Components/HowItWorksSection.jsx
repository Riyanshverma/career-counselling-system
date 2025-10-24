import React, { useState } from "react";
import { Stepper, StepperIndicator, StepperItem, StepperTrigger } from "@/Components/ui/stepper";
import { Button } from "@/Components/ui/button";
import { howItWorksSteps } from "..";
import { Link } from "react-router-dom";

const HowItWorksSection = () => {
  const [activeStep, setActiveStep] = useState(1);

  const activeContent = howItWorksSteps.find((content) => content.step === activeStep);

  return (
    <section id="how-it-works" className="relative w-full py-10 flex flex-col items-center justify-center overflow-hidden mb-4">
      <div className="relative mx-auto w-full px-8 text-center z-10">
        <h2 className="bebas-neue text-7xl tracking-wider">
          How Trajectory
          <span className="inline-block align-middle bg-black text-white p-2">
            Works
          </span>
        </h2>
        <div className="w-full flex justify-center mt-4">
          <div className="bg-black rounded-3xl shadow-lg p-6 w-full">
            <Stepper
              value={activeStep}
              onValueChange={setActiveStep}
              className="w-full flex flex-col items-center"
            >
              <div className="flex w-full flex-row items-stretch gap-8">
                {howItWorksSteps.map((content) => (
                  <StepperItem key={content.step} step={content.step} className="flex-1">
                    <StepperTrigger className="w-full justify-start gap-4 bg-muted px-4 py-3 rounded-full">
                      <StepperIndicator className="size-10" />
                      <span className="lora text-lg font-medium text-black">
                        Step {content.step}
                      </span>
                    </StepperTrigger>
                  </StepperItem>
                ))}
              </div>
            </Stepper>

            <div className="mx-auto mt-8 rounded-3xl bg-muted p-6 max-w-screen-xl">
              <div className="grid place-items-center gap-10 grid-cols-1 text-black">
                <div className="flex flex-col items-center gap-5">
                  <h1 className="lora text-5xl text-center">
                    {activeContent.title}
                  </h1>
                  <p className="lora text-lg text-center">
                    {activeContent.description}
                  </p>
                  <Link to="/user/signup">
                    <Button className="mt-2.5 w-fit mx-auto" size="lg">
                      {activeContent.buttonText}
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;

