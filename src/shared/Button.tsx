import Link from "next/link";
import { ComponentProps } from "react";

type ButtonProps = ComponentProps<"button"> & {
  href?: string;
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
};

const Button = ({
  children,
  href,
  variant = "primary",
  size = "md",
  className = "",
  type = "button",
  ...props
}: ButtonProps) => {
  const variants = {
    primary: "bg-primary text-primary-foreground hover:bg-primary/90",
    outline: "border border-border bg-background hover:bg-hover",
    ghost: "bg-transparent hover:bg-hover",
  };

  const sizes = {
    sm: "h-9 px-3 text-xs",
    md: "h-9 px-4 text-sm",
    lg: "h-9 px-6 text-base",
  };

  const styles = `inline-flex cursor-pointer items-center justify-center gap-2  font-medium transition-all duration-300 ease-out active:scale-95 disabled:pointer-events-none disabled:opacity-50 ${variants[variant]} ${sizes[size]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={styles}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={styles} {...props}>
      {children}
    </button>
  );
};

export default Button;