"use client"

import Marquee from "react-fast-marquee";



export default function ScrollingText() {
    return (
        <section className="mx-auto w-full mt-20 md:mt-40  "  >

            <Marquee
                speed={150}
            >
                <h1 className=" text-[100px] md:text-[170px]  text-transparent [-webkit-text-stroke:0.5px_white]  font-semibold  " >
                    Roar Nigeria Hub
                </h1>


                <span className="w-100 block  h-3 " >

                </span>

                <h1 className=" text-[100px] md:text-[170px]  text-transparent [-webkit-text-stroke:0.5px_white]  font-semibold  " >
                    Roar Nigeria Hub
                </h1>

                <span className="w-100 block  h-3 " ></span>
            </Marquee>

        </section>
    )
}