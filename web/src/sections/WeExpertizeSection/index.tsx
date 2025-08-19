import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Button from "@/src/components/Button";
import { Swiper, SwiperSlide } from "swiper/react";
import { Grid, Navigation } from "swiper/modules";
import classNames from "classnames";
import Icon from "@/src/components/Icon/Icon";
import Link from "next/link";
import Heading from "@/src/components/Heading";

const cards = [
  {
    name: "React Native",
    icon: <i className="devicon-react-original"></i>,
    type: "Mobile App",
    link: "https://reactnative.dev/",
  },
  {
    name: "Android",
    icon: <i className="devicon-android-plain"></i>,
    type: "Mobile App",
    link: "https://developer.android.com/",
  },
  {
    name: "iOS",
    icon: <i className="devicon-apple-original"></i>,
    type: "Mobile App",
    link: "https://developer.apple.com/ios/",
  },
  {
    name: "ReactJs",
    icon: <i className="devicon-react-original"></i>,
    type: "Web App",
    link: "https://react.dev/",
  },
  {
    name: "Angular",
    icon: <i className="devicon-angularjs-plain"></i>,
    type: "Web App",
    link: "https://angular.io/",
  },
  {
    name: "NodeJS",
    icon: <i className="devicon-nodejs-plain"></i>,
    type: "Web App",
    link: "https://nodejs.org/",
  },
  {
    name: ".NET",
    icon: <i className="devicon-dot-net-plain-wordmark"></i>,
    type: "Web App",
    link: "https://dotnet.microsoft.com/",
  },
  {
    name: "Firebase",
    icon: <i className="devicon-firebase-plain"></i>,
    type: "Cloud/Hosting",
    link: "https://firebase.google.com/",
  },
  {
    name: "AWS Hosting",
    icon: <i className="devicon-amazonwebservices-plain-wordmark"></i>,
    type: "Cloud/Hosting",
    link: "https://aws.amazon.com/",
  },
  {
    name: "cPanel",
    icon: <i className="devicon-cpanel-plain"></i>,
    type: "Cloud/Hosting",
    link: "https://cpanel.net/",
  },
  {
    name: "SQL Server",
    icon: <i className="devicon-microsoftsqlserver-plain"></i>,
    type: "Database",
    link: "https://www.microsoft.com/sql-server/",
  },
  {
    name: "MySQL",
    icon: <i className="devicon-mysql-plain"></i>,
    type: "Database",
    link: "https://www.mysql.com/",
  },
  {
    name: "MongoDB",
    icon: <i className="devicon-mongodb-plain"></i>,
    type: "Database",
    link: "https://www.mongodb.com/",
  },
  {
    name: "SQLite",
    icon: <i className="devicon-sqlite-plain"></i>,
    type: "Database",
    link: "https://www.sqlite.org/",
  },
  {
    name: "Freedcamp",
    icon: <i className="devicon-trello-plain"></i>, 
    type: "Project Management",
    link: "https://freedcamp.com/",
  },
  {
    name: "Trello",
    icon: <i className="devicon-trello-plain"></i>,
    type: "Project Management",
    link: "https://trello.com/",
  },
  {
    name: "Github",
    icon: <i className="devicon-github-original"></i>,
    type: "Version Control",
    link: "https://github.com/",
  },
  {
    name: "Git",
    icon: <i className="devicon-git-plain"></i>,
    type: "Version Control",
    link: "https://git-scm.com/",
  }
];

const filters = ["All", ...new Set(cards.map((c) => c.type))];

const WeExpertizeSection = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  const prevRef = useRef<HTMLButtonElement | null>(null);
  const nextRef = useRef<HTMLButtonElement | null>(null);

  const filtered =
    activeFilter === "All"
      ? cards
      : cards.filter((item) => item.type === activeFilter);

  return (
    <section className="w-full my-20 lg:my-28">
      <div className="w-full max-w-[1346px] mx-auto px-4">
        <div className="w-full max-w-2xl mx-auto text-center mb-12 flex flex-col gap-4">
          <Heading type="h2" text="Our Expertise In"/>
          <motion.p
            className="w-full text-lg text-center text-white/90 font-Nunito font-medium"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.4 }}
          >
            At WiseWox we’re eager to learn, improve, and stay updated with the
            latest technologies to deliver robust and satisfying solutions.
          </motion.p>
        </div>

        <div className="w-fit overflow-x-auto flex flex-wrap items-center gap-3 pb-8 mb-2">
          {filters?.map((filter) => (
            <Button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              variant={filter === activeFilter ? "primary" : "secondary"}
              label={filter}
              className="w-fit min-w-[100px] flex-shrink-0"
            />
          ))}
        </div>

        <Swiper
          modules={[Navigation, Grid]}
          spaceBetween={20}
          grid={{ rows: 2, fill: "row" }}
          slidesPerGroup={4}
          breakpoints={{
            320: { slidesPerView: 2 },
            640: { slidesPerView: 3 },
            1024: { slidesPerView: 4 },
          }}
          navigation={{
            prevEl: prevRef.current,
            nextEl: nextRef.current,
          }}
          onBeforeInit={(swiper) => {
            if (
              swiper.params.navigation &&
              typeof swiper.params.navigation === "object"
            ) {
              (swiper.params.navigation as any).prevEl = prevRef.current;
              (swiper.params.navigation as any).nextEl = nextRef.current;
            }
          }}
          onSlideChange={(swiper) => {
            setIsBeginning(swiper.isBeginning);
            setIsEnd(swiper.isEnd);
          }}
          onAfterInit={(swiper) => {
            setIsBeginning(swiper.isBeginning);
            setIsEnd(swiper.isEnd);
          }}
        >
          {filtered?.map((item, index) => (
            <SwiperSlide key={index}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Link
                  href={item?.link}
                  target="_blank"
                  className="rounded-2xl shadow-md min-h-[200px] group hover:shadow-xl transition duration-300 ease-in-out bg-[#082632] p-6 flex flex-col gap-6 items-center justify-center text-center"
                >
                  <p className="text-6xl flex items-center text-white group-hover:text-primary justify-center w-full h-full">
                    {item?.icon}
                  </p>
                  <Heading type="h3" text={item?.name} className=" group-hover:text-primary"/>
                </Link>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="w-full flex items-center justify-end  my-10">
          <div className="w-fit flex items-center justify-center gap-10">
            <button
              ref={prevRef}
              disabled={isBeginning}
              className={classNames(
                "w-14 h-14 p-1 flex group items-center justify-center border-dashed border rounded-full transition-colors duration-300",
                isBeginning
                  ? "bg-secondary/30 text-secondary/30 border-secondary/30 cursor-not-allowed"
                  : "bg-primary/70 cursor-pointer text-white border-primary/80 hover:bg-primary"
              )}
            >
              <Icon
                icon="arrow-slider-icon"
                width={40}
                height={20}
                otherClasses="-mr-10 rotate-180 group-hover:mr-0 transition-all ease-in-out duration-300"
              />
            </button>
            <button
              ref={nextRef}
              disabled={isEnd}
              className={classNames(
                "w-14 h-14 p-1 flex group items-center justify-center border-dashed border rounded-full transition-colors duration-300",
                isEnd
                  ? "bg-secondary/30 text-secondary/30 border-secondary/30 cursor-not-allowed"
                  : "bg-primary/70 cursor-pointer text-white border-primary/80 hover:bg-primary"
              )}
            >
              <Icon
                icon="arrow-slider-icon"
                width={40}
                height={20}
                otherClasses="-ml-10 group-hover:ml-0 transition-all ease-in-out duration-300"
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WeExpertizeSection;
