import Image from "next/image";
import Link from "next/link";

import portfolio from "@/public/work/portfolio.jpg";
import bc2bc from "@/public/work/bc2bc.png";
import zeroToScalable from "@/public/work/zeroToScale.png";
import diamondEcommerce from "@/public/work/diamond.png";
import audigram from "@/public/work/audigram.png";
import rootCareAi from "@/public/work/rootCareAi.png";
import aiResearchAgent from "@/public/work/aiAgent.png";
const placeholder = portfolio;

const ProjectCard = () => {
  const data = [
    {
      id: 1,
      image: bc2bc,
      title: "Bc2Bc",
      description: "Business-to-business platform connecting companies.",
      link: "https://bc2bc.com/",
      target: "_blank",
    },
    {
      id: 2,
      image: zeroToScalable,
      title: "Zero to Scalable",
      description:
        "A 4-Layer Defense Architecture designed to handle high-concurrency scenarios with grace and efficiency.",
      link: "https://github.com/harsh-100/zero_to_scalable",
      target: "_blank",
    },

    { id: 3,
      image: audigram,
      title: "Audigram",
      description: "An audio shorts platform for short-form audio content.",
      link: "https://github.com/harsh-100/audigram",
      target: "_blank",
    },
    {
      id: 4,
      image: diamondEcommerce,
      title: "Diamond Commerce",
      description:
        "An investment-grade e-commerce portal for listing diamonds of different types.",
      link: "https://github.com/harsh-100/investment-diamond-e-commerce",
      target: "_blank",
    },
    
     
    {
      id: 5,
      image: rootCareAi,
      title: "Root Care AI",
      description:
        "AI web app that diagnoses diseases through a symptom-based questionnaire.",
      link: "https://github.com/harsh-100/rootCareAi",
      target: "_blank",
    },
    {
      id: 6,
      image: aiResearchAgent,
      title: "AI Research Agent",
      description: "An autonomous AI agent for conducting research tasks.",
      link: "https://github.com/harsh-100/ai-research-agent",
      target: "_blank",
    },
    {
      id: 7,
      image: portfolio,
      title: "Portfolio",
      description: "Portfolio made using Next.js and Tailwind CSS",
      link: "",
      target: "",
    },
  ];

  return (
    <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
      {data.map((project) => {
        return (
          <div
            className="rounded-lg mb-12 flex flex-col items-center"
            key={project.id}
          >
            <Link
              href={project.link}
              target={project.target}
              onClick={() => {
                project.title === "Portfolio"
                  ? alert("You are already on this site! 🤩")
                  : "";
              }}
            >
              <Image
                loading="lazy"
                src={project.image}
                alt={project.title}
                width="200"
                className="rounded-lg drop-shadow-2xl hover:scale-110"
              />
            </Link>
            <div className="flex flex-col items-center">
              <h1 className="font-semibold text-[1.5rem] mt-3 text-gray-700 dark:text-white">
                {project.title}
              </h1>
              <p className="max-w-[90%] text-gray-400 font-light text-center text-sm">
                {project.description}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ProjectCard;
