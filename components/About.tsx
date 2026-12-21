
"use client";

import { useScroll, useTransform, motion } from "framer-motion";
import Image from "next/image";
import { useRef, useState, useEffect } from "react";
import Button from "./ui/Button";

const images = [
    { image: "/about-images/roar-nigeria-16x9.png", rotation: -3 },
    { image: "/about-images/IMG-20261106-WA0109.jpg", rotation: 4 },
    { image: "/about-images/IMG-20261106-WA0110.jpg", rotation: -1 },
    { image: "/about-images/Screenshot_20260401_172823_WhatsApp.jpg", rotation: -2 },
    { image: "/about-images/IMG_6251.jpg", rotation: 6 },
];

export default function About() {
    const targetRef = useRef<HTMLDivElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const galleryRef = useRef<HTMLDivElement>(null);

    const [distance, setDistance] = useState(0);

    const { scrollYProgress } = useScroll({
        target: targetRef,
        offset: ["start start", "end end"],
    });

    useEffect(() => {
        const calculateDistance = () => {
            if (!containerRef.current || !galleryRef.current) return;

            const galleryWidth = galleryRef.current.scrollWidth;
            const containerWidth = containerRef.current.clientWidth;

            setDistance(Math.max(0, galleryWidth - containerWidth));
        };

        calculateDistance();

        const observer = new ResizeObserver(calculateDistance);

        if (containerRef.current) observer.observe(containerRef.current);
        if (galleryRef.current) observer.observe(galleryRef.current);

        return () => observer.disconnect();
    }, []);

    const x = useTransform(
        scrollYProgress,
        [0, 1],
        [0, -distance]
    );

    return (
        <section className="w-full flex flex-col items-center justify-center px-3 py-5 mt-20 md:mt-30">

            <div className="w-full max-w-360 flex flex-col items-start gap-5">

                <h3 className="text-[#96a0a7] text-xl md:text-2xl ">
                    Empowering West Africa
                </h3>


                <h2 className=" md:w-[70%] text-3xl md:text-[60px] text-[#f2eee6] font-medium leading-[105%]">
                    The first University-embedded hub in West Africa,
                    transforming bold ideas into world-class startups.
                </h2>


                <div
                    ref={targetRef}
                    className="w-full relative h-[300vh]  md:mt-10"
                >

                    <div
                        ref={containerRef}
                        className="sticky top-[18%] w-full h-fit overflow-hidden"
                    >

                        <motion.div
                            ref={galleryRef}
                            style={{ x }}
                            className="flex items-start gap-10 md:gap-25 h-full py-10 px-4 w-max"
                        >
                            {images.map((image, i) => (
                                <div
                                    key={i}
                                    style={{ rotate: `${image.rotation}deg` }}
                                    className=" w-70 h-70 md:w-120 md:h-150 bg-gray-200 relative shrink-0 overflow-hidden rounded-lg md:rounded-4xl"
                                >
                                    <Image
                                        src={image.image}
                                        alt={`Roar Nigeria gallery ${i + 1}`}
                                        fill
                                        sizes="540px"
                                        className="object-center object-cover
                                        "
                                    />
                                </div>
                            ))}

                            <div
                                style={{ rotate: `2deg` }}
                                className=" w-70 h-70 md:w-120 md:h-150  relative px-6 flex flex-col gap-2 items-start justify-center
                                 shrink-0 overflow-hidden rounded-lg md:rounded-4xl"
                            >

                                <h4 className="font-extrabold text-3xl md:text-6xl " >Want to</h4>
                                <h4 className="font-extrabold text-3xl md:text-6xl text-[#0d6efd] " >Learn more?</h4>
                                <Button className="mt-4  md:text-2xl px-7!  " >
                                    Contact Us
                                </Button>
                            </div>
                        </motion.div>

                    </div>
                </div>

            </div>
        </section>
    );
}
