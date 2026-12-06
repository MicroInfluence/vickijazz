export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://vickijazz.vercel.app");

export const SITE_NAME = "VICKIJAZZ";
export const SITE_DESCRIPTION =
  "Official music archive, discography, live shows, and booking desk for VickiJazz. Managed by No Stress Entertainment. Stream SMILE AGAIN, VICKIJAZZ EP, and Bayelsa.";
