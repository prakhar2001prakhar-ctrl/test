// components/Button.tsx
"use client";
import { ReactNode } from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  variant?: "primary" | "secondary";
  icon?: ReactNode; // optional icon element
}

export default function Button({
  label,
  variant = "primary",
  icon,
  ...rest
}: ButtonProps) {
  const baseClass = "px-3 py-1 rounded font-medium flex items-center gap-2";
 const variantClass =
   variant === "primary"
     ? "bg-[#0A09B7] text-white"
     : "bg-white border border-gray-300 text-black"; 
    
  return (
    <button className={`${baseClass} ${variantClass}`} {...rest}>
      {icon && <span className="flex items-center">{icon}</span>}
      {label}
    </button>
  );
}
