import { our_pillars } from "@/data/our_pillars";
import PillarCard from "./ui/PillarsCard";




export default function OurPillars() {
    return (
        <section className=" py-20 md:py-40 flex items-center justify-center relative flex-col">



            <div className="h-screen sticky top-0 flex flex-col gap-1 items-center justify-center  "  >
                <h1 className="text-[3em]! lg:text-[9.75em]! font-bold opacity-80 " > Our Pillars </h1>
            </div>

            {our_pillars.map((data, index) => (
                <div
                    key={index}
                    className="w-full h-[80vh] md:h-screen flex items-center justify-center sticky top-0 px-[4%] "
                >
                    <PillarCard data={data} />
                </div>
            ))}



        </section>
    )
}