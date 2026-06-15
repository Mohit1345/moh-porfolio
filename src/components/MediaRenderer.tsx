import type { HTMLAttributeReferrerPolicy } from 'react';

const VIDEO_EXTENSIONS = ['.mp4', '.webm', '.ogg', '.mov'];

function isVideo(src: string): boolean {
  const url = src.split('?')[0].toLowerCase();
  return VIDEO_EXTENSIONS.some((ext) => url.endsWith(ext));
}

interface MediaRendererProps {
  src: string;
  alt: string;
  className?: string;
  videoClassName?: string;
  autoPlay?: boolean;
  loop?: boolean;
  muted?: boolean;
  controls?: boolean;
  referrerPolicy?: HTMLAttributeReferrerPolicy;
}

export default function MediaRenderer({
  src,
  alt,
  className = '',
  videoClassName,
  autoPlay = true,
  loop = true,
  muted = true,
  controls = false,
  referrerPolicy = 'no-referrer',
}: MediaRendererProps) {
  if (isVideo(src)) {
    return (
      <video
        src={src}
        autoPlay={autoPlay}
        loop={loop}
        muted={muted}
        controls={controls}
        playsInline
        className={videoClassName || className}
      />
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      referrerPolicy={referrerPolicy}
    />
  );
}
