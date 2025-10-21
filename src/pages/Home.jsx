import React, { useState } from "react";
import { FaFacebookF, FaPinterestP, FaDribbble, FaInstagram } from "react-icons/fa";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import { FaChevronDown, FaChevronUp } from 'react-icons/fa'
import { useLocation, useParams, Link } from "react-router-dom";
import { FaStar } from "react-icons/fa";


const Home = () => {
 const location = useLocation();
  const { id } = useParams();
    const [openIndex, setOpenIndex] = useState(null)
    const services = [
  {
    title: "Web Design",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    img: "/images/programming 1.png",
  },
  {
    title: "UI/UX Design",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    img: "/images/programming 2.png",
  },
  {
    title: "Graphics Design",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    img: "/images/graph1.png",
  },
  {
    title: "SEO Marketing",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    img: "/images/seo 1.png",
  },

];
const team = [
  {
    name: "Jane Cooper",
    role: "Developer",
    img: "/images/team.png",
  },
  {
    name: "Brooklyn Simmons",
    role: "Designer",
    img: "/images/team.png",
  },
  {
    name: "Guy Hawkins",
    role: "Marketer",
    img: "/images/team.png",
  },
  {
    name: "Kristin Watson",
    role: "Photographer",
    img: "/images/team.png",
  },
];
const projects = [
  {
    title: "Medical Website",
    image: "/images/Jobs 1.png",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam non scelerisque nisl.",
  },
  {
    title: "Cryptocurrency Website",
    image: "/images/Jobs 1.png",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam non scelerisque nisl.",
  },
  {
    title: "Bitcoin Investment Web",
    image: "/images/Jobs 1.png",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam non scelerisque nisl.",
  },
];
 const faqs = [
        {
            question: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
            answer: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Risus ornare in eget mauris. Porttitor semper sed nisi ac adipiscing vitae. Lobortis imperdiet ornare eleifend nisl ut auctor. Ornare etiam neque elementum mattis ultrices.",
        },
        {
           question: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
            answer: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Risus ornare in eget mauris. Porttitor semper sed nisi ac adipiscing vitae. Lobortis imperdiet ornare eleifend nisl ut auctor. Ornare etiam neque elementum mattis ultrices.",
        },
        {
           question: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
            answer: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Risus ornare in eget mauris. Porttitor semper sed nisi ac adipiscing vitae. Lobortis imperdiet ornare eleifend nisl ut auctor. Ornare etiam neque elementum mattis ultrices.",
        },
        {
            question: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
            answer: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Risus ornare in eget mauris. Porttitor semper sed nisi ac adipiscing vitae. Lobortis imperdiet ornare eleifend nisl ut auctor. Ornare etiam neque elementum mattis ultrices.",
        },
        {
            question: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
            answer: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Risus ornare in eget mauris. Porttitor semper sed nisi ac adipiscing vitae. Lobortis imperdiet ornare eleifend nisl ut auctor. Ornare etiam neque elementum mattis ultrices.",
        }
    ]
    const testimonials = [
  {
    name: "Jerome Bell",
    role: "Marketing Coordinator",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    rating: 3,
    text: `"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare."`,
  },
  {
    name: "Cody Fisher",
    role: "President of Sales",
    image: "https://randomuser.me/api/portraits/men/41.jpg",
    rating: 4,
    text: `"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare."`,
  },
  {
    name: "Robert Fox",
    role: "Web Designer",
    image: "https://randomuser.me/api/portraits/men/50.jpg",
    rating: 4,
    text: `"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare."`,
  },
];
     const toggleFAQ = (index) => {
        setOpenIndex(openIndex == index ? null : index);
    }

  return (
    <div className="w-full mx-auto">
      {/* Hero inner container */}
      <div className="max-w-[1343px] h-auto md:h-[722px] mx-auto px-4 md:px-6 flex flex-col md:flex-row items-center justify-between py-8 md:py-0">
        {/* Left column: text */}
        <div className="w-full md:w-[632px] h-auto md:h-[386px] flex flex-col gap-[24px] justify-center items-center md:items-start text-center md:text-left">
          <h1 className="tracking-[-1.5%] leading-[110%] text-[40px] md:text-[60px] font-semibold">
            We are the best
            <br />
            agency in the world
          </h1>

          <p className="text-[16px] md:text-[18px] font-normal leading-[160%] max-w-[632px]">
            Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint.
            Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.
          </p>

          {/* Buttons row */}
          <div className="flex flex-col md:flex-row gap-[10px] mt-[8px]">
            <button className="bg-[#0099FF] text-white px-[24px] py-[12px] rounded-md font-medium">
              Start a Project
            </button>
            <button className="border border-[#0099FF] text-[#0099FF] px-[24px] py-[12px] rounded-md font-medium">
              Learn More
            </button>
          </div>
        </div>

        {/* Right column: image */}
        <div className="w-full md:w-[700px] h-auto md:h-[722px] flex items-center justify-center relative mt-8 md:mt-0">
          {/* subtle circular background like your image */}
          <div className="absolute right-0 w-[300px] md:w-[600px] h-[300px] md:h-[600px] rounded-full bg-[#f1f9ff]" />

         <div className="flex justify-center"> 
           <img
            src="/images/Person.png"
            alt="Person"
             className="relative w-[300px] md:w-[620px] mx-auto h-auto left-[60px] bottom-[65px]"
          />
          </div>
        </div>
      </div>

      {/* services */}
   <div className="w-full h-auto bg-[#E5F5FF] flex items-center justify-center pt-[60px] md:pt-[90px]">
        <div className="max-w-[1280px] h-auto md:h-[608px] flex flex-col items-center justify-center px-4 md:px-6">
          {/* Headings */}
          <div className="flex flex-col gap-[32px] w-full md:w-[612px] h-auto md:h-[194px] items-center text-center">
            <div className="flex flex-col gap-[20px] items-center justify-center">
              <h3 className="font-semibold text-[18px] md:text-[20px] leading-[130%] text-gray-600">
                Services
              </h3>
              <h2 className="text-[32px] md:text-[48px] font-bold leading-[138%] text-gray-900">
                We Provide
              </h2>
            </div>

            <p className="text-[14px] md:text-[16px] leading-[156%] font-normal text-center max-w-[612px] text-gray-600">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lectus
              mattis nunc aliquam tincidunt est non. Viverra nec eu.
            </p>
          </div>

          {/* Service Cards */}
          <div className="md:flex flex-row justify-center gap-[16px] md:gap-[24px] mt-[40px] py-[12px] px-[12px] md:px-[24px]">
            {services.map((item, index) => (
              <div
                key={index}
                className="w-full max-w-[308px] h-auto md:h-[342px] bg-white text-center flex flex-col justify-center items-center gap-[16px] p-6 rounded-lg shadow-sm"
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
      </div>
{/* about us */}
       <div className="w-full h-auto flex items-center justify-center py-8 md:py-16 bg-white">
      <div className="max-w-[1326px] h-auto md:h-[651px] flex flex-col md:flex-row items-center justify-between px-4 md:px-6">
        {/* Left Image Section */}
        <div className="w-full md:w-[686px] h-auto md:h-[651px] flex items-center justify-center relative mb-8 md:mb-0">
          {/* circular background */}
          <div className="absolute w-[300px] md:w-[517px] h-[300px] md:h-[517px] bg-[#E8F6FF] rounded-full" />
          {/* image */}
          <div className="flex justify-center">
            <img
              src="/images/about.png"
              alt="About Person"
              className="relative w-[300px] md:w-[616px] bottom-[62px] left-[40px] h-auto md:h-[564px] z-10"
            />
          </div>
        </div>

        {/* Right Text Section */}
        <div className="w-full md:w-[632px] h-auto text-center md:text-left ml-20">
            <div className="w-full md:w-[587px] h-auto md:h-[108px] flex flex-col gap-[16px] ">
          <h4 className="text-[16px] md:text-[18px] font-medium">About Us</h4>
          <h2 className="text-[28px] md:text-[40px] font-bold leading-[130%] text-gray-900">
            We are a creative agency
          </h2>
            </div>
<div className="w-full md:w-[632px] h-auto md:h-[237px] gap-[40px] flex flex-col ">

          <p className="text-[14px] md:text-[16px] leading-[156%] text-gray-600">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nec, luctus
            sapien vulputate urna tempor euismod adipiscing massa. Volutpat nunc
            quis dictum consectetur egestas varius.
          </p>

          <p className="text-[14px] md:text-[16px] leading-[150%] text-gray-600">
            Ac sagittis tellus, sodales commodo elit, sociis purus. Egestas
            mauris eget commodo commodo et vel fermentum ultrices.
          </p>

          <div className="flex justify-center md:justify-start">
            <button className="bg-[#0099FF] text-white font-medium w-[200px] py-[12px] px-[24px] rounded-md">
              More About Us
            </button>
          </div>
</div>
        </div>
      </div>
    </div>

    {/* teams */}
     <div className="w-full h-auto bg-[#F4FBFF] flex flex-col items-center justify-center py-8 md:py-16">
      {/* Outer container */}
      <div className="max-w-[1440px] h-auto md:h-[970px] flex flex-col items-center justify-start gap-[40px] md:gap-[64px] px-4 md:px-6">

        {/* Top Text Section */}
        <div className="w-full md:w-[494px] h-auto md:h-[190px] flex flex-col items-center justify-center gap-[32px] text-center">
          <div className="w-full md:w-[488px] h-auto md:h-[108px] flex flex-col items-center gap-[16px]">
            <h4 className="text-[16px] md:text-[18px] font-medium text-gray-600">
              Meet Our Team
            </h4>
            <h2 className="text-[28px] md:text-[40px] font-bold text-gray-900 leading-[130%]">
              Our Expert Members
            </h2>
          </div>

          <p className="text-[14px] md:text-[16px] leading-[160%] text-gray-600 max-w-[440px]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Diam
            vivamus pretium maecenas amet.
          </p>
        </div>

        {/* Team Members */}
        <div className="flex flex-wrap justify-center gap-[16px] md:gap-[32px]">
          {team.map((member, index) => (
            <div
              key={index}
              className="w-full max-w-[308px] h-auto md:h-[445px] flex flex-col items-center rounded-xl"
            >
              {/* Image */}
              <div className="flex justify-center">
                <img
                  src={member.img}
                  alt={member.name}
                  className="w-full max-w-[308px] h-[300px] md:h-[445px] object-cover rounded-xl"
                />
              </div>

              {/* White Box */}
              <div className="w-[260px] h-auto md:h-[134px] bg-white rounded-lg -mt-[60px] md:-mt-[80px] flex flex-col p-4 shadow-lg">
                {/* Icons */}
                <div className="flex justify-center gap-[13px] mb-3 text-gray-500">
                  <FaFacebookF className="w-[16px] h-[16px]"/>
                  <FaPinterestP className="w-[16px] h-[16px]"/>
                  <FaDribbble className="w-[16px] h-[16px]"/>
                  <FaInstagram className="w-[16px] h-[16px]"/>
                </div>
                <div className="flex flex-col gap-[8px] text-center">

                <h3 className="text-[20px] md:text-[24px] font-bold leading-[28px]">{member.name}</h3>
                <p className="text-[16px] md:text-[18px] leading-[160%] font-normal">{member.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>

    {/* more */}
     <div className="max-w-[1440px] mx-auto px-4 md:px-6 flex flex-col gap-[40px] md:gap-[80px] pt-[60px] md:pt-[120px] pb-[60px] md:pb-[120px]">
        {/* Section Heading */}
        <h2 className="text-[32px] md:text-[48px] leading-[138%] font-bold  mb-10 ">
          More Projects
        </h2>

        <div className="flex flex-wrap  gap-[16px]">
          {projects.map((project, index) => (
              <div
              key={index}
              className="bg-white overflow-hidden border border-gray-100 transition-shadow w-full max-w-[376px]"
              >
              <div className="flex ">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full max-w-[376px] h-[300px] md:h-[376px] object-cover"
                />
              </div>
              <div className="p-4 md:p-8 flex flex-col gap-[20px]">
                <h3 className="text-[24px] md:text-[32px] font-bold leading-[133%] ">
                  {project.title}
                </h3>
                <div className="flex flex-col gap-[16px] md:gap-[32px]">

                <p className="text-gray-500 text-sm ">
                  {project.description}
                </p>
                  <div className="flex justify-center md:justify-start">
              <Link
                to={`/single-page/${index + 1}`}
                state={{ project }}
                className="flex gap-[12px] items-center text-blue-500 hover:text-blue-600 transition-colors cursor-pointer"
              >
                <p>Read more</p>
                <MdOutlineKeyboardArrowRight />
              </Link>
                
                </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FAQs */}
      <div className="w-full bg-[#F2FAFF] flex flex-col justify-center items-center pt-[60px] md:pt-[90px] px-4 md:px-6">
        <div className="w-full md:w-[629px] h-auto md:h-[108px] flex gap-[16px] flex-col justify-center items-center text-center" >
            <p className="text-[18px] md:text-[20px] font-semibold leading-[130%]">FAQ'S</p>
            <p className="text-[32px] md:text-[48px] leading-[138%] font-bold">Find the answers you need</p>
        </div>
        <div className="w-full max-w-[850px] flex flex-col gap-6 pt-[40px]">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-sm"
          >
            <button
              className="w-full flex justify-between items-center p-4 md:p-6 text-left font-semibold text-[16px] md:text-lg"
              onClick={() => toggleFAQ(index)}
            >
              <span className="text-left pr-4">{faq.question}</span>
              <span>
                {openIndex === index ? (
                  <FaChevronUp />
                ) : (
                  <FaChevronDown />
                )}
              </span>
            </button>

            {openIndex === index && (
              <div className="p-4 md:p-6 text-[14px] md:text-[16px]">
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  
           
           {/* customer */}
           
 <div className="max-w-[1440px] bg-white py-12 md:py-20 flex flex-col mx-auto justify-center items-center px-4 md:px-6">
      {/* Heading */}
      <div className="w-full md:w-[560px] h-auto md:h-[115px] flex flex-col gap-[24px] text-center">
        <h2 className="text-[32px] md:text-[48px] font-bold leading-[138%]">
          Customer testimonials
        </h2>
        <p className="text-[14px] md:text-[16px] font-normal leading-[156%]">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>
      </div>

      {/* Testimonials Grid */}
      <div className="grid gap-6 md:gap-8 grid-cols-1 md:grid-cols-3 max-w-[1280px] w-full mt-8 md:mt-15">
        {testimonials.map((t, index) => (
          <div
            key={index}
            className="bg-white rounded-xl p-4 md:p-6 flex flex-col justify-between border border-gray-100 gap-[24px] shadow-sm"
          >
            {/* Rating */}
            <div className="flex justify-center md:justify-start">
              {Array.from({ length: 5 }).map((_, i) => (
                <FaStar
                  key={i}
                  className={`w-4 h-4 md:w-5 md:h-5 ${
                    i < t.rating ? "text-blue-500" : "text-gray-300"
                  }`}
                />
              ))}
            </div>

            {/* Text */}
            <div className="flex flex-col gap-[16px] md:gap-[24px]">

            <p className="text-sm leading-[155%] text-center md:text-left">{t.text}</p>

            {/* User Info */}
            <div className="flex items-center justify-center md:justify-start">
              <img
                src={t.image}
                alt={t.name}
                className="w-10 h-10 md:w-12 md:h-12 rounded-full mr-4"
                />
              <div className="text-center md:text-left">
                <p className="font-semibold leading-[150%] text-[14px] md:text-[16px]">{t.name}</p>
                <p className="text-[14px] md:text-[16px] leading-[150%]">{t.role}</p>
              </div>
                </div>
            </div>
          </div>
        ))}
      </div>
    </div>
           
{/* lets talk */}
<div className="max-w-[1280px] w-full h-auto md:h-[348px] mx-auto flex items-center px-4 md:px-6">
  <div className="w-full bg-[#2E2E2E] rounded-md flex flex-col md:flex-row justify-between items-center px-6 md:px-10 py-8 md:py-12 gap-6 md:gap-0">
    {/* Left Text Section */}
    <div className="flex flex-col gap-5 text-white max-w-[700px] text-center md:text-left">
      <h2 className="text-[24px] md:text-[32px] font-bold leading-[133%]">
        Do you have a project in mind?
      </h2>
      <p className="text-[16px] md:text-[18px] leading-[160%] font-normal text-gray-300">
        Lorem ipsum dolor sit amet consectetur adipiscing elit amet diam in est
        pharetra porttitor libero.
      </p>
    </div>

    {/* Right Button */}
    <button className="w-full md:w-[200px] h-[53px] bg-[#0099FF] text-white text-[16px] md:text-[18px] font-medium rounded-md hover:bg-[#007acc] transition">
      Let's talk
    </button>
  </div>
</div>



    </div>
  );
};

export default Home;
