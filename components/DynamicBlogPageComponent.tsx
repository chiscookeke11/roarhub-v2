"use client"

import { BlogRecord } from "@/types/types";
import { estimatedReadTime } from "@/utils/events";
import { supabase } from "@/utils/supabase/client";
import Image from "next/image";
import { useEffect, useState } from "react";
import PortableTextRenderer from "./ui/PortableTextRenderer";



interface BlogPageComponentProps {
    slug: string;
}


export default function DynamicBlogPageComponent({ slug }: BlogPageComponentProps) {

    const [currentBlog, setCurrentBlog] = useState<BlogRecord | null>(null)
    const [loading, setLoading] = useState(true)


    const fetchBlog = async () => {
        try {
            const { data, error } = await supabase
                .from("events")
                .select("*")
                .eq("slug", slug)
                .single()

            if (error) {
                console.error("Error fetching blog:", error.message)
                return
            }


            setCurrentBlog(data)
        } catch (error) {
            console.error("Error:", error)
        }
        finally {
            setLoading(false)
        }
    }


    useEffect(() => {
        fetchBlog()
    }, [slug])


    if (loading) {
        return (
            <div className="p-10 text-center font-barlow h-screen flex items-center justify-center" >
                <Image
                    src={"/roar-lion-animated.svg"}
                    alt="loader"
                    width={200}
                    height={200}
                    className="w-[200px] h-[200px] rounded-full object-cover object-center "
                />
            </div>
        )
    }



    if (!currentBlog) {
        return (
            <div className="p-10 text-center font-barlow h-screen flex items-center justify-center" >
                <h1 className="text-2xl font-semibold " >Blog not found</h1>
            </div>
        )
    }



    return (
        <article className=" text-whit font-plus-jakarta flex flex-col items-center gap-9 min-h-screen ">


            <div className="w-full flex flex-col items-center gap-3 pt-24 md:pt-42 pb-16 px-[3%]  ">
                <div className="w-full max-w-2xl lg:max-w-4xl flex flex-col items-start gap-2 ">
                    <p className="text-xs flex items-center gap-4">
                        {new Date(currentBlog.created_at).toLocaleDateString("en-us", {
                            day: "numeric",
                            month: "long",
                            year: "numeric"
                        })}
                        <span>|</span>
                        <span>{estimatedReadTime(currentBlog.content)}</span>
                    </p>

                    <h1 className="text-xl md:text-3xl font-bold font-sans">
                        {currentBlog.title}
                    </h1>

                    <p className="text-base font-medium font-lora">
                        {currentBlog.excerpt}
                    </p>

                </div>

                <div className="w-full max-w-5xl h-[40vh] md:h-[65vh]  p-4 flex items-center justify-center mt-5">
                    <div className="w-full h-full bg-gray-300 flex items-center justify-center overflow-hidden relative border-[20px] border-white">
                        <Image
                            src={currentBlog.image}
                            alt={`${currentBlog.title}-image`}
                            fill
                            className="object-center object-cover"
                            unoptimized
                        />
                    </div>
                </div>
            </div>



            <div className="w-full px-[1%] lg:px-[15%] py-8 md:py-16 ">
                <div className="w-full max-w-4xl mx-auto blog-content">
                    <PortableTextRenderer value={currentBlog.content} />
                </div>
            </div>






        </article>
    )
}