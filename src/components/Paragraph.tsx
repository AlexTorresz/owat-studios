type ParagraphProps = {
  children: React.ReactNode;
};

const Paragraph = ({ children }: ParagraphProps) => {
  return <p className="text-(--color-accent) text-[11px]">{children}</p>;
};

export default Paragraph;
