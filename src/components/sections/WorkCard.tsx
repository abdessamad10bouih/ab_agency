import Image from "next/image";
import AutoPlayVideo from "@/components/ui/AutoPlayVideo";
import type { WorkItem } from "@/data/work";

/** Card: 20 outer radius − 12 padding = 8 radius on the media. */
export default function WorkCard({ title, text, tag, video, poster, image, alt }: WorkItem) {
  return (
    <article
      data-cursor="View"
      className="flex w-72 shrink-0 snap-start flex-col gap-4 rounded-[20px] border border-ink/10 bg-card p-3 transition-colors duration-150 hover:border-ink/25 lg:w-96"
    >
      <div className="relative h-96 overflow-hidden rounded-lg bg-night lg:h-[min(440px,48vh)]">
        {video ? (
          <AutoPlayVideo src={video} poster={poster ?? ""} />
        ) : (
          image && <Image src={image} alt={alt ?? title} fill sizes="384px" className="object-cover" />
        )}
      </div>
      <div className="flex items-start justify-between gap-4 px-1 pb-1">
        <div>
          <h3 className="text-lg font-medium leading-snug">{title}</h3>
          <p className="mt-1 text-sm text-soft">{text}</p>
        </div>
        <span className="pt-1 font-mono text-xs text-muted">{tag}</span>
      </div>
    </article>
  );
}
