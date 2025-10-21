import React from "react";
import { peopleImg2 } from "@/Assets";
import { FeatureSteps } from "@/Components/ui/feature-section";

const steps = [
  {
    step: "01",
    title: "Personalized Guidance",
    content: "Get career advice tailored to your strengths, interests, and goals.",
    image: "", // No image for now
  },
  {
    step: "02",
    title: "Explore Opportunities",
    content: "Discover career paths beyond the traditional options.",
    image: "",
  },
  {
    step: "03",
    title: "Plan Your Trajectory",
    content: "Build a step-by-step roadmap for your career success.",
    image: "",
  },
];

const SolutionSection = () => {
  return (
    <section className="relative min-h-[75vh] py-10 flex flex-col items-center justify-center overflow-hidden mb-4">
      {/* Background Image Overlay */}
      <div
        className="absolute inset-0 w-full h-full"
        style={{
          backgroundImage: `url(${peopleImg2})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          opacity: 1,
          zIndex: 0,
        }}
      />
      <div className="relative flex flex-col items-center justify-center text-center max-w-7xl mx-auto z-10 px-8 py-10 w-full">
        <h2 className="bebas-neue text-5xl md:text-6xl font-bold text-black mb-6 tracking-wide drop-shadow-[0_6px_6px_rgba(0,0,0,0.15)]">
          How Trajectory Solves the Problem
        </h2>
        <div className="bg-white/30 rounded-3xl shadow-md p-8 md:p-12 w-full">
          <FeatureSteps
            features={steps}
            className="bg-transparent p-0 text-black rounded-3xl"
            title=""
            imageHeight="h-[220px]"
          />
        </div>
      </div>
    </section>
  );
};

export default SolutionSection;