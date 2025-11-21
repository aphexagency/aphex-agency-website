import { useState, useEffect } from "react";

interface HoverImageProps {
  src: string;
  visible: boolean;
  mousePosition: { x: number; y: number };
}

const HoverImage = ({ src, visible, mousePosition }: HoverImageProps) => {
  const [transform, setTransform] = useState("translateY(20px) scale(0.98)");

  useEffect(() => {
    if (visible && mousePosition.x !== 0 && mousePosition.y !== 0) {
      const xMove = (mousePosition.x / window.innerWidth - 0.5) * 10;
      const yMove = (mousePosition.y / window.innerHeight - 0.5) * 10;
      setTransform(`translate(${xMove}px, ${yMove}px) scale(1)`);
    } else {
      setTransform("translateY(20px) scale(0.98)");
    }
  }, [mousePosition, visible]);

  return (
    <img
      src={src}
      alt="Project Preview"
      className={`fixed bottom-[5vh] right-[5vw] w-[420px] h-[280px] object-cover rounded-xl pointer-events-none z-[1] transition-all duration-400 ease-[cubic-bezier(0.25,0.1,0.25,1)] md:w-[420px] md:h-[280px] max-md:w-[70vw] max-md:h-[40vw] max-md:bottom-[4vh] max-md:right-[4vw] ${
        visible ? "opacity-90" : "opacity-0"
      }`}
      style={{ transform }}
    />
  );
};

export default HoverImage;
