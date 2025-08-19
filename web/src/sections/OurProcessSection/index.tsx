import React from "react";
import { ClipboardList, Palette, Code, Server } from "lucide-react";
import Image from "next/image";
import Heading from "@/src/components/Heading";

const steps = [
  {
    title: "Requirement and Planning",
    icon: <ClipboardList size={28} />,
    description:
      "We start by understanding your requirements and planning carefully.",
  },
  {
    title: "Analysis and Designing",
    icon: <Palette size={28} />,
    description:
      "Designing intuitive and visually appealing solutions based on analysis.",
  },
  {
    title: "Development and Testing",
    icon: <Code size={28} />,
    description:
      "Developing the features and thoroughly testing for quality assurance.",
  },
  {
    title: "Deployment and Maintenance",
    icon: <Server size={28} />,
    description:
      "Deploying and maintaining the app to ensure smooth operation.",
  },
];

const OurProcessSection = () => {
  return (
    <section id="our-process-section" className="my-20 lg:my-28 overflow-hidden">
      <div className="w-full max-w-[1346px] mx-auto px-4 flex flex-col gap-10">
        <p className="w-fit text-sm text-white my-4 px-5 py-1 border border-white rounded-full uppercase font-Roboto font-bold">
          Work Flow
        </p>
        <div className="w-full flex flex-col md:flex-row items-start justify-between gap-10 lg:gap-4">
          <div className="w-full md:w-1/2 flex flex-col gap-6">
            <div className="w-full flex items-start justify-between">
              <div className="w-full  flex flex-col gap-4">
                <Heading type="h2" text="Our Working Process"/>
                <p className="w-full text-lg max-w-xl text-white/90 font-Nunito font-medium">
                  There should be transparency in every business relationship,
                  where a customer can understand the way we work and are
                  satisfied by what we have to offer.
                </p>
              </div>
            </div>

            <div className="w-full flex gap-4">
              <div className="w-fit flex flex-col gap-12">
                {steps?.map((step, index) => (
                  <div
                    key={index}
                    className="relative flex flex-col items-center"
                  >
                    <div className="absolute z-10 w-full h-full bg-black rounded-full"></div>
                    <div className="relative z-20 w-fit bg-gradient-to-tl from-secondary/10 via-secondary/60 to-primary p-2 text-white rounded-full shadow-lg">
                      {step?.icon}
                    </div>

                    {index !== steps?.length - 1 && (
                      <div className="absolute z-0 top-full left-1/2 -translate-x-1/2 w-[4px] h-[calc(100%+3rem)] border-l-2 border-dotted border-secondary"></div>
                    )}
                  </div>
                ))}
              </div>
              <div className="w-full flex flex-col gap-6">
                {steps?.map((step, index) => (
                  <div key={index} className="flex flex-col">
                    <Heading type="h5" text={step?.title}/>
                    <p className="text-white/70 text-sm max-w-xs mt-1">
                      {step?.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="w-full md:w-1/2 h-full overflow-hidden p-1 shadow-2xl bg-gradient-to-bl from-tertiary via- to-quaternary/30 rounded-2xl md:rounded-tr-[100px] md:rounded-bl-[100px] lg:rounded-tr-[180px] lg:rounded-bl-[180px] drop-shadow-lg">
            <Image
              src="/our-process-image.webp"
              alt="Our Process"
              width={600}
              height={600}
              className="w-full min-h-[350px] md:min-h-[600px] lg:min-h-[550px] h-full object-cover rounded-2xl md:rounded-tr-[100px] md:rounded-bl-[100px] lg:rounded-tr-[180px] lg:rounded-bl-[180px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurProcessSection;
