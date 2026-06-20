import React from "react";

const Footer = () => {
  return (
    <footer className="bg-[#F8F3F4] border-t border-gray-200 mt-20">

      <div className="max-w-7xl mx-auto px-6 py-20">

        <div className="flex flex-col items-center text-center">

          {/* Logo */}
          <h2 className="flex items-center gap-3 text-5xl font-bold text-[#3D3033]">

            <span className="text-[#EE3D75] text-3xl">
              🍰
            </span>

            Sweet Delights

          </h2>

          {/* Tagline */}
          <p className="mt-8 text-2xl text-[#8C6F6A]">

            Freshly baked happiness delivered to your door.

          </p>

          {/* Copyright */}
          <p className="mt-12 text-xl text-[#8C6F6A]">

            © {new Date().getFullYear()} Sweet Delights Bakery.
            All rights reserved.

          </p>

        </div>

      </div>

    </footer>
  );
};

export default Footer;