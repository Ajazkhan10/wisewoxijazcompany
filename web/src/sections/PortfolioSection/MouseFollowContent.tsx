import Heading from "@/src/components/Heading";
import { motion } from "framer-motion";
interface Category {
  title: string;
}

interface MouseFollowContentProps {
  title: string;
  categories: Category[];
}

const MouseFollowContent: React.FC<MouseFollowContentProps> = ({
  title,
  categories,
}) => {
  return (
      <motion.div
        transition={{ 
          type: "spring", 
          stiffness: 100, 
          damping: 15,
          mass: 1 
        }}
        className="flex flex-col gap-1 items-center"
      >
        <Heading type="h4" text={title}/>
        <ul className="w-full flex items-center justify-center gap-2">
          {categories?.map(({ title }, index) => (
            <li
              key={index}
              className="px-3 py-2 text-center font-Nunito text-base font-bold bg-primary text-white rounded-lg"
            >
              {title}
            </li>
          ))}
        </ul>
      </motion.div>
  );
};

export default MouseFollowContent;