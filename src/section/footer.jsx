import React from "react";
import profile from "../assets/images/profie.jpg"; // replace with your image path
import "./footer.css";
const Footer = () => {
  return (
    <footer className="glass-card bg-gradient-to-bl from-blue-600/30 to-purple-500/40   border-t border-gray-800 py-10 px-4 text-gray-300">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center sm:justify-between gap-6">
        {/* Profile Image and Text */}
        <div className="flex items-center sm:flex-col gap-4">
          <img
            src={profile}
            alt="Shashikant Sharma"
            className="w-16 h-16 rounded-full sm:rounded-none sm:w-60 sm:h-60 object-cover border-2 border-purple-500 shadow-md"
          />
          <div>
            <p className="text-lg font-semibold text-white">Shashikant Sharma</p>
            <p className="text-sm text-gray-400">Founder, Developer & Visionary</p>
          </div>
        </div>

        {/* Motivation Line */}
        <div className="text-center sm:text-right">
          <p className="text-base sm:text-lg font-medium bg-gradient-to-r from-blue-400 to-pink-500 text-transparent bg-clip-text">
            “Every line of code brings me closer to launching something meaningful.”
          </p>
          <p className="text-sm text-gray-500 mt-1">
            Join me as I turn ideas into impactful products and grow my startup from code to company.
          </p>
        </div>
      </div>

      {/* Bottom */}
      <div className="mt-8 text-center text-xs text-gray-600">
        &copy; {new Date().getFullYear()} Shashikant Sharma. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
