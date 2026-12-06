type ButtonProps = React.ComponentProps<"button">;

const Button = ({ children, className, ...rest }: ButtonProps) => {
  return (
    <button
      className={`uppercase tracking-widest text-center bg-(--color-accent) text-(--color-bg) py-3.25 px-30 ${className ?? ""}`}
      {...rest}
    >
      {children}
    </button>
  );
};

export default Button;
