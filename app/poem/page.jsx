"use client";

import Navbar from "@/components/common/HomeNavbar";
import CursorClient from "@/components/cursor";
import React from "react";

const ContourArt = () => {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 490 320"
      fill="none"
      className="pointer-events-none absolute right-0 bottom-0 hidden w-[49%] max-w-[570px] text-border-strong md:block"
    >
      <g stroke="currentColor" strokeWidth="0.85">
        {Array.from({ length: 22 }, (_, i) => (
          <path
            key={i}
            transform={`translate(${i * 1.85} ${i * 2.25})`}
            d={`M ${58 + i * 3} ${320 - i * 2}
              C ${35 + i * 6} ${258 - i * 3}, ${114 + i * 3} ${220 - i * 5}, ${202 + i * 4} ${209 - i * 5}
              S ${231 + i * 6} ${78 - i * 2}, ${325 + i * 3} ${50 - i * 2}
              S ${450 + i * 3} ${103 - i * 2}, 505 ${90 - i * 5}`}
          />
        ))}
      </g>
    </svg>
  );
};

const Page = () => {
  return (
    <>
      <CursorClient cursor="cursor-element" />
      <div
        id="cursor-element"
        className="w-62.5 h-62.5 rounded-[50%] z-[-1] fixed bg-radial from-gray-400 from-0% via-gray-600 via-40% to-gray-800 to-80% to-transparent-100% opacity-0"
      ></div>
      <Navbar />
      <div className="z-0 backdrop-blur-3xl min-h-dvh h-full">
        {/* poem header starts here */}
        <div className="h-max pt-45 max-w-350 mx-auto px-6">
          <header className="relative isolate overflow-hidden border-b border-border-strong pb-9 sm:pb-12">
            <ContourArt />
            <div className="relative">
              <p className="mb-5 flex items-center gap-3 font-mono text-sm tracking-[0.2em] text-text-secondary uppercase">
                <span
                  aria-hidden="true"
                  className="size-1.5 shrink-0 rounded-full bg-accent-primary"
                />
                The writing archive
              </p>
              <h1 className="text-[clamp(3.625rem,12vw,9rem)] leading-[0.9] font-bold tracking-tighter uppercase">
                Poems
                <span aria-hidden="true" className="text-text-secondary">
                  .
                </span>
              </h1>
              <p className="mt-5 max-w-sm text-base leading-relaxed text-text-secondary sm:text-lg">
                Verses on memory, home, and the things we notice when we slow
                down.
              </p>
            </div>
          </header>
        </div>
        {/* main section starts here */}
        <div className="h-max pt-45 max-w-350 mx-auto px-6"></div>
      </div>
    </>
  );
};

export default Page;
