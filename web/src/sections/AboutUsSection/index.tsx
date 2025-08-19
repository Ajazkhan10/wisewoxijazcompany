import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Button, { BUTTON_FRAGMENT } from "@/src/components/Button";
import { FaArrowRight } from "react-icons/fa";
import Heading from "@/src/components/Heading";
import NextImage, {
  IMAGE_FRAGMENT,
} from "@/src/components/NextImage/NextImage";
import { groq } from "next-sanity";

interface AboutUsSectionProps {
  aboutUsImage: any;
  title: string;
  heading: string;
  text: any;
  button: any;
}

const AboutUsSection: React.FC<AboutUsSectionProps> = ({
  aboutUsImage,
  title,
  heading,
  text,
  button,
}) => {
  return (
    <section className="w-full my-20">
      <div className="w-full max-w-[1346px] mx-auto px-4 flex flex-col md:flex-row gap-12 items-center justify-between">
        <motion.div
          className="w-full md:w-2/4"
          initial={{ x: -200, y: 200, opacity: 0, scale: 0.8 }}
          whileInView={{ x: 0, y: 0, opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <Image
            src="/about-designer-amico.svg"
            alt="about-us-image"
            width={500}
            height={500}
            className="w-full h-auto object-cover"
          />
          {/* {aboutUsImage && <NextImage {...aboutUsImage} otherClasses="w-full h-auto object-cover" />} */}
        </motion.div>

        <div className="w-full md:w-2/4 flex flex-col items-start gap-6">
          <div className="flex flex-col gap-4">
            <p className="w-fit text-sm text-white mb-10 px-5 py-1 border border-white rounded-full uppercase font-Roboto font-bold">
              {title}
            </p>
            <Heading type="h2" text={heading} />
            <div className="flex flex-col gap-2">
              <motion.p
                className="text-lg text-white/80 font-Nunito font-medium"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                viewport={{ once: true, amount: 0.4 }}
              >
                {text}
              </motion.p>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              viewport={{ once: true, amount: 0.4 }}
            >
              <Button {...button} className="w-fit" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUsSection;

export const ABOUT_US_SECTION_FRAGMENT = groq`
  _type == 'aboutUsSection' => {
    identifier,
    _type,
    aboutUsImage{${IMAGE_FRAGMENT}},
    title,
    heading,
    text,
    button{${BUTTON_FRAGMENT}}
  }
`;
