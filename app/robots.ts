import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/join", "/_next/"],
      },
    ],
    sitemap: "https://gamepanel.site/sitemap.xml",
    host: "https://gamepanel.site",
  };
}
