"use client";

import Image from "next/image";
import { useState } from "react";
import blurData from "@/lib/blurData.json";

interface ProjectHeroImageProps {
    src: string;
    alt: string;
    slug: string;
}

export default function ProjectHeroImage({ src, alt }: ProjectHeroImageProps) {
    const [imageError, setImageError] = useState(false);
    const imageBlurData = (blurData as Record<string, string>)[src];

    if (imageError || !src) {
        return (
            <div className="absolute inset-0 bg-surface-container flex items-center justify-center">
                <span className="type-display-md text-on-surface-variant/50">
                    {alt.charAt(0).toUpperCase()}
                </span>
            </div>
        );
    }

    return (
        <Image
            src={src}
            alt={alt}
            fill
            sizes="(max-width: 1280px) 100vw, 1200px"
            className="object-cover"
            priority
            onError={() => setImageError(true)}
            placeholder={imageBlurData ? "blur" : "empty"}
            blurDataURL={imageBlurData}
        />
    );
}
