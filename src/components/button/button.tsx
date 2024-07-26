type ButtonProps = {
  ariaLabel: string;
  children: string;
};

export const Button = ({ ariaLabel, children }: ButtonProps) => {
  return <button aria-label={ariaLabel}>{children}</button>;
};
