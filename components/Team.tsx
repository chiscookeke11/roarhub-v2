"use client"

import { TeamMember } from "@/components/ui/TeamMember";

const team = [
    { name: "Prof Benjamin C Ozumba", role: "Co-Founder", image: "/team-members/prof_ben.png" },
    { name: "Akwara Chinedum", role: "Manager Roar Nigeria Hub", image: "/team-members/Mrs_Akwara_enhanced.png" },
    { name: "Engr Charles Uchenna Emembolu", role: "Co Founder", image: "/team-members/mr_charles.png" },
];

export default function Team() {
    return (
        <section className="w-full max-w-xs md:max-w-350 mx-auto flex items-center justify-center flex-col  md:px-16 pt-22 md:py-48 " >
            <h4 className="text-[#0d6efd] text-xl md:text-2xl  ">Leadership</h4>
            <h2 className="  text-3xl md:text-[56px] font-semibold text-white  leading-[105%] " >Meet The Visionaries</h2>

            <div className=" w-full  grid grid-cols-1 md:grid-cols-3 gap-x-16 gap-y-12 mt-5 md:mt-10  ">
                {team.map((m, i) => (
                    <TeamMember key={i} {...m} offsetY={0} />
                ))}
            </div>

        </section>
    );
}