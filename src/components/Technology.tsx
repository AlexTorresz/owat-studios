import type { IconType } from "react-icons";

type TechnologyProps = {
  icon: IconType;
  tech: string;
  color: string;
};

const Technology = ({ icon: Icon, tech, color }: TechnologyProps) => {
  return (
    <li className="mt-1.5 flex items-center">
      <Icon color={color} className="inline text-[16px]" />{" "}
      <span className="ml-2">{tech}</span>
    </li>
  );
};

export default Technology;
