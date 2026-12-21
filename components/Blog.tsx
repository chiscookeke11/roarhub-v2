"use client"

import { useEffect, useState } from "react";
import BlogCard from "./ui/BlogCard";
import Button from "./ui/Button";
import { Blog_Preview } from "@/types/types";
import { supabase } from "@/utils/supabase/client";
import Link from "next/link";



export default function Blog() {
    const [blogs, SetBlogs] = useState<Blog_Preview[] | null>(null)
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchEvents = async () => {
            const { data, error } = await supabase
                .from("events")
                .select("id, image, title, excerpt, created_at, slug")
                .order("date", { ascending: false });

            if (error) {
                console.error("Error fetching all events:", error);
            } else if (data) {
                SetBlogs(data)
            }

            setLoading(false);
        };

        fetchEvents();
    }, []);



    return (
        <section className="w-full max-w-350 px-3 flex flex-col items-start mx-auto mt-36 md:mt-10 mb-48 gap-1.5 " >
            <h2 className=" text-3xl md:text-[56px] font-semibold text-white  leading-[105%] " >Life at Roar Hub</h2>
            <p className=" max-w-2xl text-xl  md:text-2xl font-normal text-[#96a0a7]  ">From exciting events and transformative programmes to inspiring
                stories and community milestones,
                discover what&apos;s happening at Roar Hub Nigeria.</p>

            <Link
                className="ml-auto"
                href={"/blog"} >
                <Button className=" rounded-sm text-lg md:text-xl font-medium! " >
                    View All</Button>
            </Link>

            <div className="w-full mt-10 grid grid-cols-1 md:grid-cols-3 place-items-center justify-center gap-7   "  >
                {blogs?.slice(0, 3).map((blog) => (
                    <BlogCard key={blog.id} data={blog} />
                ))}
            </div>


        </section>
    )
}