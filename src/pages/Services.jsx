import React from 'react'

const Services = () => {
  const services = [
    {
      title: "Web Design",
      desc: "Create stunning, responsive websites that engage your audience and drive results.",
      img: "/images/programming 1.png",
    },
    {
      title: "UI/UX Design",
      desc: "Design intuitive user experiences that make your product stand out from the competition.",
      img: "/images/programming 2.png",
    },
    {
      title: "Graphics Design",
      desc: "Professional graphic design services for branding, marketing, and visual communication.",
      img: "/images/graph1.png",
    },
    {
      title: "SEO Marketing",
      desc: "Boost your online visibility and drive organic traffic with our proven SEO strategies.",
      img: "/images/seo 1.png",
    },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="w-full bg-[#1E90FF] text-white">
        <div className="max-w-[1440px] h-auto md:h-[502px] mx-auto px-4 md:px-6 py-8 md:py-16 flex flex-col gap-5 items-center justify-center text-center">
          <h1 className="text-[40px] md:text-[60px] lg:text-[60px] font-bold leading-[110%] tracking-[-1.5%]">
            Our Services
          </h1>
          <p className="max-w-[753px] text-white text-[16px] md:text-[18px] font-normal leading-[160%] px-4">
            We provide comprehensive digital solutions to help your business grow and succeed in the digital world.
          </p>
        </div>
      </section>

      {/* Services Section */}
      <section className="w-full h-auto bg-[#E5F5FF] flex items-center justify-center pt-[60px] md:pt-[90px] pb-[60px] md:pb-[90px]">
        <div className="max-w-[1280px] h-auto flex flex-col items-center justify-center px-4 md:px-6">
          {/* Headings */}
          <div className="flex flex-col gap-[32px] w-full md:w-[612px] h-auto items-center text-center">
            <div className="flex flex-col gap-[20px] items-center justify-center">
              <h3 className="font-semibold text-[18px] md:text-[20px] leading-[130%] text-gray-600">
                Services
              </h3>
              <h2 className="text-[32px] md:text-[48px] font-bold leading-[138%] text-gray-900">
                What We Provide
              </h2>
            </div>

            <p className="text-[14px] md:text-[16px] leading-[156%] font-normal text-center max-w-[612px] ">
              Our comprehensive range of services is designed to meet all your digital needs and help your business thrive.
            </p>
          </div>

          {/* Service Cards */}
         <div className="md:flex flex-row justify-center items-center gap-[16px] md:gap-[24px] mt-[40px] py-[12px] px-[12px] md:px-[24px] mx-auto">

            {services.map((item, index) => (
              <div
                key={index}
                className="w-full max-w-[308px] h-auto bg-white text-center flex flex-col justify-center items-center gap-[16px] p-6 rounded-lg shadow-sm hover:shadow-lg transition-shadow"
              >
                <div className="flex justify-center">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-[80px] md:w-[100px] h-[80px] md:h-[100px] mx-auto mb-4"
                  />
                </div>
                <h3 className="text-[24px] md:text-[32px] leading-[133%] font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-[155%]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full">
        <div className="max-w-[1280px] w-full mx-auto flex items-center px-4 md:px-6">
          <div className="w-full bg-[#2E2E2E] rounded-md flex flex-col md:flex-row md:justify-between items-start md:items-center gap-6 px-6 md:px-10 py-8 md:py-12">
            {/* Text */}
            <div className="flex flex-col gap-5 text-white max-w-[700px] text-center md:text-left">
              <h2 className="text-[24px] md:text-[32px] font-bold leading-[133%]">
                Ready to get started?
              </h2>
              <p className="text-[16px] md:text-[18px] leading-[160%] font-normal">
                Let's discuss your project and see how we can help you achieve your goals.
              </p>
            </div>

            {/* Button */}
            <div className="flex justify-center md:justify-start">
              <button className="w-full md:w-[200px] h-[48px] bg-[#0099FF] font-normal leading-[160%] text-white text-[16px] md:text-[18px] rounded-md">
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Services