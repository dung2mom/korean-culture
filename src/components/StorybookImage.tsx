import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface StorybookImageProps {
  src: string;
  alt: string;
  caption?: string;
}

export function StorybookImage({ src, alt, caption }: StorybookImageProps) {
  const [hasError, setHasError] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (hasError) {
    return (
      <div
        className="aspect-[4/3] w-full rounded-xl bg-gradient-to-br from-[#ebf1e5] via-[#faf6ed] to-[#e6eedd] border border-[#d7e0ce] flex flex-col items-center justify-center p-6 text-center"
        role="img"
        aria-label={alt}
      >
        <div className="w-12 h-12 rounded-full bg-[#fffdf8] border border-[#d7e0ce] flex items-center justify-center text-[#2d5a42] mb-3">
          <BookOpen className="w-5 h-5" aria-hidden="true" />
        </div>
        <p className="font-serif text-base font-medium text-[#1f2e22] max-w-xs">
          {caption || alt}
        </p>
      </div>
    );
  }

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#f5f0e3]">
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={() => setHasError(true)}
        draggable={false}
        className={`h-full w-full object-cover select-none transition-opacity duration-200 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}
