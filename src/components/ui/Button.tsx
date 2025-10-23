import * as React from "react";

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & { children?: React.ReactNode };

export const Button = ({ children, className, ...props }: ButtonProps) => {
  return (
    <button {...props} className={className || "button"}>
      {children}
    </button>
  );
};

export default Button;
