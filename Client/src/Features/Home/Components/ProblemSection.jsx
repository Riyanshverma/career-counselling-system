import React from "react";

const problemCards = [
  {
    title: "Blind Career Choices",
    text:
      "Only 1 in 10 students in India receives professional career guidance. Most choose their paths blindly, relying on family, peers, or trends instead of their own strengths and interests.",
    span: 2,
  },
  {
    title: "Widespread Confusion",
    text:
      "Over 70% of students and professionals feel uncertain about their career path, and 88% admit being “confused” about future choices, especially after board exams.",
    span: 1,
  },
  {
    title: "Limited Awareness of Opportunities",
    text:
      "93% of Indian students know only 7 to 10 traditional careers, while there are 250+ paths and 5,000+ job types. Most never hear about emerging fields in school.",
    span: 1,
  },
  {
    title: "Regret and Misalignment",
    text:
      "90% of young people end up in the wrong career track due to lack of guidance, leading to regret and feeling “stuck” or burned out within a few years.",
    span: 2,
  },
];

const ProblemSection = () => {
  return (
    <section className="relative w-full py-10 flex flex-col items-center justify-center">
      {/* Background overlays */}
      <div
        className="absolute inset-0 w-full h-full"
        style={{
          backgroundColor: "#ffffff",
          backgroundImage:
            "repeating-radial-gradient(circle at 0 0, transparent 0, #ffffff 110px), repeating-linear-gradient(#36363655, #363636)",
          opacity: 0.6,
          zIndex: 0,
        }}
      />
      <div
        className="absolute inset-0 w-full h-full"
        style={{
          background: "radial-gradient(ellipse, transparent 80%, rgba(255,255,255,0.8) 100%)",
          zIndex: 1,
        }}
      />
      <div className="relative mx-auto px-8 text-center z-10 w-full">
        <h2 className="bebas-neue text-7xl bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent tracking-wider">
          Why Career Decisions Are So Difficult
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-6">
          {problemCards.map((card) => (
            <div
              key={card.title}
              className={`bg-muted rounded-md p-6 flex flex-col justify-between max-w-full min-h-[120px] ${card.span === 2 ? "lg:col-span-2" : ""}`}
            >
              <div className="flex flex-col">
                <h3 className="lora text-3xl tracking-tight text-black mb-2">{card.title}</h3>
                <p className="lora text-muted-foreground text-xl w-full">{card.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;