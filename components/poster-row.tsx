"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

/** Horizontal, snap-scrolling row with arrow buttons. Works with mouse, touch, trackpad and keyboard (Tab through the cards). */
export function PosterRow({ title, id, children }: { title: string; id: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const scroll = (dir: number) => {
    const el = ref.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: "smooth" });
  };
  return (
    <div className="group/row relative">
      <h3 id={id} className="mb-3 px-4 text-xl font-bold text-white sm:px-6 sm:text-2xl lg:px-10">
        {title}
      </h3>
      <div className="relative">
        <button
          type="button"
          onClick={() => scroll(-1)}
          aria-label={`Scroll ${title} left`}
          className="absolute inset-y-0 left-0 z-20 hidden w-10 items-center justify-center bg-black/50 text-white opacity-0 transition group-hover/row:opacity-100 focus-visible:opacity-100 sm:flex lg:w-12"
        >
          <ChevronLeft className="h-8 w-8" aria-hidden />
        </button>
        <div
          ref={ref}
          role="list"
          aria-labelledby={id}
          className="row-scroll relative flex gap-3 overflow-x-auto px-4 pb-6 pt-2 sm:px-6 lg:px-10"
        >
          {children}
        </div>
        <button
          type="button"
          onClick={() => scroll(1)}
          aria-label={`Scroll ${title} right`}
          className="absolute inset-y-0 right-0 z-20 hidden w-10 items-center justify-center bg-black/50 text-white opacity-0 transition group-hover/row:opacity-100 focus-visible:opacity-100 sm:flex lg:w-12"
        >
          <ChevronRight className="h-8 w-8" aria-hidden />
        </button>
      </div>
    </div>
  );
}
