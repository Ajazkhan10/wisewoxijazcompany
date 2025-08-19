import React from "react";
import { motion } from "framer-motion";

type HeadingProps = {
  type?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  text?: string;
  className?: string;
  children?: React.ReactNode;
};

const headingStyles: Record<string, string> = {
  h1: "text-4xl md:text-[70px] text-center font-Nunito font-bold text-white",
  h2: "text-4xl md:text-5xl lg:text-6xl font-Nunito font-bold text-white",
  h3: "text-xl md:text-2xl font-Nunito font-bold text-white",
  h4: "text-white text-xl md:text-2xl font-bold font-Nunito",
  h5: "font-Nunito text-left text-base md:text-lg font-bold text-white",
  h6: "font-Nunito text-left text-md md:text-base font-bold text-white",
};

const toTitleCase = (str: string) =>
  str
    .toLowerCase()
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

const Heading: React.FC<HeadingProps> = ({
  type = "h2",
  text = "",
  className = "",
  children,
}) => {
  const classes = `${headingStyles[type]} font-bold ${className}`;

  const renderContent = () => {
    if (typeof children === "string") {
      return toTitleCase(children);
    } else if (children) {
      return children;
    } else {
      return toTitleCase(text);
    }
  };

  // Dynamically pick correct motion tag (h1-h6)
  const MotionTag =
    {
      h1: motion.h1,
      h2: motion.h2,
      h3: motion.h3,
      h4: motion.h4,
      h5: motion.h5,
      h6: motion.h6,
    }[type];

  return (
    <MotionTag
      className={classes}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.4 }}
    >
      {renderContent()}
    </MotionTag>
  );
};

export default Heading;