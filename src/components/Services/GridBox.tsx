import type { IconType } from "react-icons";

type GridBoxProps = {
    icon: IconType;
    title: string;
    content: string
}

const GridBox = ({icon: Icon, title, content}: GridBoxProps) => {
  return (
    <div className="flex flex-col items-start justify-center w-[25%] h-38 border border-(--border-color) py-4 px-6">
      <Icon className="mb-1 text-[21px] text-(--color-accent)" />
      <div className="font-bold text-[18px]">{title}</div>
      <div className="text-[13px] mt-1 text-(--color-text-secondary)">
        {content}
      </div>
    </div>
  );
};

export default GridBox;
