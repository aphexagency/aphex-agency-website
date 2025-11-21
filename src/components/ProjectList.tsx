import { useState } from "react";
import HoverImage from "./HoverImage";

interface Project {
  name: string;
  image: string;
}

interface ProjectListProps {
  projects: Project[];
}

const ProjectList = ({ projects }: ProjectListProps) => {
  const [hoveredImage, setHoveredImage] = useState("");
  const [isImageVisible, setIsImageVisible] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseEnter = (image: string) => {
    setHoveredImage(image);
    setIsImageVisible(true);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    setMousePosition({ x: e.clientX, y: e.clientY });
  };

  const handleMouseLeave = () => {
    setIsImageVisible(false);
    setMousePosition({ x: 0, y: 0 });
  };

  return (
    <div className="relative min-h-screen py-[10vh] px-[8vw]">
      <div className="flex flex-col">
        {projects.map((project, index) => (
          <div
            key={index}
            className="text-[8vw] leading-[0.9] uppercase font-black cursor-pointer transition-colors duration-300 hover:text-accent relative z-[2] group max-md:text-[14vw] mix-blend-difference text-white"
            onMouseEnter={() => handleMouseEnter(project.image)}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            {project.name}
            <span className="ml-[10px] opacity-0 group-hover:opacity-100 group-hover:animate-blink transition-opacity duration-200 text-accent">
              _
            </span>
          </div>
        ))}
      </div>

      <HoverImage
        src={hoveredImage}
        visible={isImageVisible}
        mousePosition={mousePosition}
      />
    </div>
  );
};

export default ProjectList;
