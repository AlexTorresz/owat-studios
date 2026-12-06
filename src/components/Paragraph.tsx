type ParagraphProps = {
  children: React.ReactNode;
  className?: string;
};

const Paragraph = ({ children, className }: ParagraphProps) => {
  return (
    <p
      className={` font-mono text-(--color-accent) text-[11px] ${className || ""}`}
    >
      {children}
    </p>
  );
};

export default Paragraph;
