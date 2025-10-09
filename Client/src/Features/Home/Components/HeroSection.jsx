import { Button } from '@/Components/ui/button';
import { bgImg1 } from '@/Assets';

const HeroSection = () => {
  return (
    <section className="relative min-h-[88vh] flex flex-col items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 w-full h-full"
        style={{
          backgroundImage: `url(${bgImg1})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          opacity: 0.3,
          zIndex: 0,
        }} />
      <div
        className="absolute inset-0 w-full h-full"
        style={{
          background: 'radial-gradient(ellipse, transparent 50%, rgba(255,255,255,0.9) 80%)',
          zIndex: 1,
        }} />
      <div className="relative flex flex-col items-center justify-center text-center max-w-7xl mx-auto z-10">
        <h1 className="bebas-neue text-9xl tracking-wide bg-gradient-to-r from-blue-500 via-pink-500 to-yellow-400 bg-clip-text text-black">
          Trajectory
        </h1>
        <p className="arimo text-6xl bg-gradient-to-r from-blue-500 via-pink-500 to-yellow-400 bg-clip-text text-black">
          Turn potential into a step-by-step career plan
        </p>
        <Button className="mt-4 px-8 py-6 text-xl text-white rounded-lg shadow-lg transition-all duration-300 hover:scale-105">
          Start free assessment
        </Button>
      </div>
    </section>
  );
};

export default HeroSection;
