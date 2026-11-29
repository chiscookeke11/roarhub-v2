"use client";

import Image from "next/image";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

export default function Hero() {
    const { scrollY } = useScroll();
    const spring = { stiffness: 500, damping: 30, mass: 0.5 };

    // Image scale (same as before, with easing)
    const scale = useSpring(useTransform(scrollY, [0, 400], [1, 0.7]), spring);

    // Overlay: fades out and drifts up/left as you scroll
    const opacity = useSpring(useTransform(scrollY, [0, 300], [1, 0]), spring);
    const y = useSpring(useTransform(scrollY, [0, 400], [0, -200]), spring);
    const x = useSpring(useTransform(scrollY, [0, 400], [0, -100]), spring);

    return (
        <section className="relative w-full h-[calc(100vh+700px)]">
            <div className="sticky top-0 w-full h-screen flex items-center justify-center">
                <motion.div
                    style={{ scale }}
                    className="relative w-full h-[74%] md:h-full max-w-380 rounded-3xl md:rounded-[48px] overflow-hidden will-change-transform"
                >
                    <Image
                        src="/homepage/hero-image.png"
                        alt="Roar Hub image"
                        fill
                        priority
                        className="object-cover object-center"
                    />

                    <motion.div

                        className="absolute inset-0 bg-black/50 flex flex-col items-start justify-center md:justify-end py-15 md:py-30 px-4 md:px-12"
                    >
                        <motion.h1
                            style={{
                                opacity, x, y,
                            }}
                            className=" text-[72px] md:text-[144px] font-black text-white leading-[105%]">Roar</motion.h1>
                        <motion.h1
                            style={{ opacity, x, y }}
                            className="text-[72px] md:text-[144px] font-black text-white leading-[105%]">Nigeria</motion.h1>
                        <motion.h1
                            style={{ opacity, x, y }}
                            className="text-[72px] md:text-[144px] font-black text-[#0d6efd] leading-[105%]">Hub</motion.h1>


                        <motion.p
                            style={{ opacity, x, y }}
                            className="text-white font-medium text-xl md:text-2xl max-w-110">
                            Innovate, Create
                            & Roar.
                        </motion.p>
                    </motion.div>

                </motion.div>
            </div>
        </section>
    );
}