import { getImageDimensions } from "@sanity/asset-utils";
import ImageUrlBuilder from "@sanity/image-url";
import Image, { ImageProps } from "next/image";
import { groq } from "next-sanity";
import classNames from "classnames";
import React from "react";

export const IMAGE_FRAGMENT = groq`
  _type,
  title,
  asset{_ref,_type}
`;

const builder = ImageUrlBuilder({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "",
});

interface NextImageProps extends Omit<ImageProps, "src" | "width" | "height"> {
  title?: string;
  otherClasses?: string;
  asset?: any;
  priority?: boolean;
}

const NextImage: React.FC<NextImageProps> = ({
  title,
  otherClasses,
  asset,
  priority = false,
  ...rest
}) => {
  if (!asset) return null;

  const { width, height } = getImageDimensions(asset);

  const imageWidth = width || 500;
  const imageHeight = height || 500;

  return (
    <Image
      {...rest}
      width={imageWidth}
      height={imageHeight}
      className={classNames(otherClasses)}
      src={`${builder.image(asset).url()}?fm=webp`} 
      alt={title || ""}
      title={title || ""}
      loading={priority ? "eager" : "lazy"}
    />
  );
};

export default NextImage;
