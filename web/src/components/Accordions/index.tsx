import React, { useState } from "react";
import classNames from "classnames";
import { Plus } from "lucide-react";
import { motion } from "framer-motion";
import Heading from "../Heading";

interface AccordionsProps {
  otherClasses?: string;
  question: string;
  answer: any;
}

const Accordions: React.FC<AccordionsProps> = ({
  otherClasses = "",
  question,
  answer,
}) => {
  const [toggle, setToggle] = useState<boolean>(false);

  const toggleAccordion = () => {
    setToggle((prev) => !prev);
  };

  return (
    <div
      className={classNames(
        otherClasses,
        "w-full border-b-[1px] border-white/20 first:border-t-[1px] last:border-b-0 "
      )}
      data-testid="accordions"
    >
      <div className="flex w-full gap-4">
        <div className="flex w-full flex-col items-start justify-start">
          <button
            onClick={toggleAccordion}
            className="flex w-full items-center cursor-pointer justify-between py-6"
          >
            <Heading type="h4" text={question} className="text-white/80 text-left" />
            
            <motion.div
              animate={{ rotate: toggle ? 180 : 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
            >
              <Plus
                size={24}
                strokeWidth={3}
                className={classNames(
                  "w-10 h-10 p-[3px] text-primary  rounded-full transition-all ease-in-out duration-300 ",
                  toggle ? "rotate-45" : "rotate-0"
                )}
              />
            </motion.div>
          </button>

          <motion.div
            initial={false}
            animate={{
              height: toggle ? "auto" : 0,
              opacity: toggle ? 1 : 0,
              overflow: "hidden",
              animation: "easeInOut",
            }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="mb-6 text-left">
              <p className="text-white font-Nunito text-base">{answer}</p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Accordions;
