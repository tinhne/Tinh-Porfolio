import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LidarViewer } from "./lidar-viewer";
import { button } from "./primitives";

/** The kind of data Tinh works on in the VinAI program, shown on a street that is entirely made up. */
export function StreetBand() {
  return (
    <section aria-labelledby="street-title" className="border-t border-rule bg-canvas-2/50 py-14 md:py-20">
      <div className="container-x">
        <div className="mb-8 flex flex-col gap-5 md:mb-10 md:flex-row md:items-end md:justify-between">
          <h2 id="street-title" className="heading max-w-[18ch] text-ink">
            The street, as a car sees it.
          </h2>
          <div className="max-w-[44ch]">
            <p className="text-pretty text-[17px] leading-relaxed text-ink-2">
              In the VinAI program I work on data for autonomous driving: finding the objects in clouds like
              this one, and checking that the labels are right.
            </p>
            <Link href="/work/vdrisafe" className={`${button.quiet} -mb-3`}>
              <span className="link-draw">See the case study</span>
              <ArrowRight aria-hidden className="size-4 text-ink-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-ink" />
            </Link>
          </div>
        </div>
        <LidarViewer fig="fig. 02" />
      </div>
    </section>
  );
}
