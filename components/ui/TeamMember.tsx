import type { CSSProperties } from "react";
import { blobs, type Blob } from "@/lib/blob";
import Image from "next/image";

type Props = {
    name: string;
    role: string;
    image: string;
    blob?: Blob;
    tint?: string;
};

export function TeamMember({
    name,
    role,
    image,
    blob = blobs.one,
    tint = "#8fc3f7",
}: Props) {
    // blue shape behind the person
    const backdropStyle: CSSProperties = {
        aspectRatio: blob.ratio,
        background: tint,
        WebkitMask: `${blob.url} center / 100% 100% no-repeat`,
        mask: `${blob.url} center / 100% 100% no-repeat`,
    };

    // head zone stays unclipped; everything below is clipped by the blob
    const photoMask = `linear-gradient(#000 0 0) 50% 0 / 55% 35% no-repeat, ${blob.url} bottom / 100% auto no-repeat`;
    const photoStyle: CSSProperties = {
        WebkitMask: photoMask,
        mask: photoMask,
    };

    return (
        <figure className="m-0 ">
            <div className="relative aspect-[1/1.15] w-full">
                <div className="absolute bottom-0 left-0 w-full" style={backdropStyle} />
                <Image
                    src={image}
                    alt={name}
                    style={photoStyle}
                    height={500}
                    width={500}
                    className="absolute inset-0 h-full w-full object-cover object-top"
                />
            </div>

            <figcaption className="mt-4 grid gap-0.5">
                <span className=" text-xl uppercase tracking-[0.08em] text-neutral-500">
                    {role}
                </span>
                <span className="  text-2xl md:text-[36px] font-semibold text-white  leading-[105%] " >{name}</span>
            </figcaption>
        </figure>
    );
}