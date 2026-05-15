import { createClient } from "next-sanity";

export const client = createClient({
  projectId: "9z8dcsq1",
  dataset: 'production',
  apiVersion: "2026-05-11",
  useCdn: true,
  stega: { studioUrl: "http://localhost:3000/studio" },
})