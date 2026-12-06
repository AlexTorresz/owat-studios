type ProjectProps = {
  href: string;
  src: string;
  title: string;
  alt?: string;
  icon?: string;
};

const Project = ({ href, src, alt, title, icon }: ProjectProps) => {
  return (
    <div className="overflow-hidden bg-(--color-surface) border border-(--border-color) w-[27%] rounded-[10px]">
      <a className="group block overflow-hidden" href={href} target="_blank">
        <img
          className="block h-50 w-full select-none object-cover transition duration-300 ease-out group-hover:scale-105 group-hover:opacity-70"
          src={src}
          alt={alt}
        />
      </a>
      <div className="flex justify-between items-center py-3 px-3.5">
        <div>
          <div className="text-(--color-text-primary) font-bold text-[15px]">
            {title}
          </div>
          <a
            className="text-(--color-accent) text-[13px]"
            href={href}
            target="_blank"
          >
            ver projeto ↗
          </a>
        </div>
        <div>{icon}</div>
      </div>
    </div>
  );
};

export default Project;
