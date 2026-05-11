export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION ?? "2026-04-30";

// IMPORTANT: These are safe defaults to allow local dev booting.
// For deployed environments, set NEXT_PUBLIC_SANITY_PROJECT_ID and NEXT_PUBLIC_SANITY_DATASET.
export const projectId =
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ||
  process.env.SANITY_PROJECT_ID ||
  "9z8dcsq1";

export const dataset =
  process.env.NEXT_PUBLIC_SANITY_DATASET ||
  process.env.SANITY_DATASET ||
  "production";

export const sanityStudioUrl =
  process.env.NEXT_PUBLIC_SANITY_STUDIO_URL ||
  process.env.SANITY_STUDIO_URL ||
  "https://my-nextgen-ai-portfolio.sanity.studio";

export const sanityStudioPreviewOrigin =
  process.env.SANITY_STUDIO_PREVIEW_ORIGIN ||
  "http://localhost:3001/studio";


export const sanityViewerToken =
  process.env.SANITY_VIEWER_TOKEN || "skh4lLhC6oK18pxUgyIaj2ALURFqmky2cRCj05q5s63vGGmf8yYkC5WcYGsX0BoWnl8PSO6yYtVFTw43Wo8gvjd3tLsBGd2Gj20FTdd90wjzX2b2JIAOJ22EXFsmx7hAjmLb8XLcODqFsF32FbDVjxvrcf9Rg3ZmYSEtgtgogqbYeyFEArbR";

export const sanityServerToken =
  process.env.SANITY_SERVER_TOKEN || "skdvPebU73pvkPYZTlFve4qiei0B0nrrglmaTq9fsJ3rvV8vjNsqk5YjUEB5H1fS8K1hTY2Ggw09b9M30uNFDYV0jI1HsqIOZ9e50QTX1MTjVDUJFy1ildtEnRwlMBBtLr0BNb7GnouzkOrlS1p8VrO76u8RuYG1AKMDBhLLg9VMnO2dG6nW";

export const sanityBrowserToken =
  process.env.SANITY_BROWSER_TOKEN || "skh4lLhC6oK18pxUgyIaj2ALURFqmky2cRCj05q5s63vGGmf8yYkC5WcYGsX0BoWnl8PSO6yYtVFTw43Wo8gvjd3tLsBGd2Gj20FTdd90wjzX2b2JIAOJ22EXFsmx7hAjmLb8XLcODqFsF32FbDVjxvrcf9Rg3ZmYSEtgtgogqbYeyFEArbR";

export function requireEnv(name: string): string {
  const v = process.env[name];
  if (!v) throw new Error(`Missing environment variable: ${name}`);
  return v;
}
