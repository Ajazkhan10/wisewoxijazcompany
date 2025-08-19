import React from "react";
import classNames from "classnames";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import { Plus } from "lucide-react";
import { groq } from "next-sanity";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "tertiary" | "quaternary";
  label?: React.ReactNode;
  slug?: string;
  className?: string;
}
export const BUTTON_FRAGMENT = groq`
    form,
    label,
    variant,
    externalLink,
    action,
    slug,
    form,
    tab,
    sectionId
`;

const Button: React.FC<ButtonProps> = ({
  label,
  variant = "primary",
  className,
  slug,
  ...props
}) => {
  const variantStyles = {
    primary:
      "min-w-[120px] text-white border border-primary cursor-pointer outline-none font-Nunito font-bold text-lg w-fit px-4 md:px-6 py-2 rounded-4xl bg-primary transition-all ease-in-out duration-300 hover:bg-secondary hover:text-black relative overflow-hidden group",
    secondary:
      "min-w-[120px] text-primary border border-primary cursor-pointer outline-none font-Nunito font-bold text-lg w-fit px-4 md:px-6 py-2 rounded-4xl bg-transparent transition-all ease-in-out duration-300 hover:bg-primary hover:text-white relative overflow-hidden group",
    tertiary:
      "w-fit flex items-center gap-2 group-hover:gap-3 font-semibold font-Nunito text-lg transition-all ease-in-out duration-300 text-primary",
    quaternary:
      "min-w-[120px] text-primary border border-primary cursor-pointer outline-none font-Nunito font-bold text-lg w-fit px-4 py-1 rounded-4xl bg-transparent transition-all ease-in-out duration-300 hover:bg-primary hover:text-white relative overflow-hidden group",
  };

  const combinedClasses = classNames(
    variantStyles[variant],
    "inline-block break-normal",
    className
  );

  if (!label) return null;

  if (variant === "tertiary") {
    const tertiaryContent = (
      <span className="flex items-center gap-2 group-hover:gap-3 transition-all duration-300">
        <span>{label}</span>
        <FaArrowRight size={16} />
      </span>
    );

    return slug ? (
      <Link href={slug} className={combinedClasses}>
        {tertiaryContent}
      </Link>
    ) : (
      <button className={combinedClasses} {...props}>
        {tertiaryContent}
      </button>
    );
  }

  if (variant === "quaternary") {
    const quaternaryContent = (
      <span className="flex items-center gap-2">
        <span>{label}</span>
        <Plus size={24} className="w-10 h-10 p-[3px] font-Nunito" />
      </span>
    );

    return slug ? (
      <Link href={slug} className={combinedClasses}>
        {quaternaryContent}
      </Link>
    ) : (
      <button className={combinedClasses} {...props}>
        {quaternaryContent}
      </button>
    );
  }

  const labelWithHoverEffect = (
    <>
      <span className="relative block transition-all duration-200 ease-in group-hover:-translate-y-10 group-hover:scale-110 group-hover:opacity-0">
        {label}
      </span>
      <span className="absolute left-1/2 -translate-x-1/2 translate-y-8 whitespace-nowrap opacity-0 transition-all duration-200 ease-in group-hover:-translate-y-7 group-hover:opacity-100">
        {label}
      </span>
    </>
  );

  return slug ? (
    <Link href={slug} className={combinedClasses}>
      {labelWithHoverEffect}
    </Link>
  ) : (
    <button 
     className={combinedClasses} {...props}>
      {labelWithHoverEffect}
    </button>
  );
};

export default Button;
