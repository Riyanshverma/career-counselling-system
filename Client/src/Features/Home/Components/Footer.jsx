import React from 'react';
import { footerImg } from '@/Assets';

const Footer = () => {
  return (
    <footer className="w-full relative py-10 flex items-center justify-center">
      <div
        className="absolute inset-0 w-full h-full"
        style={{
          backgroundImage: `url(${footerImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          backgroundAttachment: "fixed",
          zIndex: 0,
        }}
      />
      {/* <div className="relative z-10 w-full text-center">
        Things wll be craxy from here...
      </div> */}
    </footer>
  );
};

export default Footer;
