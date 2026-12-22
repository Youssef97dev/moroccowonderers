import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[75vh] items-center justify-center bg-[#FAF9F6] px-6 pt-28 pb-20 text-center">
      <div className="max-w-lg">
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#6B6661]">
          404 · Trail Not Found
        </p>
        <h1 className="mt-4 font-serif text-4xl sm:text-5xl text-[#181818]">
          This mountain path leads elsewhere.
        </h1>
        <p className="mt-4 text-sm sm:text-base text-[#6B6661] font-light">
          Return to our curated collection of thirteen High Atlas expeditions
          and day escapes departing from Marrakech.
        </p>
        <div className="mt-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-[#181818] px-7 py-3.5 text-sm font-medium text-[#FAF9F6] hover:bg-[#2C2A29] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
            Return Home
          </Link>
        </div>
      </div>
    </section>
  );
}
