import { our_pillars_types } from "@/types/types"
import Image from "next/image"



interface PillarCardProps {
    data: our_pillars_types
}

export default function PillarCard({ data }: PillarCardProps) {
    return (
        <div
            style={{
                rotate: `${data.rotate}deg`,
            }}
            className=" w-full max-w-[581px] min-h-[230px] md:min-h-[280px] bg-white rounded-[30px]
         p-[20px] md:p-[26.77px] gap-1.5 md:gap-3 border-[1.12px] border-[#000000]
         flex flex-col items-start  justify-start
         "
        >
            <Image
                src={data.icon}
                alt={`${data.title}-image`}
                height={50}
                width={50}
            />
            <h2 className="text-black text-2xl md:text-4xl mt-2 md:mt-4 font-semibold tracking-wide " > {data.title} </h2>
            <p className="text-black text-xl md:text-2xl " > {data.content} </p>

        </div>
    )
}