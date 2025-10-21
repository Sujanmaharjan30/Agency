import React, { useEffect } from "react";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import { Link } from "react-router-dom";

const projects = [
  {
    id: 1,
    title: "Medical Website",
    image: "/images/Jobs 1.png",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam non scelerisque nisl.",
    category: "UI Design",
    tools: "Figma",
    date: "February, 2020",
  },
  {
    id: 2,
    title: "Cryptocurrency Website",
    image: "/images/Jobs 1.png",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam non scelerisque nisl.",
    category: "Web Development",
    tools: "React, Node.js",
    date: "March, 2020",
  },
  {
    id: 3,
    title: "Bitcoin Investment Web",
    image: "/images/Jobs 1.png",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam non scelerisque nisl.",
    category: "Fintech",
    tools: "Vue.js, Express",
    date: "April, 2020",
  },
  {
    id: 4,
    title: "Body builder Web",
    image: "/images/Jobs 1.png",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam non scelerisque nisl.",
    category: "Fitness",
    tools: "WordPress",
    date: "May, 2020",
  },
  {
    id: 5,
    title: "Dental Website",
    image: "/images/Jobs 1.png",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam non scelerisque nisl.",
    category: "Healthcare",
    tools: "HTML, CSS, JS",
    date: "June, 2020",
  },
];

const Portfolio = () => {
  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="w-full">
   
      <section className="w-full bg-[#1E90FF] text-white">
        <div className="max-w-[1440px] h-auto md:h-[502px] mx-auto px-4 md:px-6 py-8 md:py-16 flex flex-col gap-5 items-center justify-center text-center">
          <h1 className="text-[40px] md:text-[60px] lg:text-[60px] font-bold leading-[110%] tracking-[-1.5%]">
            Our Portfolio
          </h1>
          <p className="max-w-[753px] text-white text-[16px] md:text-[18px] font-normal leading-[160%] px-4">
            Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet
            sint. Velit officia consequat duis enim velit mollit. Exercitation
            veniam consequat sunt nostrud amet.
          </p>
        </div>
      </section>

      {/* recent */}
      <section className="w-full bg-[#F5FAFF]">
        <div className="max-w-[1280px] mx-auto px-4 md:px-6 py-8 md:py-16">
          {/* Section Heading */}
          <div className="w-full h-auto md:h-[227px] flex flex-col gap-[24px] items-center justify-center mb-[40px] md:mb-[80px] text-center">
            <div className="flex flex-col items-center justify-center gap-[16px]">
              <span className="text-[18px] md:text-[20px] font-semibold leading-[130%]">
                Portfolio
              </span>
              <h2 className="text-[32px] md:text-[48px] font-bold leading-[130%]">
                Our recent works
              </h2>
            </div>

            <p className="text-[14px] md:text-[16px] font-normal leading-[156%] max-w-[613px] text-center px-4">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Tincidunt
              mi blandit et ac elit eros, viverra. Elementum pellentesque sed
              scelerisque pellentesque auctor accumsan, velit posuere eget.
            </p>
          </div>

          {/* Project Cards */}
          <div className="flex flex-wrap  gap-[16px]">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-white overflow-hidden border border-gray-100 transition-shadow w-full max-w-[376px]"
              >
                <div className="flex justify-center">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full max-w-[376px] h-[300px] md:h-[376px] object-cover"
                  />
                </div>

                <div className="p-4 md:p-8 flex flex-col gap-[20px]">
                  <h3 className="text-[24px] md:text-[32px] font-bold leading-[133%] text-center">
                    {project.title}
                  </h3>

                  <div className="flex flex-col gap-[16px] md:gap-[32px]">
                    <p className="text-gray-500 text-sm text-center">
                      {project.description}
                    </p>

                    <div className="flex justify-center">
                      <Link 
                        to={`/single-page/${project.id}`}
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

          {/* See all projects button */}
          <div className=" flex justify-center gap-[10px] mt-10">
            <button className="px-6 py-3 w-[200px] h-[53px] bg-[#1E90FF] text-white rounded-md text-[18px] font-normal leading-[160%]">
              See all projects
            </button>
          </div>
        </div>
      </section>

   {/* cta */}
      <section className="w-full">
        <div className="max-w-[1280px] w-full  mx-auto flex items-center px-6">
          <div className="w-full bg-[#2E2E2E] rounded-md flex flex-col md:flex-row md:justify-between items-start md:items-center gap-6 px-10 py-12">
            {/* Text */}
            <div className="flex flex-col gap-5 text-white max-w-[700px]">
              <h2 className="text-[28px] md:text-[32px] font-bold leading-[133%]">
                Do you have a project in mind?
              </h2>
              <p className="text-[16px] md:text-[18px] leading-[160%] font-normal ">
                Lorem ipsum dolor sit amet consectetur adipiscing elit amet diam
                in est pharetra porttitor libero.
              </p>
            </div>

            {/* Buttons */}
            <div className="md:flex gap-3 ">
              <button className="w-[160px] md:w-[200px] h-[48px] bg-[#0099FF] font-normal leading-[160%] text-white text-[16px] md:text-[18px]  rounded-md">
                Let's talk
              </button>
              <button className="w-[160px] md:w-[200px] h-[48px]  bg-[#0099FF]  text-white text-[16px] md:text-[18px] font-normal leading-[160%] rounded-md">
                Learn more
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;
