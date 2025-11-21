import { Link } from "react-router-dom";

interface CornerNavProps {
  topLeft?: string;
  topRight?: string;
  bottomLeft?: string;
  bottomRight?: string;
  topLeftHref?: string;
  topRightHref?: string;
  bottomLeftHref?: string;
  bottomRightHref?: string;
}

const CornerNav = ({ 
  topLeft, 
  topRight, 
  bottomLeft, 
  bottomRight,
  topLeftHref = "/",
  topRightHref = "/services",
  bottomLeftHref = "/contact",
  bottomRightHref = "/about"
}: CornerNavProps) => {
  const cornerClass =
    "fixed text-[1.4vw] uppercase tracking-wider text-white opacity-90 hover:opacity-100 transition-all duration-300 hover:-translate-y-[1px] z-[100] cursor-pointer max-md:text-[3vw]";

  return (
    <>
      {topLeft && (
        <Link to={topLeftHref} className={`${cornerClass} top-[2vh] left-[3vw]`}>
          {topLeft}
        </Link>
      )}
      {topRight && (
        <Link to={topRightHref} className={`${cornerClass} top-[2vh] right-[3vw]`}>
          {topRight}
        </Link>
      )}
      {bottomLeft && (
        <Link to={bottomLeftHref} className={`${cornerClass} bottom-[2vh] left-[3vw]`}>
          {bottomLeft}
        </Link>
      )}
      {bottomRight && (
        <Link to={bottomRightHref} className={`${cornerClass} bottom-[2vh] right-[3vw]`}>
          {bottomRight}
        </Link>
      )}
    </>
  );
};

export default CornerNav;
