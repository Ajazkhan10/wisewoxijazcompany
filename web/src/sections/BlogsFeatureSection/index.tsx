import Button, { BUTTON_FRAGMENT } from "@/src/components/Button";
import Heading from "@/src/components/Heading";
import NextImage, {
  IMAGE_FRAGMENT,
} from "@/src/components/NextImage/NextImage";
import { groq } from "next-sanity";
import Link from "next/link";
import React from "react";

interface Card {
  title: string;
  description: string;
  image: any;
  slug: string;
  category: string;
}
interface BlogsFeatureSectionProps {
  title: string;
  heading: string;
  text: string;
  button: any;
  cards: Card[];
}

const BlogsFeatureSection: React.FC<BlogsFeatureSectionProps> = ({
  title,
  heading,
  text,
  button,
  cards,
}) => {
  const bgColors = ["bg-green-500", "bg-green-600", "bg-green-700"];

  return (
    <section className="w-full max-w-[1346px] mx-auto px-4 flex flex-col gap-8 my-20 lg:mt-32">
      <p className="w-fit text-sm text-white px-5 py-1 border border-white rounded-full uppercase font-Roboto font-bold">
        {title}
      </p>
      <div className="w-full flex flex-wrap gap-10 items-center md:items-end justify-between mb-6 lg:mb-12">
        <div className="max-w-2xl w-fit flex flex-col gap-4">
          <Heading type="h2" text={heading} />
          <p className="w-full text-lg max-w-xl text-white/90 font-Nunito font-medium">
            {text}
          </p>
        </div>
        <div className="w-fit">
          <Button {...button} />
        </div>
      </div>

      <ul className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {cards?.map((article, index) => {
          const i = Math.floor(Math.random() * bgColors.length);
          const bgClass = bgColors[i];

          return (
            <li
              key={index}
              className="relative flex bg-[#082632] flex-col group overflow-hidden border-none outline-none drop-shadow-2xl rounded-2xl shadow-lg"
            >
              <Link href={`/${article.slug}`} className="w-full flex flex-col">
                <NextImage
                  {...article?.image}
                  className="w-full min-h-[220px] max-h-[220px] object-cover"
                />
                <div className="w-full p-4 flex flex-col gap-3 flex-grow">
                  <p
                    className={`w-fit text-sm text-white font-medium px-4 py-1 rounded-full ${bgClass}`}
                  >
                    {article?.category}
                  </p>
                  <Heading
                    type="h3"
                    text={article?.title}
                    className="line-clamp-2"
                  />
                  <p className="text-white/90 text-sm line-clamp-3">
                    {article?.description}
                  </p>
                  <Button
                    label="Learn More"
                    variant="tertiary"
                    className="mt-auto"
                  />
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default BlogsFeatureSection;

export const BLOGS_FEATURE_SECTION_FRAGMENT = groq`
_type == 'blogsFeatureSection' => {
  identifier,
  _type,
  title,
  heading,
  text,
  button{${BUTTON_FRAGMENT}},
  cards[] {
    category,
    title,
    description,
    image{${IMAGE_FRAGMENT}},
    slug
  }
}
`;
