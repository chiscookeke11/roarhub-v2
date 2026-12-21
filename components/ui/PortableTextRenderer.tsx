"use client";

import { PortableText } from "@portabletext/react";
import type { PortableTextBlock } from "@portabletext/types";
import imageUrlBuilder from "@sanity/image-url";
import type { ReactNode } from "react";
import type { PortableTextComponents } from "@portabletext/react";
import Image from "next/image";
import { client } from "@/lib/sanityClient";

const url = imageUrlBuilder(client);

const imgUrl = (src: Parameters<typeof url.image>[0]): string =>
    url.image(src).width(1200).auto("format").url();

interface PullQuoteProps {
    value: {
        text: string;
        attribution?: string;
    };
}

const PullQuote = ({ value }: PullQuoteProps) => (
    <blockquote className="pull-quote">
        <p>{value.text}</p>
        {value.attribution && <cite>{value.attribution}</cite>}
    </blockquote>
);

interface CalloutProps {
    value: {
        text: string;
        type?: string;
    };
}

const Callout = ({ value }: CalloutProps) => (
    <div className={`callout callout--${value.type ?? "info"}`}>
        <p>{value.text}</p>
    </div>
);

interface FigureProps {
    value: {
        image: Parameters<typeof url.image>[0];
        alt?: string;
        caption?: string;
        size?: string;
    };
}

const Figure = ({ value }: FigureProps) => (
    <figure className={`figure figure--${value.size ?? "normal"}`}>
        <Image
            src={imgUrl(value.image)}
            alt={value.alt ?? ""}
            width={1200}
            height={675}
        />
        {value.caption && <figcaption>{value.caption}</figcaption>}
    </figure>
);

const components: PortableTextComponents = {
    types: {
        pullQuote: PullQuote,
        callout: Callout,
        figure: Figure,
    },

    block: {
        h2: ({ children }) => <h2>{children}</h2>,
        h3: ({ children }) => <h3>{children}</h3>,
        blockquote: ({ children }) => <blockquote>{children}</blockquote>,
    },

    marks: {
        link: ({ children, value }) => (
            <a
                href={value?.href}
                target={value?.blank ? "_blank" : undefined}
                rel={value?.blank ? "noopener noreferrer" : undefined}
            >
                {children}
            </a>
        ),
    },
};

interface PortableTextRendererProps {
    value?: PortableTextBlock[] | string | null;
}

export default function PortableTextRenderer({
    value,
}: PortableTextRendererProps) {
    if (!value) return null;

    if (typeof value === "string") {
        return (
            <div
                className="prose"
                dangerouslySetInnerHTML={{ __html: value }}
            />
        );
    }

    return (
        <div className="prose text-black">
            <PortableText value={value} components={components} />
        </div>
    );
}
