import comingSoon from "../../assets/projects/coming-soon-back.png";

type ProjectProps = {
  href?: string;
  src?: string;
  title?: string;
  alt?: string;
  icon?: string;
  onOpen?: () => void;
};

const Project = ({
  href,
  src = comingSoon,
  alt,
  title = "Em breve",
  icon = "timer",
  onOpen,
}: ProjectProps) => {
  return (
    <div className="overflow-hidden bg-(--color-surface) border border-(--border-color) rounded-[10px]">
      <a
        className="cursor-pointer group block overflow-hidden"
        onClick={onOpen}
        target="_blank"
      >
        <img
          className="block h-55 w-full select-none object-cover transition duration-300 ease-out group-hover:scale-105 group-hover:opacity-70"
          src={src}
          alt={alt}
        />
      </a>
      <div className="flex justify-between items-center py-3 px-3.5">
        <div>
          <div className="text-(--color-text-primary) font-bold text-[15px]">
            {title}
          </div>
          {href ? (
            onOpen && (
              <button
                type="button"
                onClick={onOpen}
                className="cursor-pointer text-(--color-accent) text-[13px]"
              >
                ver detalhes ↗
              </button>
            )
          ) : (
            <span className="text-(--color-accent) text-[13px]">
              Bem logo, mais projetos para você
            </span>
          )}
        </div>
        <span className="select-none cursor-text text-(--color-accent) material-symbols-outlined text-[28px]!">
          {icon}
        </span>
      </div>
    </div>
  );
};

export default Project;
