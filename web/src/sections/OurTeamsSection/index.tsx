import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Linkedin, Twitter, Instagram } from "lucide-react";

const teamMembers = [
  {
    name: "Sarah Johnson",
    role: "Creative Director",
    image: "/team1.jpg",
    socials: {
      linkedin: "#",
      twitter: "#",
      instagram: "#",
    },
  },
  {
    name: "Michael Smith",
    role: "Lead Developer",
    image: "/team2.jpg",
    socials: {
      linkedin: "#",
      twitter: "#",
      instagram: "#",
    },
  },
  {
    name: "Emily Davis",
    role: "UI/UX Designer",
    image: "/team3.jpg",
    socials: {
      linkedin: "#",
      twitter: "#",
      instagram: "#",
    },
  },
  {
    name: "James Wilson",
    role: "Marketing Head",
    image: "/team4.jpg",
    socials: {
      linkedin: "#",
      twitter: "#",
      instagram: "#",
    },
  },
];

const OurTeamsSection = () => {
  return (
    <section className="py-20 bg-[#0F0F0F]">
      <div className="container mx-auto px-6 text-center">
        {/* Section Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-bold text-white"
        >
          Meet Our Team
        </motion.h2>
        <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
          The passionate people behind Wisewox who make creativity and innovation possible.
        </p>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mt-14">
          {teamMembers.map((member, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-2xl shadow-lg"
            >
              {/* Team Image */}
              <div className="relative w-full aspect-[4/5]">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition duration-500 flex flex-col items-center justify-center">
                <h3 className="text-white text-xl font-semibold">{member.name}</h3>
                <p className="text-gray-300 text-sm">{member.role}</p>
                <div className="flex space-x-4 mt-4">
                  <a href={member.socials.linkedin} target="_blank" className="text-white hover:text-gray-300">
                    <Linkedin size={20} />
                  </a>
                  <a href={member.socials.twitter} target="_blank" className="text-white hover:text-gray-300">
                    <Twitter size={20} />
                  </a>
                  <a href={member.socials.instagram} target="_blank" className="text-white hover:text-gray-300">
                    <Instagram size={20} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurTeamsSection;
