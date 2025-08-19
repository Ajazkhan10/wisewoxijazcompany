import classNames from "classnames";
import React, { useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";

const AnimatedWords: React.FC<{ text: string }> = ({ text }) => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });
  const [animateIndex, setAnimateIndex] = useState<number>(-2);

  const specialWords = ["Scalable", "Software","Solutions"]; 

  useEffect(() => {
    if (inView) {
      let i = 0;
      const interval = setInterval(() => {
        setAnimateIndex(i);
        i++;
        if (i >= text.length) {
          clearInterval(interval);
        }
      }, 50);
      return () => clearInterval(interval);
    }
  }, [inView, text?.length]);

  return (
    <span ref={ref} className="flex flex-wrap justify-center items-center">
      {text?.split("").map((letter, i) => {
        if (letter === " ") return <span key={i}>&nbsp;</span>;

        const hasAnimated = i <= animateIndex;

        const wordIndex = text.slice(0, i + 1).split(" ").length - 1;
        const currentWord = text.split(" ")[wordIndex] || "";

        const isSpecialWord = specialWords.includes(currentWord);

        return (
          <span
            key={i}
            className={classNames(
              "inline-block transition-all duration-300 ease-in-out",
              hasAnimated
                ? isSpecialWord
                  ? "text-primary" // Special words after animation
                  : "bg-gradient-to-r from-white to-white bg-clip-text text-transparent drop-shadow-2xl"
                : "bg-gradient-to-r from-primary to-primary bg-clip-text text-transparent"
            )}
            style={{
              transform: hasAnimated ? "translateY(-12px)" : "translateY(0)",
              opacity: inView ? 1.2 : 0.2,
            }}
          >
            {letter}
          </span>
        );
      })}
    </span>
  );
};

export default AnimatedWords;
