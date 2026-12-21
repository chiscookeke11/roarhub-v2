import DynamicBlogPageComponent from "@/components/DynamicBlogPageComponent";
import { supabase } from "@/utils/supabase/client";
import { Metadata } from "next";


interface PageProps {
    params: Promise<{ slug: string }>
}



export async function generateMetadata(
    { params }: PageProps
): Promise<Metadata> {

    const { slug } = await params;

    const { data } = await supabase
        .from("events")
        .select("*")
        .eq("slug", slug)
        .single()

    if (!data) {
        return {
            title: "Not found | Roar Nigeria Hub",
            description: "Blog not found",
            robots: { index: false }
        }
    }


    return {
        title: `${data.title} | Roar Nigeria Hub`,
        description: data.excerpt,
        keywords: [data.title],
        alternates: {
            canonical: `https://www.roarnigeriahub.com/blog/${(await params).slug}`
        },
        openGraph: {
            title: data.title,
            description: data.excerpt,
            images: [{ url: data.image }],
            type: "article"
        },
        robots: {
            index: true,
            follow: true,
            nocache: false,
            googleBot: {
                index: true,
                follow: true
            }
        },
        icons: {
            icon: "./favicon.ico",
            shortcut: "./favicon.ico",
            apple: "./favicon.ico"
        }
    }

}




export default async function Page({ params }: PageProps) {

    const { slug } = await params


    return (
        <DynamicBlogPageComponent slug={slug} />
    )
}