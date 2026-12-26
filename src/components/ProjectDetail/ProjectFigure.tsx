import Image from "next/image";
import type { Figure, Shot } from "@/data/projects";

function Frame({ shot, priority }: { shot: Shot; priority: boolean }) {
  const isPhone = shot.frame === "phone";
  const image = (
    <Image
      src={shot.src}
      alt={shot.alt}
      width={shot.width}
      height={shot.height}
      priority={priority}
      sizes={isPhone ? "300px" : "(max-width: 1160px) 100vw, 1064px"}
      className="block h-auto w-full"
    />
  );

  if (isPhone) {
    return (
      <div className="w-full max-w-[280px] overflow-hidden rounded-[34px] border-[7px] border-[#0d0b08] bg-[#0d0b08] shadow-[0_24px_48px_-16px_rgba(0,0,0,0.6)]">
        <div className="overflow-hidden rounded-[27px]">{image}</div>
      </div>
    );
  }

  return (
    <div className="w-full overflow-hidden rounded-[10px] bg-[#0d0b08] shadow-[0_24px_48px_-16px_rgba(0,0,0,0.6)]">
      <div className="flex h-8 items-center gap-1.5 px-3" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        {shot.address && (
          <span className="ml-3 truncate font-montserrat text-[12px] text-white/60">
            {shot.address}
          </span>
        )}
      </div>
      {image}
    </div>
  );
}

export default function ProjectFigure({
  figure,
  tone,
  priority = false,
}: {
  figure: Figure;
  tone: string;
  priority?: boolean;
}) {
  const phones = figure.shots[0]?.frame === "phone";

  return (
    <figure className="m-0">
      <div
        className="rounded-[18px] p-3 sm:p-6 lg:p-12"
        style={{ backgroundColor: tone }}
      >
        <div
          className={
            phones
              ? "flex flex-col items-center gap-8 py-3 md:flex-row md:items-start md:justify-center"
              : "flex flex-col gap-6 lg:gap-10"
          }
        >
          {figure.shots.map((shot) => (
            <Frame key={shot.src} shot={shot} priority={priority} />
          ))}
        </div>
      </div>
      <figcaption className="mt-3 font-montserrat text-[14px] leading-relaxed text-[#c9bfa8]">
        {figure.caption}
      </figcaption>
    </figure>
  );
}
