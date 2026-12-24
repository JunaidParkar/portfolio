"use client";

import Navbar from "@/components/common/HomeNavbar";
import CursorClient from "@/components/cursor";
import { Search, X } from "lucide-react";
import React, { useState } from "react";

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
  const [searchText, setSearchText] = useState("");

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
        <div className="h-max pt-20 max-w-350 mx-auto">
          <div className="w-full h-max flex justify-start items-start flex-col 850:flex-row 850:justify-evenly 850:items-center gap-6 px-6">
            <div className="w-full 850:w-[50%] h-full">
              <h1 className="text-text-primary text-2xl sm:text-3xl font-bold tracking-tight">
                The Collections
              </h1>
              <p className="text-text-secondary text-md font-medium tracking-tight">
                Showing 1-10 out of 40 poems
              </p>
            </div>
            <div className="w-full 850:w-[50%] h-full flex justify-start 850:justify-end">
              <div className="w-full 850:w-auto flex gap-[10px] items-center bg-card border-[1px] border-border 450:h-[50px] px-[15px] 450:px-[20px] py-[10px] rounded-[40px]">
                <input
                  type="text"
                  name="search"
                  id="search"
                  placeholder="Search poems..."
                  value={searchText ?? ""}
                  onChange={(e) => setSearchText(e.target.value)}
                  className="h-[20px] 450:h-[25px] text-[15px] 450:text-[20px] tracking-tight outline-0 w-full 450:w-[300px]"
                />
                <Search size={20} />
                <X
                  size={20}
                  onClick={() => setSearchText("")}
                  className={`${searchText ? "block" : "hidden"} cursor-pointer`}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Page;
