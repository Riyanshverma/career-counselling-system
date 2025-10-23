import React, { useState } from "react";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import { ArrowRight } from "lucide-react";
import { featuresData } from "..";

const FeaturesSection = () => {
  const [carouselApi, setCarouselApi] = useState();

  return (
    <section className="relative w-full py-10 flex flex-col items-center justify-center overflow-hidden mb-4">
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
            <CarouselContent className="-ml-4">
              {featuresData.map((feature) => (
                <CarouselItem 
                  key={feature.id} 
                  className="pl-4 md:basis-1/2 lg:basis-1/3"
                >
                  <div className="group h-full flex flex-col justify-between bg-muted rounded-xl p-6 transition-all duration-300 hover:shadow-xl hover:scale-[1.02]">
                    <div>
                      <div className="flex aspect-[16/9] overflow-hidden rounded-lg mb-4 bg-gradient-to-br from-primary/20 to-primary/5">
                        <div className="flex-1 flex items-center justify-center">
                            {/* <div className="relative h-full w-full">
                              <img
                                src={feature.image}
                                alt={feature.title}
                                className="h-full w-full object-cover object-center transition duration-300 group-hover:scale-105"
                              />
                            </div> */}
                        </div>
                      </div>
                      <h3 className="lora text-2xl font-semibold text-black mb-3 line-clamp-2">
                        {feature.title}
                      </h3>
                      <p className="lora text-base text-muted-foreground line-clamp-3 mb-4">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
