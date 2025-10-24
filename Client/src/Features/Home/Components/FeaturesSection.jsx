import React, { useState } from "react";
import { Carousel, CarouselContent, CarouselItem } from "@/Components/ui/carousel";
import { featuresSteps } from "..";

const FeaturesSection = () => {
  const [_, setCarouselApi] = useState();

  return (
    <section id="features" className="relative w-full py-10 flex flex-col items-center justify-center overflow-hidden mb-4">
      <div className="relative mx-auto w-full px-8 text-center z-10">
        <h2 className="bebas-neue text-7xl tracking-wider mb-8">
          Powerful
          <span className="inline-block align-middle bg-black text-white p-2">
            Features
          </span>
          to Guide Your Journey
        </h2>
        
        <div className="w-full mt-6">
          <Carousel
            setApi={setCarouselApi}
            opts={{
              align: "start",
              loop: false,
              breakpoints: {
                "(max-width: 768px)": {
                  dragFree: true,
                },
              },
            }}
            className="relative w-full"
          >
            <CarouselContent className="gap-2">
              {featuresSteps.map((feature) => {
                const IconComponent = feature.icon;
                return (
                  <CarouselItem 
                    key={feature.id} 
                    className="basis-1/3"
                  >
                    <div className="group h-full flex flex-col justify-between bg-muted rounded-xl p-6 hover:shadow-2xl">
                      <div>
                        <div className="flex aspect-[16/9] overflow-hidden mb-2 relative items-center justify-center">
                          <div aria-hidden className="relative mx-auto size-72 [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]">
                            <div className="absolute inset-0 [--border:black] dark:[--border:white] bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:24px_24px] opacity-10"/>
                            <div className="bg-black absolute inset-0 m-auto size-16 rounded-lg">
                              <IconComponent className="w-16 h-16 text-white" strokeWidth={1} />
                            </div>
                          </div>
                        </div>
                        
                        <h3 className="lora text-2xl text-black mb-3">
                          {feature.title}
                        </h3>
                        <p className="lora text-lg text-muted-foreground mb-4">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  </CarouselItem>
                );
              })}
            </CarouselContent>
          </Carousel>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
