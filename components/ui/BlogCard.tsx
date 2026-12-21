import { Blog_Preview } from "@/types/types"
import { formatListDate } from "@/utils/events"
import Image from "next/image"
import Link from "next/link"



interface BlogCardProps {
    data: Blog_Preview
}

export default function BlogCard({ data }: BlogCardProps) {
    return (
        <Link href={`/blog/${encodeURIComponent(data.slug)}`} className="w-full h-full" >

            <div className=" h-full w-full rounded-xl flex flex-col items-start gap-3 p-1.5 justify-between " >

                <div className=" w-full mx-auto max-w-xs md:max-w-140 h-65 md:h-105 bg-gray-600 mb-4 rounded-2xl relative overflow-hidden " >
                    <Image
                        src={data.image}
                        alt={`${data.title}-image`}
                        fill
                        className="object-cover object-center hover:scale-110 duration-300 ease-in-out "
                    />

                </div>


                <h5 className="max-w-2xl text-lg  md:text-xl font-normal text-[#96a0a7] ">{data.excerpt}

                    <span className="ml-3 " > {formatListDate(data.created_at.toLocaleString())} </span>
                </h5>

                <h3 className="font-medium text-xl md:text-3xl text-white " >
                    {data.title}</h3>

            </div>
        </Link>
    )
}