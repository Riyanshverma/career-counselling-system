import { Button } from '@/Components/ui/button';
import { bgImg } from '@/Assets';
import { Link } from 'react-router-dom';

const HeroSection = () => {
  return (
    <section className="relative min-h-[88vh] flex flex-col items-center justify-center overflow-hidden mb-4">
      <div
        className="absolute inset-0 w-full h-full"
        style={{
          backgroundImage: `url(${bgImg})`,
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
        <h1 className="bebas-neue text-9xl tracking-wider text-black">
          Trajectory
        </h1>
        <p className="arimo text-6xl text-black">
          Turn potential into a step-by-step career plan
        </p>
        <Link to="/user/signup">
          <Button
            className="mt-4 px-8 py-6 text-xl text-white rounded-lg shadow-lg transition-all duration-300 hover:scale-105">
            Start free assessment
          </Button>
        </Link>
      </div>
    </section>
  );
};

export default HeroSection;
