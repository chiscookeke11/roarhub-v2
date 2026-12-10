import type { MetadataRoute } from "next";

const baseUrl = "https://www.roarnigeriahub.com";

export default function robots(): MetadataRoute.Robots {
    return {
        rules: {
            userAgent: "*",
            allow: "/",
            disallow: [
                "/admin/",
                "/dashboard/",
                "/api/",
            ],
        },
        sitemap: `${baseUrl}/sitemap.xml`,
    };
}