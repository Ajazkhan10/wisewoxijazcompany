import { IMAGE_FRAGMENT } from "@/src/components/NextImage/NextImage";
import { groq } from "next-sanity";
import React, { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectFade, Navigation, Pagination } from "swiper/modules";
import NextImage from "@/src/components/NextImage/NextImage";
import { motion } from "framer-motion";

interface Card {
  name: string;
  subText: string;
}

interface TesimonialSectionProps {
  bgImage: any;
  cards: Card[];
}

const TestimonialsSection: React.FC<TesimonialSectionProps> = ({
  bgImage,
  cards,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      setMousePos({ x, y });
    }
  };

  const navLinkFadeIn = {
    hidden: {
      opacity: 0,
      y: 20,
    },
    visible: (index: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        delay: index * 0.2,
      },
    }),
  };

  return (
    <section
      ref={containerRef}
      className="relative w-full text-white overflow-hidden bg-white"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      <div className="w-full h-full absolute inset-0 z-0">
        <NextImage {...bgImage} otherClasses="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/70" />
        {isHovering && (
          <div
            className="pointer-events-none absolute inset-0 z-10"
            style={{
              background: `radial-gradient(circle at ${mousePos.x}px ${mousePos.y}px, rgba(255,255,255,0.2) 0%, transparent 150px)`,
              mixBlendMode: "screen",
            }}
          />
        )}
      </div>

      <div className="w-full relative z-20 max-w-6xl mx-auto px-4">
        <Swiper
          modules={[Navigation, Pagination, EffectFade]}
          navigation
          pagination={{ clickable: true }}
          loop={false}
          allowTouchMove={false}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
          className="w-full Testimonial_Swiper_slider mb-10"
        >
          {cards?.map((card, index) => (
            <SwiperSlide key={index}>
              <div className="w-full max-w-3xl mx-auto flex flex-col items-center justify-center text-center gap-4 py-20 lg:py-40">
                <p className="text-xl font-Montserrat w-full text-center leading-normal not-italic font-medium mb-4">
                  <span className="text-red-500">//</span> Client Success Story
                </p>
                <motion.p
                  key={activeIndex + "-subText"}
                  variants={navLinkFadeIn}
                  initial="hidden"
                  animate="visible"
                  custom={0}
                  className="text-lg md:text-xl font-Montserrat text-white font-light"
                >
                  {card?.subText}
                </motion.p>
                <motion.h3
                  key={activeIndex + "-name"}
                  variants={navLinkFadeIn}
                  initial="hidden"
                  animate="visible"
                  custom={1}
                  className="mt-4 text-2xl font-bold font-Montserrat"
                >
                  {card?.name}
                </motion.h3>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default TestimonialsSection;

export const TESTIMONIALS_SECTION_FRAGMENT = groq`
  _type == 'tesimonialSection' => {
    identifier,
    _type,
    bgImage {${IMAGE_FRAGMENT}},
    cards[] {
      name,
      subText
    }
  }
`;
