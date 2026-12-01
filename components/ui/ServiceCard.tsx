"use client";
import React from "react";
import Image from "next/image";

interface Service {
  title: string;
  iconDark: string;
  iconLight: string;
}

const ServiceCard: React.FC<Service> = ({ title, iconDark, iconLight }) => {
  return (
    <div className="group relative flex h-full w-full flex-col justify-center overflow-hidden rounded-md border border-[#cacaca] bg-[linear-gradient(110deg,#f0f0f0_0.6%,#e0e0e0)] p-4 transition-[transform,box-shadow,border-color] duration-500 ease-out hover:-translate-y-1 hover:border-violet-400/60 hover:shadow-[0_14px_30px_-16px_rgba(109,40,217,0.5)] dark:border-slate-900/50 dark:bg-[linear-gradient(110deg,#0f172a60,#0f172a)] dark:hover:border-violet-400/30">
      {/* violet wash that rises from the bottom on hover */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 translate-y-full bg-gradient-to-t from-violet-500/15 via-violet-500/5 to-transparent transition-transform duration-700 ease-out group-hover:translate-y-0 dark:from-violet-400/15"
      />
      <div className="relative flex justify-center p-4">
        <div className="transition-transform duration-500 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] group-hover:-translate-y-1 group-hover:scale-110">
          <Image
            src={"/assets/icons/" + iconLight}
            width={256}
            height={256}
            className="dark:hidden w-[40px] sm:w-[60px] h-[40px] sm:h-[60px] opacity-90"
            alt=""
          />
          <Image
            src={"/assets/icons/" + iconDark}
            width={256}
            height={256}
            className="hidden dark:block w-[40px] sm:w-[60px] h-[40px] sm:h-[60px] opacity-90"
            alt=""
          />
        </div>
      </div>
      <h3 className="relative mt-3 text-center text-sm font-medium text-slate-800 transition-colors duration-300 group-hover:text-violet-800 dark:text-[#eaeaea] dark:group-hover:text-white sm:text-lg">
        {title}
      </h3>
    </div>
  );
};

export default ServiceCard;
