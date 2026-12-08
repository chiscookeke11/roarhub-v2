import { blobs, type Blob } from "@/lib/blob";
import Image from "next/image";
import { CSSProperties } from "react";

type Props = {
    name: string;
    role: string;
    image: string;
    blob?: Blob;
    tint?: string;
    size?: number;   // blob width as % of the card (100 = full width)
    offsetY?: number; // push the blob up (+) or down (-), in % of card height
};

export function TeamMember({
    name,
    role,
    image,
    blob = blobs.one,
    tint = "#8fc3f7",
    size = 107,
    offsetY = 0,
}: Props) {
    // blue shape behind the person
    const backdropStyle: CSSProperties = {
        width: `${size}%`,
        bottom: `${offsetY}%`,
        aspectRatio: blob.ratio,
        background: tint,
        WebkitMask: `${blob.url} center / 100% 100% no-repeat`,
        mask: `${blob.url} center / 100% 100% no-repeat`,
    };

    // same size and position as the backdrop, so the clip matches the visible shape
    const photoMask = `linear-gradient(#000 0 0) 50% 0 / 55% 35% no-repeat, ${blob.url} 50% calc(100% - ${offsetY}%) / ${size}% auto no-repeat`;
    const photoStyle: CSSProperties = {
        WebkitMask: photoMask,
        mask: photoMask,
    };

    return (
        <figure className="m-0">
            <div className="relative aspect-[1/1.15] w-full">
                <div
                    className="absolute left-1/2 -translate-x-1/2"
                    style={backdropStyle}
                />
                <Image
                    src={image}
                    alt={name}
                    style={photoStyle}
                    height={500}
                    width={500}
                    className="absolute inset-0 h-full w-full object-cover object-top"
                />
            </div>


            <figcaption className="mt-4 gap-0.5 flex items-center justify-center flex-col text-center ">
                <span className="  text-2xl md:text-[36px] font-semibold text-white  leading-[105%] " >
                    {name}</span>
                <span className=" text-lg md:text-xl uppercase tracking-[0.08em] text-neutral-500">
                    {role}
                </span>
            </figcaption>

        </figure>
    );
}