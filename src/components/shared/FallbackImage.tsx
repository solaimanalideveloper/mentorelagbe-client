"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

const fallbackImage = "/images/images-1.jpeg";
const malformedUnsplashSeedUrl = /^https:\/\/images\.unsplash\.com\/photo-\d+(?:\?.*)?$/;

type FallbackImageProps = Omit<ImageProps, "onError" | "src"> & {
  src?: string | null;
};

export function FallbackImage({ src, alt, ...props }: FallbackImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const imageSrc =
    src && failedSrc !== src && !malformedUnsplashSeedUrl.test(src)
      ? src
      : fallbackImage;

  return (
    <Image
      {...props}
      src={imageSrc}
      alt={alt}
      onError={() => setFailedSrc(src || fallbackImage)}
    />
  );
}
