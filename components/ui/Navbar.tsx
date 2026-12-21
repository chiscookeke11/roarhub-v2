"use client";

import Image from "next/image";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import Button from "./Button";
import Link from "next/link";

export default function Navbar() {
    const { scrollY } = useScroll();

    // Scroll distance over which the navbar shrinks (px)
    const range = [0, 100];

    // Raw widths (% of viewport): mobile 93 → 85, desktop 73 → 55
    const rawMobile = useTransform(scrollY, range, [93, 85]);
    const rawDesktop = useTransform(scrollY, range, [73, 55]);

    // Same spring easing as the hero
    const spring = { stiffness: 500, damping: 30, mass: 0.5 };
    const mobileW = useSpring(rawMobile, spring);
    const desktopW = useSpring(rawDesktop, spring);

    // Turn the numbers into "xx%" strings for the CSS variables
    const mobileWidth = useTransform(mobileW, (v) => `${v}%`);
    const desktopWidth = useTransform(desktopW, (v) => `${v}%`);

    return (
        <motion.nav
            style={{
                "--nav-w-sm": mobileWidth,
                "--nav-w-md": desktopWidth,
            } as React.CSSProperties}
            className="w-(--nav-w-sm) md:w-(--nav-w-md) flex items-center justify-between gap-10
                bg-[#080e13b8] fixed top-2.5 md:top-5 left-1/2 -translate-x-1/2 py-2 md:py-3 px-4 md:px-7
                rounded-[100px] border border-white/30 font-barlow z-10"
        >
            <Link href={"/"} >
                <Image
                    src="/logo/roar-logo-white.png"
                    width={500}
                    height={500}
                    alt="logo"
                    className="w-20 md:w-24.25"
                />
            </Link>

            <ul></ul>

            <Button type="submit">Contact Us</Button>
        </motion.nav>
    );
}