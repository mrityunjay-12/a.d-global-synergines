import React from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
  FaPhone,
} from "react-icons/fa";
import logo from "../assets/logo-white-bg.png"; // Replace with your logo

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 relative">
      <div className="container mx-auto px-6 py-12">
        {/* Top Section */}
        <div className="flex flex-col items-center mb-10">
          <img src={logo} alt="A.D. Global Synergies" className="h-20 mb-4" />
        </div>

        {/* Links Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left mb-10">
          {/* Useful Links */}
          <div>
            <h4 className="text-lg font-medium mb-4">Useful Links</h4>
            <ul className="space-y-2 text-gray-600">
              <li>Company Profile</li>
              <li>Products</li>
              <li>Services</li>
              <li>Distributorship Application</li>
            </ul>
          </div>

          {/* Popular Products */}
          <div>
            <h4 className="text-lg font-medium mb-4">Popular Products</h4>
            <ul className="space-y-2 text-gray-600">
              <li>Solar Energy Solutions</li>
              <li>PVC Wall and Ceiling Panels</li>
              <li>Construction Polymers For OEM/Formulators</li>
              <li>Wood And Plastic Composite Flooring</li>
            </ul>
          </div>

          {/* Contact Us */}
          <div>
            <h4 className="text-lg font-medium mb-4">Contact Us</h4>
            <ul className="space-y-2 text-gray-600">
              <li>
                8,9,10 Local Shopping Complex, Dakshinpuri, Block -2 New
                Delhi—110062 , India
              </li>
              <li>info@adglobalsynergies.com</li>
              <li>+91 98101 18362</li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row items-center justify-between border-t border-gray-200 pt-6">
          <p className="text-gray-500 text-sm">
            © 2025. A.D. GLOBAL SYNERGIES, All rights reserved.
          </p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <FaFacebookF className="text-gray-600 cursor-pointer hover:text-gray-800" />
            <FaTwitter className="text-gray-600 cursor-pointer hover:text-gray-800" />
            <FaInstagram className="text-gray-600 cursor-pointer hover:text-gray-800" />
            <FaLinkedinIn className="text-gray-600 cursor-pointer hover:text-gray-800" />
          </div>
          <p className="text-gray-500 text-sm mt-4 md:mt-0 cursor-pointer hover:text-gray-800">
            Privacy Policy
          </p>
        </div>
      </div>

      {/* Sticky WhatsApp and Call Buttons */}
      {/* Sticky WhatsApp and Call Buttons */}
      <div className="fixed bottom-4 right-4 flex flex-row space-x-3 z-50">
        <button className="flex items-center bg-green-500 text-white px-4 py-2 rounded-full shadow-lg hover:bg-green-600">
          <FaWhatsapp className="mr-2" /> WhatsApp
        </button>
        <button className="flex items-center bg-gray-800 text-white px-4 py-2 rounded-full shadow-lg hover:bg-gray-900">
          <FaPhone className="mr-2" /> Close Call Back
        </button>
      </div>
    </footer>
  );
}
