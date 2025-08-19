import Button from "@/src/components/Button";
import React from "react";
import { motion } from "framer-motion";
import classNames from "classnames";
import MouseFollowContent from "./MouseFollowContent";
import Link from "next/link";
import NextImage from "@/src/components/NextImage/NextImage";
import Heading from "@/src/components/Heading";

const portfolioItems = [
  {
    categories: [
      {
        title: "Branding",
      },
    ],
    image: {
      _type: "customImage",
      asset: {
        _ref: "image-d15c73fcb0f09ccc192f314e8efd0bbe16ba0ea0-767x912-png",
        _type: "reference",
      },
      title: "architectural-structure-design-image",
    },
    slug: {
      _type: "slug",
      current: "architectural-structure-design",
    },
    title: "Architectural Structure Design",
  },
  {
    categories: [
      {
        title: "Design",
      },
      {
        title: "Branding",
      },
    ],
    image: {
      _type: "customImage",
      asset: {
        _ref: "image-909db78650cc0d383abb8e15a617fbe1a54c2e5d-767x912-png",
        _type: "reference",
      },
      title: "minimalist-home-decor-mockup-image",
    },
    slug: {
      _type: "slug",
      current: "minimalist-home-decor-mockup",
    },
    title: "Minimalist Home Decor Mockup",
  },
  {
    categories: [
      {
        title: "Development",
      },
    ],
    image: {
      _type: "customImage",
      asset: {
        _ref: "image-bd356ca1f0b3b6ddc33492b7d547f58fe3465d88-767x912-png",
        _type: "reference",
      },
      title: "cosmetic-jar-packaging-image",
    },
    slug: {
      _type: "slug",
      current: "cosmetic-jar-packaging",
    },
    title: "Cosmetic Jar Packaging",
  },
  {
    categories: [
      {
        title: "Branding",
      },
    ],
    image: {
      _type: "customImage",
      asset: {
        _ref: "image-f8cb47aabb37006ac6f0fb924b0e6d9dea0ca1cf-767x912-png",
        _type: "reference",
      },
      title: "liquid-soap-bottle-mockup/-image",
    },
    slug: {
      _type: "slug",
      current: "liquid-soap-bottle-mockup/",
    },
    title: "Liquid Soap Bottle Mockup",
  },
  {
    categories: [
      {
        title: "Design",
      },
    ],
    image: {
      _type: "customImage",
      asset: {
        _ref: "image-9ac5f35c77b925a34ce72b2e118fc6326cfedbe9-767x912-png",
        _type: "reference",
      },
      title: "casual-sneakers-display-image",
    },
    slug: {
      _type: "slug",
      current: "casual-sneakers-display",
    },
    title: "Casual Sneakers Display",
  },
  {
    categories: [
      {
        title: "Development",
      },
    ],
    image: {
      _type: "customImage",
      asset: {
        _ref: "image-6ea903f0217e04bb2cd12a3188470d4def360031-767x912-png",
        _type: "reference",
      },
      title: "futuristic-vr-experience-image",
    },
    slug: {
      _type: "slug",
      current: "futuristic-vr-experience",
    },
    title: "Futuristic VR Experience",
  },
  {
    categories: [
      {
        title: "Branding",
      },
    ],
    image: {
      _type: "customImage",
      asset: {
        _ref: "image-0c23ddb09a3d6cfebcf86bdf2b9a13c41b748538-767x912-png",
        _type: "reference",
      },
      title: "trendy-headphone-sculpture-image",
    },
    slug: {
      _type: "slug",
      current: "trendy-headphone-sculpture",
    },
    title: "Trendy Headphone Sculpture",
  },
  {
    categories: [
      {
        title: "Design",
      },
    ],
    image: {
      _type: "customImage",
      asset: {
        _ref: "image-da1c035d00b4552ceb7afc94622a37f31411353c-767x912-png",
        _type: "reference",
      },
      title: "skincare-product-showcase-iamge",
    },
    slug: {
      _type: "slug",
      current: "skincare-product-showcase",
    },
    title: "Skincare Product Showcase",
  },
  {
    categories: [
      {
        title: "Design",
      },
      {
        title: "Development",
      },
    ],
    image: {
      _type: "customImage",
      asset: {
        _ref: "image-9a8e3154cfa4b8843284d7c32007f41f627f1d2b-767x912-png",
        _type: "reference",
      },
      title: "sound-box-3d-model",
    },
    slug: {
      _type: "slug",
      current: "sound-box-3d-model",
    },
    title: "Sound Box 3D Model",
  },
];

const PortfolioSection = () => {
  return (
    <section className="my-20 lg:my-40" id="portfolio">
      <div className="w-full max-w-[1346px] mx-auto px-4 flex flex-col gap-6">
        <p className="w-fit text-sm text-white px-5 py-1 border border-white rounded-full uppercase font-Roboto font-bold">
          Portfolio
        </p>
        <div className="w-full flex flex-wrap items-center md:items-end justify-between gap-6 lg:gap-10">
          <div className="w-fit flex flex-col gap-2">
            <Heading type="h2" text="Our Portfolio" />
            <motion.p
              className="w-full text-lg text-white/90 font-Nunito font-medium"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              viewport={{ once: true, amount: 0.4 }}
            >
              Showcasing some of our recent projects crafted with passion.
            </motion.p>
          </div>
          <div className="text-center">
            <Button
              variant="quaternary"
              label="View All Projects"
              slug="/portfolio"
              className="w-fit"
            />
          </div>
        </div>

        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-10 lg:mt-14">
          {portfolioItems?.map(({ slug, title, categories, image }, index) => (
            <Link
              key={slug?.current || index}
              href={`/portfolio/${slug?.current}`}
              className={classNames(
                "w-full overflow-hidden rounded-2xl group max-h-[350px] lg:max-h-[500px] cursor-pointer relative shadow-md",
                (index % 3 === 0 || index % 3 === 2) && "lg:mt-16"
              )}
            >
              <div className="relative w-full">
                <NextImage
                  {...image}
                  alt={title}
                  className="w-full h-auto object-cover"
                />
                <div className="w-full h-full absolute inset-0 bg-black/30 transition-opacity ease-in-out duration-300 opacity-100 group-hover:opacity-20 flex items-center justify-center" />
                <div className="absolute inset-0 flex items-center justify-center transition-opacity ease-in-out duration-300 opacity-0 group-hover:opacity-100">
                  <MouseFollowContent title={title} categories={categories} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
