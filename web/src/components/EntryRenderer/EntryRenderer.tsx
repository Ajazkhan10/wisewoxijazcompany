import React from "react";
import { groq } from "next-sanity";
import HeroSection, { HERO_SECTION_FRAGMENT } from "@/src/sections/HeroSection";
import AboutUsSection, { ABOUT_US_SECTION_FRAGMENT } from "@/src/sections/AboutUsSection";
import OurServicesSection, { OUR_SERVICES_SECTION_FRAGMENT } from "@/src/sections/OurServicesSection";
import BlogsFeatureSection, { BLOGS_FEATURE_SECTION_FRAGMENT } from "@/src/sections/BlogsFeatureSection";

const PAGE_BUILDER_FRAGMENT = groq`
    ${HERO_SECTION_FRAGMENT},
    ${ABOUT_US_SECTION_FRAGMENT},
    ${OUR_SERVICES_SECTION_FRAGMENT},
    ${BLOGS_FEATURE_SECTION_FRAGMENT}

`;

export interface SectionData {
  _type: string;
  [key: string]: any;
}

interface EntryRendererProps {
  pageBuilder: SectionData[];
}

const EntryRenderer: React.FC<EntryRendererProps> = ({ pageBuilder }) => {
  return pageBuilder?.map(({ _type, ...sectionData }, index) => {
    switch (_type) {
      case "heroSection":
        return <HeroSection key={index as number} {...(sectionData as any)} />;
      case "aboutUsSection":
        return <AboutUsSection key={index as number} {...(sectionData as any)} />;
      case "ourServicesSection":
        return <OurServicesSection key={index as number} {...(sectionData as any)} />;
      case "blogsFeatureSection":
        return <BlogsFeatureSection key={index as number} {...(sectionData as any)} />;
      // case "awardSection":
      //   return <AwardSection key={index as number} {...(sectionData as any)} />;
      // case "blogsSection":
      //   return <BlogsSection key={index as number} {...(sectionData as any)} />;
      // case "ourServicesSection":
      //   return <OurServicesSection key={index as number} {...(sectionData as any)} />;
      // case "ourPortfolioSection":
      //   return <OurPortfolioSection key={index as number} {...(sectionData as any)} />;
      // case "workProcessSection":
      //   return <WorkProcessSection key={index as number} {...(sectionData as any)} />;
      // case "howEthosifyWorks":
      //   return <HowEthosifyWorks key={index as number} {...(sectionData as any)} />;
      // case "faqsSection":
      //   return <FaqSection key={index as number} {...(sectionData as any)} />;
      default:
        return null;
    }
  });
};

export default EntryRenderer;
export { PAGE_BUILDER_FRAGMENT };
