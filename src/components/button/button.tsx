type ButtonProps = {
  ariaLabel: string;
  children: string;
};

export const Button = ({ ariaLabel, children }: ButtonProps) => {
  return (
    <button className="bg-slate-100 rounded-xl" aria-label={ariaLabel}>
      {children}
    </button>
  );
};
