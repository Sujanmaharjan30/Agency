import React from 'react'
import { FiPhone, FiMail, FiMapPin } from "react-icons/fi";
import { FaFacebookF, FaPinterestP, FaDribbble, FaInstagram } from "react-icons/fa";
const Contact = () => {
     const contactInfo = [
    { icon: <FiPhone size={18} />, text: "+88012345678" },
    { icon: <FiMail size={18} />, text: "itagagency@gmail.com" },
    { icon: <FiMapPin size={18} />, text: "Dhaka, Bangladesh" },
  ];

  // Social icons
  const socialIcons = [
    <FaFacebookF  />,
    <FaPinterestP  />,
    <FaDribbble  />,
    <FaInstagram />,
  ];

  // Services
  const services = ["Webflow", "UI/UX Design", "SEO"];

  return (
    <section className="flex flex-col md:flex-row justify-between items-start bg-white px-4 md:px-10 py-8 md:py-16 rounded-2xl shadow-md gap-8 md:gap-35 max-w-6xl mx-auto">
      {/* Left Section */}
     <div className='flex flex-col gap-8 md:gap-12 w-full md:w-auto'>

        {/* Title + Description */}
        <div className="w-full md:w-[355px] h-auto md:h-[113px] flex flex-col gap-5 text-center md:text-left">
          <h2 className="text-[24px] md:text-[32px] font-bold leading-[133%]">
            Now Start Your project
          </h2>
          <p className="text-[14px] md:text-[16px] leading-[156%]">
            Fill up the form and our Team will get back to you within 24 hours.
          </p>
        </div>

        {/* Contact Info */}
        <div className="w-full md:w-[212px] h-auto md:h-[115px] flex flex-col gap-5 text-[14px] md:text-[16px] font-normal leading-[156%]">
          {contactInfo.map((item, index) => (
              <p key={index} className="flex items-center gap-[12px] justify-center md:justify-start">
              {item.icon}
              <span>{item.text}</span>
            </p>
          ))}
        </div>

        {/* Social Icons */}
        <div className="flex gap-[32px] justify-center md:justify-start mt-8 md:mt-[110px]">
          {socialIcons.map((icon, i) => (
              <span key={i} className="cursor-pointer hover:text-blue-500 transition text-[20px]">
              {icon}
            </span>
          ))}
        </div>
          </div>
    

      {/* Right Section - Form */}
      <div className="flex-1 w-full">
        <form className="flex flex-col gap-6">
          {/* Full Name */}
          <div className='flex flex-col gap-[8px]'>
            <label className="text-[16px] md:text-[20px] font-semibold leading-[130%] mb-2">
              Full Name
            </label>
            <input
              type="text"
              placeholder="John Doe"
              className="w-full border-b border-gray-300 focus:border-blue-500 focus:outline-none font-sm leading-[155%] pb-2 text-[14px] md:text-[16px]"
            />
          </div>

          {/* Email */}
          <div className='flex flex-col gap-[8px]'>
            <label className="text-[16px] md:text-[20px] font-semibold leading-[130%] mb-2">
              Email
            </label>
            <input
              type="email"
              placeholder="itagency@gmail.com"
              className="w-full border-b border-gray-300 focus:border-blue-500 focus:outline-none font-sm leading-[155%] pb-2 text-[14px] md:text-[16px]"
            />
          </div>

          {/* Services */}
          <div className="flex flex-col gap-4">
            <label className="text-[16px] md:text-[20px] font-semibold leading-[130%]">
              What service do you want?
            </label>
            <div className="flex flex-col md:flex-row gap-[12px] md:gap-[20px]">
              {services.map((service, index) => (
                <label key={index} className="flex items-center gap-2 text-[14px] md:text-[16px]">
                  <input
                    type="radio"
                    name="service"
                    defaultChecked={index === 0}
                    className="w-4 h-4"
                  />
                  <span>{service}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Message */}
          <div className='flex flex-col gap-[8px]'>
             <label className="text-[16px] md:text-[20px] font-semibold leading-[130%] mb-2">
              Message
            </label>
             <input
              type="text"
              placeholder="Write message"
              className="w-full border-b border-gray-300 focus:border-blue-500 focus:outline-none font-sm leading-[155%] pb-2 text-[14px] md:text-[16px]"
            />
          </div>

          {/* Submit Button */}
          <div className='flex justify-center md:justify-start'>

          <button
            type="submit"
            className="mt-6 bg-blue-600 text-white text-[16px] md:text-[18px] leading-[160%] px-6 py-2 rounded-md w-full md:w-[175px] h-[53px]"
            >
            Send message
          </button>
              </div>
        </form>
      </div>
    </section>
  )
}

export default Contact