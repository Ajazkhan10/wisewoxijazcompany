import { getClient } from "@/lib/client";
import EntryRenderer, { PAGE_BUILDER_FRAGMENT, SectionData } from "@/src/components/EntryRenderer/EntryRenderer";
import Layout from "@/src/components/Layout/Layout";
import SEO from "@/src/components/seo";
import { GetStaticPaths, GetStaticProps } from "next";
import { groq } from "next-sanity";

export const getPageQuery = (slug: string) => groq`
*[_type == "pages" && slug.current == '${slug}'][0] {
    _type,
    _id,
    indexed,
    seoTitle,
    metaDescription,
    transparentNav,
    title,
    "slug": slug.current,
     pageBuilder[]-> { ${PAGE_BUILDER_FRAGMENT} }
}`;

interface PageProps {
  page: {
    indexed: "index" | "noIndex" | "noIndex&Allowed";
    seoTitle: string;
    metaDescription: string;
    pageBuilder: SectionData[];
  };
}

const Page: React.FC<PageProps> = ({ page }) => {
  if (!page) return null;
  return (
    <Layout>
      <SEO
        seoTitle={page?.seoTitle}
        metaDescription={page?.metaDescription}
        indexed={page?.indexed}
      />
      {page?.pageBuilder?.length > 0 && (
        <EntryRenderer pageBuilder={page?.pageBuilder} />
      )}
    </Layout>
  );
};

export const getStaticPaths: GetStaticPaths = async () => {
  const client = getClient();
  const allSlugs = await client.fetch(
    groq`
      *[_type == "pages"] {
        "slug": slug.current
      }
    `
  );

  return {
    paths:
      allSlugs?.map(({ slug }: { slug: string }) =>
        slug !== "/" ? `/${slug}` : `${slug}`
      ) || [],
    fallback: "blocking",
  };
};

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const slug = Array.isArray(params?.slug)
  ? params.slug.join("/")
  : params?.slug || "/";
  
  const client = getClient();
  const pageData = await client.fetch(getPageQuery(slug));
  if (!pageData) {
    return { notFound: true };
  }

  return {
    props: { page: pageData, slug },
    revalidate: 60,
  };
};

export default Page;
