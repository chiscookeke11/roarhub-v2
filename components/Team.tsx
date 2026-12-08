"use client"

import { TeamMember } from "@/components/ui/TeamMember";

const team = [
    { name: "Prof Benjamin C Ozumba", role: "Co-Founder", image: "/team-members/Mrs_Akwara.png" },
    { name: "Akwara Chinedum", role: "Manager Roar Nigeria Hub", image: "/team-members/Mrs_Akwara.png" },
    { name: "Engr Charles Uchenna Emembolu", role: "Co Founder", image: "/team-members/Mrs_Akwara.png" },
];

export default function Team() {
    return (
        <section className="w-full max-w-350 mx-auto flex items-center justify-center flex-col  md:px-16 md:py-48 " >
            <h4 className="text-[#0d6efd] text-xl md:text-2xl  ">Leadership</h4>
            <h2 className="  text-3xl md:text-[56px] font-semibold text-white  leading-[105%] " >Meet The Visionaries</h2>

            <div className=" w-full  grid grid-cols-3 gap-x-8 gap-y-16 mt-10  ">
                {team.map((m, i) => (
                    <TeamMember key={i} {...m} />
                ))}
            </div>

        </section>
    );
}