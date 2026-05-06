import Image from "next/image";

type StoryImage = {
  src: string;
  alt: string;
};

type Props = {
  title: string;
  lines: readonly string[];
  images?: readonly StoryImage[];
};

export default function StoryBlock({ title, lines, images }: Props) {
  const hasImages = images && images.length > 0;

  return (
    <article>
      <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight mb-8 sm:mb-10">
        {title}
      </h3>

      <div className="space-y-4 sm:space-y-5 text-base sm:text-lg text-zinc-300 leading-[2] font-light max-w-[58ch]">
        {lines.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>

      {hasImages && (
        <div
          className={`pt-10 sm:pt-14 grid gap-3 sm:gap-4 ${
            images.length > 1
              ? "grid-cols-1 sm:grid-cols-2"
              : "grid-cols-1 max-w-lg"
          }`}
        >
          {images.map((img) => (
            <figure
              key={img.src}
              className="relative aspect-[4/3] overflow-hidden bg-zinc-900 group"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(min-width: 1024px) 480px, (min-width: 640px) 45vw, 92vw"
                className="object-cover grayscale-[40%] contrast-[1.05] transition-[filter] duration-500 ease-out group-hover:grayscale-0"
              />
            </figure>
          ))}
        </div>
      )}
    </article>
  );
}
