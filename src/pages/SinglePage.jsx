import React, { useEffect } from "react";
import { useLocation, useParams, Link } from "react-router-dom";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";

const projects = [
  {
    id: 1,
    title: "Medical Website",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit amet deleniti dolore.",
    image: "/images/Jobs 1.png",
    category: "UI Design",
    tools: "Figma",
    date: "February, 2020",
  },
  {
    id: 2,
    title: "Cryptocurrency Website",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit amet deleniti dolore.",
    image: "/images/Jobs 1.png",
    category: "Web Development",
    tools: "React, Node.js",
    date: "March, 2020",
  },
  {
    id: 3,
    title: "Bitcoin Investment Web",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit amet deleniti dolore.",
    image: "/images/Jobs 1.png",
    category: "Fintech",
    tools: "Vue.js, Express",
    date: "April, 2020",
  },
  {
    id: 4,
    title: "Body builder Web",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit amet deleniti dolore.",
    image: "/images/Jobs 1.png",
    category: "Fitness",
    tools: "WordPress",
    date: "May, 2020",
  },
  {
    id: 5,
    title: "Dental Website",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit amet deleniti dolore.",
    image: "/images/Jobs 1.png",
    category: "Healthcare",
    tools: "HTML, CSS, JS",
    date: "June, 2020",
  },
];

export default function SinglePage() {
  const location = useLocation();
  const { id } = useParams();
  const project = location.state?.project;

  // Find project by ID if no state is passed
  const findProjectById = (projectId) => {
    return projects.find(p => p.id === parseInt(projectId));
  };

  // Fallback project data if no state is passed
  const fallbackProject = {
    id: 1,
    title: "Medical Website",
    image: "/images/Jobs 1.png",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam non scelerisque nisl.",
    category: "UI Design",
    tools: "Figma",
    date: "February, 2020",
  };

  const currentProject = project || findProjectById(id) || fallbackProject;

  // Scroll to top when component mounts or when project changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentProject.id]);

  return (
    <div className="bg-gray-50 w-full">
      {/* Main Project Section */}
      <section className="pt-[90px] bg-white">
        <div className="max-w-[1440px] mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-10">
            {/* Left - Project Image */}
            <div className="flex-1 w-full">
              <div className="flex justify-center">
                <img
                  src={currentProject.image}
                  alt={currentProject.title}
                  className="rounded-xl shadow-lg w-full max-w-[634px] h-auto md:h-[2286px] object-cover"
                />
              </div>
            </div>

            {/* Right - Project Info */}
            <div className="flex-1 space-y-4 text-center md:text-left">
              <h2 className="text-[24px] md:text-[32px] font-semibold">{currentProject.title}</h2>
              <p className="text-gray-600 text-[14px] md:text-[16px]">{currentProject.description}</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-y-2 text-sm">
                <p>
                  <span className="font-semibold">Category:</span>{" "}
                  {currentProject.category}
                </p>
                <p>
                  <span className="font-semibold">Tools:</span>{" "}
                  {currentProject.tools}
                </p>
                <p>
                  <span className="font-semibold">Project Date:</span>{" "}
                  {currentProject.date}
                </p>
                <p>
                  <span className="font-semibold">Share This:</span> Facebook,
                  Twitter, LinkedIn
                </p>
              </div>

              <div className="flex justify-center md:justify-start">
                <button className="px-5 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition">
                  View Live Site
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* More Projects Section */}
      <div className="max-w-[1440px] mx-auto px-4 md:px-6 flex flex-col gap-[40px] md:gap-[80px] pt-[60px] md:pt-[120px] pb-[60px] md:pb-[120px]">
        {/* Section Heading */}
        <h2 className="text-[32px] md:text-[48px] leading-[138%] font-bold text-gray-900 mb-10 r">
          More Projects
        </h2>

        <div className="flex flex-wrap  gap-[16px]">
          {projects.filter(p => p.id !== currentProject.id).map((project, index) => (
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
                  <div className="flex ">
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
      </div>
    

      {/* CTA Section */}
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
            <div className="md:flex gap-3">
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
}
