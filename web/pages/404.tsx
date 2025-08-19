import Link from "next/link";
import SEO from "../src/components/seo";
import React from "react";
import Layout from "@/src/components/Layout/Layout";

const Custom404: React.FC = () => {
  return (
    <Layout>
      <SEO seoTitle={"404 Not Found - WiseWox"} />
      <div className="w-full px-4 lg:px-10 xl:px-20 py-16 lg:py-[200px] bg-gradient-to-tr from-[#0C0C0C] via-[#0C0C0C] via-50% to-indigo-600">
        <div className="flex justify-center items-center ">
          <div className="text-center w-full flex flex-col gap-4 justify-center items-center">
            <h1 className="text-yellow-500 text-5xl lg:text-7xl font-Montserrat font-extrabold">
              404 Page
            </h1>
            <h2 className="text-white font-Montserrat text-2xl font-extrabold">
              Something's missing.
            </h2>
            <p className="font-Montserrat text-center my-4  text-white font-normal text-xl leading-7">
              Sorry, we can't find that page.
            </p>
            <Link
              href={"/"}
              className="font-Montserrat w-fit font-medium text-base  leading-6 px-5 py-3 rounded-lg  text-white bg-red-500 hover:bg-orange-500 transition-colors duration-300"
            >
              Back to Homepage
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Custom404;
