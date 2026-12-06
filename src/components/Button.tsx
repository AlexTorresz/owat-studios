type ButtonProps = React.ComponentProps<"button">;

const Button = ({ children, className, ...rest }: ButtonProps) => {
  return (
    <button
      className={`uppercase tracking-widest text-center bg-(--color-accent) text-(--color-bg) py-3.25 px-30 inset-ring
        transition duration-150 hover:bg-transparent hover:inset-ring-bg-(--color-accent) hover:text-white ${className ?? ""}`}
      {...rest}
    >
      {children}
    </button>
  );
};

export default Button;
