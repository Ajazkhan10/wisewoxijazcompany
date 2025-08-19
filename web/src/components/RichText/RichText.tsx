import React from "react";
import {
  PortableText,
  PortableTextComponentProps,
  PortableTextComponents,
} from "@portabletext/react";
import ClassNames from "classnames";
import { getImageDimensions, SanityImageSource } from "@sanity/asset-utils";
import ImageUrlBuilder from "@sanity/image-url";
import Link from "next/link";
import Image from "next/image";
import YouTube from "react-youtube";
import getYouTubeID from "get-youtube-id";
import { motion } from "framer-motion";
import Button from "../Button";
import Heading from "../Heading";

const builder = ImageUrlBuilder({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "",
});

const slideFromRight = {
  hidden: {
    x: "10%",
    opacity: 0,
  },
  visible: (index: number) => ({
    x: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
      delay: index * 0.3,
    },
  }),
};

interface SanityImage {
  asset: SanityImageSource;
  position?: "left" | "right" | "center";
  alt?: string;
}

interface SampleImageComponentProps {
  value: SanityImage;
  otherClasses?: string;
  index?: number;
}

const SampleImageComponent: React.FC<SampleImageComponentProps> = ({
  value,
  otherClasses,
}) => {
  if (!value.asset) return null;

  const { width, height } = getImageDimensions(value.asset) || {
    width: 500,
    height: 500,
  };

  return (
    <Image
      width={width}
      height={height}
      className={ClassNames(
        otherClasses,
        value.position === "left" && "mr-auto",
        value.position === "right" && "ml-auto",
        value.position === "center" && "mx-auto"
      )}
      src={builder.image(value.asset).url()}
      alt={value.alt || "sample-image"}
      title={value.alt || ""}
      loading="lazy"
    />
  );
};

interface RichTextProps {
  richText: any;
  otherClasses?: string;
  toggleFunc?: (form?: any) => void;
}

const RichText: React.FC<RichTextProps> = ({
  richText,
  otherClasses,
  toggleFunc,
}) => {
  const richTextClasses = ClassNames(
    otherClasses,
    "relative global_style_list_indent"
  );

  const TableComponent = (props: any) => {
    const { tableHeaders = [], tableBody = [] } = props?.value || {};
    return (
      <div
        key={props?.value?.tableHeaders}
        className="relative overflow-x-auto shadow-table"
      >
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              {tableHeaders?.length > 0 &&
                tableHeaders?.map((node: any, ind: any) => {
                  return (
                    <th
                      key={ind}
                      scope="col"
                      className="min-w-96 border-[1px] border-gray-300 lg:min-w-60 text-left p-4 font-Raleway font-semibold text-xs leading-[18px] text-gray-500 uppercase"
                    >
                      <Heading type="h6">{node}</Heading>
                    </th>
                  );
                })}
            </tr>
          </thead>
          <tbody>
            {tableBody?.length > 0 &&
              tableBody?.map(({ columns = [] }, ind: any) => {
                return (
                  <tr key={ind}>
                    {columns?.map(({ title, selectType, richText }, index) => {
                      if (selectType === "string") {
                        return (
                          <td
                            key={index}
                            className="min-w-96 lg:min-w-80 table-left-column pl-4 py-4 h-full pr-10 flex items-start justify-start"
                          >
                            <p className="w-full !m-0 text-left !text-gray-900 font-normal font-Raleway text-sm leading-5">
                              {title}
                            </p>
                          </td>
                        );
                      }
                      return (
                        <td
                          className="min-w-96 lg:min-w-80 border-[1px] border-gray-300 text-left p-4 richtext-table-column"
                          key={index}
                        >
                          <PortableText value={richText} />
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
          </tbody>
        </table>
      </div>
    );
  };

  const ButtonComponent: React.FC<{ value?: any }> = ({ value }) => {
    return value ? (
      <Button {...value} onClick={() => toggleFunc?.(value?.form)} />
    ) : null;
  };

  const components: PortableTextComponents = {
    types: {
      image: SampleImageComponent,
      table: TableComponent,
      button: ButtonComponent,
      iframe: ({ value }) =>
        value?.url ? (
          <iframe
            title="Iframe"
            src={value.url}
            className="!w-full !h-full !aspect-video"
            width="100%"
            height={`${value.height || 400}px`}
            loading="lazy"
          />
        ) : null,
      youtube: ({ value }) => {
        const id = getYouTubeID(value?.url || "");
        return id ? (
          <YouTube
            className="youtube-iframe aspect-video w-full"
            videoId={id}
            loading="lazy"
          />
        ) : null;
      },
    },
    marks: {
      link: ({ children, value }) => {
        if (!value?.href) return <>{children}</>;
        const rel = !value.href.startsWith("/")
          ? "noreferrer noopener"
          : undefined;

        return (
          <Link href={value.href} target={rel ? "_blank" : "_self"} rel={rel}>
            <motion.span
              variants={slideFromRight}
              custom={0}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {children}
            </motion.span>
          </Link>
        );
      },
    },
    block: {
      normal: (props: PortableTextComponentProps<any>) => (
        <motion.p
          className="mb-4"
          variants={slideFromRight}
          custom={0}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {props.children}
        </motion.p>
      ),
      h2: (props: PortableTextComponentProps<any>) => (
        <motion.h2
          className="mb-4"
          variants={slideFromRight}
          custom={0}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {props.children}
        </motion.h2>
      ),
      h3: (props: PortableTextComponentProps<any>) => (
        <motion.h3
          className="mb-4"
          variants={slideFromRight}
          custom={0}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {props.children}
        </motion.h3>
      ),
      h4: (props: PortableTextComponentProps<any>) => (
        <motion.h4
          className="mb-4"
          variants={slideFromRight}
          custom={0}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {props.children}
        </motion.h4>
      ),
    },
  };

  return (
    <div className={richTextClasses}>
      <PortableText value={richText} components={components} />
    </div>
  );
};

export default RichText;
