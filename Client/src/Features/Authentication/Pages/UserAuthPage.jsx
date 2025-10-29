import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Button } from '@/Components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { UserAuthForm } from '..';

const UserAuthPage = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden py-10">
      {/* SVG Pattern Background */}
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

      {/* Back to Home Button */}
      <div className="absolute top-6 left-6 z-10">
        <Button
          variant="ghost"
          onClick={() => navigate('/')}
          className="lora flex items-center gap-3 text-black font-medium hover:underline px-0 text-lg py-3"
        >
          <ArrowLeft />
          Back to Home
        </Button>
      </div>

      {/* Heading */}
      <div className="w-full max-w-[1400px] mb-4 px-4 z-10">
        <h2 className="lora text-5xl font-bold text-black text-right">
          {location.pathname.includes('signup') ? 'Create an account' : 'Log in'}
        </h2>
      </div>

      {/* Form Container */}
      <div className="bg-white rounded-2xl shadow-lg flex flex-row w-full max-w-[1400px] overflow-hidden border border-black z-10">
        <div className="flex items-center justify-center bg-gray-100 w-2/3 min-h-[500px]">
          <div className="text-center p-8">
            <h3 className="bebas-neue text-4xl mb-4">Welcome to Trajectory</h3>
            <p className="arimo text-gray-600 text-lg">
              Your journey to the perfect career starts here
            </p>
          </div>
        </div>
        <div className="hidden md:block w-px bg-black"></div>
        <div className="w-1/2 flex items-center justify-center px-8 py-6">
          <UserAuthForm mode={location.pathname.includes('signup') ? 'signup' : 'login'} />
        </div>
      </div>
    </div>
  );
};

export default UserAuthPage;