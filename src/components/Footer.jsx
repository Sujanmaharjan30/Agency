import React from "react";
import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaYoutube,
  FaInstagram,
} from "react-icons/fa";

export default function Footer() {
  const socialIcons = [
    { icon: <FaTwitter />, color: "hover:text-blue-500" },
    { icon: <FaLinkedinIn />, color: "hover:text-blue-700" },
    { icon: <FaFacebookF />, color: "hover:text-blue-600" },
    { icon: <FaYoutube />, color: "hover:text-red-500" },
    { icon: <FaInstagram />, color: "hover:text-pink-500" },
  ];

  const menuLinks = [
    { label: "Home", to: "/" },
    { label: "About Us", to: "/about" },
    { label: "Blog", to: "/blog" },
    { label: "Blog post", to: "/blog-post" },
    { label: "Contact", to: "/contact" },
  ];

  const utilityLinks = [
    { label: "Start Here", to: "/start" },
    { label: "Styleguide", to: "/styleguide" },
    { label: "Password Protected", to: "/password-protected" },
    { label: "404 Not Found", to: "/404" },
    { label: "Licenses", to: "/licenses" },
  ];

  return (
    <footer className="w-full bg-[#F8FBFF] py-16 border-t border-gray-200">
      <div className="max-w-[1280px] mx-auto px-6 flex flex-wrap justify-between gap-10">
        {/* Logo + Description */}
        <div className="w-[250px] flex flex-col gap-[32px]">
          <div className="flex flex-col gap-2">
          <img 
          src="/images/Logo.png" 
          alt="" 
          className="w-[168px] h-[41px]"/>

          <p className="text-[18px] leading-[160%] font-normal">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Molesite
            nulla massa fringilla.
          </p>
          </div>

          {/* Social Icons (mapped) */}
          <div className="flex gap-4 mt-2 ">
            {socialIcons.map((item, index) => (
              <span
                key={index}
                className={`cursor-pointer transition w-[32px] h-[32px] ${item.color}`}
              >
                {item.icon}
              </span>
            ))}
          </div>
        </div>

        {/* Menu Links (mapped) */}
        <div className="flex flex-col gap-3 min-w-[150px]">
          <h3 className="font-semibold text-[20px] leading-[130%] mb-2">Menu</h3>
          {menuLinks.map((link, index) => (
            <Link
              key={index}
              to={link.to}
              className="hover:text-blue-600 text-[18px] leading-[160%] font-normal"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Utility Pages (mapped) */}
        <div className="flex flex-col gap-3 min-w-[150px]">
          <h3 className="font-semibold text-[20px] leading-[130%] mb-2">Utility Pages</h3>
          {utilityLinks.map((link, index) => (
            <Link
              key={index}
              to={link.to}
              className=" hover:text-blue-600 text-[18px] leading-[160%] font-normal"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Newsletter Section */}
        <div className="w-[280px] flex flex-col gap-4">
          <h3 className="font-semibold text-[20px] leading-[130%]">
            Subscribe to our newsletter
          </h3>
          <p className=" text-[18px] leading-[160%] font-normal">
            Lorem ipsum dolor sit amet consectetur adipiscing elit amet diam sit.
          </p>
        <div className="flex flex-col   rounded-md p-2 w-full max-w-[280px]">
  <input
    type="email"
    placeholder="Enter your email"
    className="w-full px-4 py-2 text-sm outline-none border bg-black text-white border-gray-200 rounded-md mb-3 focus:ring-2 focus:ring-blue-500"
  />
  <button className="w-[200px] bg-blue-500 text-white px-4 py-2 text-sm font-medium rounded-md hover:bg-blue-600 transition">
    Subscribe
  </button>
</div>

            </div>
          </div>
        
      
    </footer>
  );
}
