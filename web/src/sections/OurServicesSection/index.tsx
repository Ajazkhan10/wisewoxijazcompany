import React from "react";
import { motion } from "framer-motion";
import {
  Code,
  Smartphone,
  ShoppingBag,
  PenTool,
  Monitor,
  CloudCog,
} from "lucide-react";
import Heading from "@/src/components/Heading";
import { groq } from "next-sanity";

const icons = [
  <Code size={32} />,
  <Smartphone size={32} />,
  <ShoppingBag size={32} />,
  <PenTool size={32} />,
  <Monitor size={32} />,
  <CloudCog size={32} />,
];

interface Card {
  title: string;
  description: string;
}

interface OurServicesSectionProps {
  title: string;
  heading: string;
  text: string;
  cards: Card[];
}

const OurServicesSection:React.FC<OurServicesSectionProps> = ({
   title,
    heading,
    text,
    cards
}) => {
  return (
    <section className="pb-20 pt-10">
      <div className="w-full max-w-[1346px] mx-auto px-6 flex flex-col items-center gap-10">
        <div className="w-full max-w-4xl flex flex-col items-center gap-4">
          <p className="w-fit text-sm text-white my-4 px-5 py-1 border border-white rounded-full uppercase font-Roboto font-bold">
            {title}
          </p>
          <Heading type="h2" text={heading} className="text-center"/>
          <motion.p
            className="w-full text-lg max-w-xl text-white/90 text-center font-Nunito font-medium"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.4 }}
          >
            {text}
          </motion.p>
        </div>

        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {cards?.map((service, index) => (
            <motion.div
              key={index}
              className="w-full p-[1px] h-fit min-h-[250px] bg-primary/20 rounded-xl duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.7 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <div className="w-full bg-[#082632] min-h-[250px] h-fit rounded-xl p-8 flex flex-col gap-2 items-center text-center">
                <div className="bg-gradient-to-b from-primary/30 mb-2 to-primary rounded-full p-2 text-white">{icons[index % icons.length]}</div>
                <Heading type="h3" text={service?.title}/>
                <p className="text-white text-base font-Nunito">
                  {service?.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurServicesSection;

export const OUR_SERVICES_SECTION_FRAGMENT = groq`
  _type == 'ourServicesSection' => {
    identifier,
    _type,
    title,
    heading,
    text,
    cards[] {
      title,
      description
    }
  }
`;