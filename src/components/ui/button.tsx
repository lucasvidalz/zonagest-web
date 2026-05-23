import type { ButtonHTMLAttributes } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
  fullWidth?: boolean;
};

export function Button({
  variant = "primary",
  fullWidth,
  className = "",
  disabled,
  ...props
}: Props) {
  const base =
    "inline-flex items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50";
  const variants = {
    primary: "bg-teal-600 text-white hover:bg-teal-500 focus-visible:outline-teal-600",
    secondary:
      "border border-slate-300 bg-white text-slate-800 hover:bg-slate-50 focus-visible:outline-teal-600",
    ghost: "text-slate-700 hover:bg-slate-100 focus-visible:outline-teal-600",
  };
  return (
    <button
      className={`${base} ${variants[variant]} ${fullWidth ? "w-full" : ""} ${className}`}
      disabled={disabled}
      {...props}
    />
  );
}
