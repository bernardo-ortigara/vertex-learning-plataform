import "server-only";

import { createClient } from "next-sanity";
import { apiVersion, dataset, projectId } from "../env";

const token = process.env.SANITY_API_READ_TOKEN;

// Without a token, a private dataset returns empty results instead of an error.
if (!token) throw new Error("Missing environment variable: SANITY_API_READ_TOKEN");

/** Reads published content from the private dataset. */
export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  token,
  useCdn: true,
  perspective: "published",
});
