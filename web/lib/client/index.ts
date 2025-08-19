import { createClient, SanityClient } from "next-sanity";

import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

const projectId: string = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "";
const dataset: string = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "";
const apiVersion: string =process.env.NEXT_PUBLIC_SANITY_API_VERSION ?? "2022-03-07";
const token: string | undefined = process.env.NEXT_PUBLIC_SANITY_API_TOKEN;

export function getClient(): SanityClient {
  return createClient({
    projectId,
    dataset,
    apiVersion,
    useCdn: true, 
    token, 
  });
}
