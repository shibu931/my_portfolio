import React from "react";
import { BackgroundGradientAnimation } from "./ui/BackgroundGradientAnimation";
import Image from "next/image";
import { TextGenerateEffect } from "./ui/TextGeneratorEffect";
import {
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaPhone,
  FaRegEnvelope,
  FaTelegramPlane,
  FaWhatsapp,
} from "react-icons/fa";

const ProfileDock = () => {
  return (
    <div className="panel p-4 sticky top-[70px] pb-6 lg:pb-8">
      <div className="group rounded shadow mb-4 border border-white/60 w-full relative h-[280px] dark:border-violet-300/10 overflow-hidden">
        <BackgroundGradientAnimation />
        <div className="absolute w-full h-full flex justify-center p-2 pb-0">
          <Image
            src="/assets/profile.webp"
            width={400}
            height={280}
            priority
            alt="Hypexdev"
            style={{ width: "auto", height: "auto" }}
            className="object-contain object-bottom transition-transform [transition-duration:1.2s] [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] origin-bottom"
          />
        </div>
      </div>
      <div className="ps-1">
        <h1 className="text-[1rem] font-bold uppercase my-3 font-orbitron">
          <TextGenerateEffect words="Hey, I'm Shippu Kumar" />
        </h1>
        <p className="text-base leading-relaxed text-gray-700 dark:text-gray-300/90">
          I&apos;m a passionate <strong className="text-gray-900 dark:text-white">Full-Stack developer</strong> with{" "}
          <strong className="text-gray-900 dark:text-white">15+ technologies</strong> under my belt. I love turning
          creative ideas into real, functional
          <strong className="text-gray-900 dark:text-white"> digital products</strong> that go above and beyond what
          clients expect. Let&apos;s work together and bring your vision to life!
        </p>
      </div>
      <div className="mt-4 ps-1 flex items-center">
        <a href="tel:+919319115745" className="text-white bg-gradient-to-br btn-press from-purple-600 to-blue-600 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-semibold rounded text-base px-3 md:px-3 py-2 xl:px-5 md:py-2.5 text-center me-2 mb-2 inline-flex gap-2 items-center">
            <FaPhone className="w-5 rotate-90" />
            Call
        </a>
        <a target="_blank" rel="noopener noreferrer" href="https://t.me/hypexdev"  title="Telegram" aria-label="Telegram" className="text-white bg-gradient-to-r btn-press from-cyan-600 via-cyan-600 to-cyan-700 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 font-semibold rounded text-base px-3 md:px-3 py-2 xl:px-5 md:py-2.5 text-center me-2 mb-2 inline-flex gap-2 items-center">
            <FaTelegramPlane className="w-5 text-2xl" />
        </a>
        <a target="_blank" rel="noopener noreferrer" href="https://api.whatsapp.com/send?phone=919319115745&text=Hey%2C%0AI%27m%20interested%20in%20your%20services" title="WhatsApp" aria-label="WhatsApp" className="text-white bg-gradient-to-r btn-press from-green-600 via-green-600 to-green-700 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-green-300 dark:focus:ring-green-800 font-semibold rounded text-base px-3 md:px-3 py-2 xl:px-5 md:py-2.5 text-center me-2 mb-2 inline-flex gap-2 items-center">
            <FaWhatsapp className="w-5 text-2xl" />
        </a>
        <a href="mailto:shippu@hypexdev.com" className="text-white bg-gradient-to-r btn-press from-red-500 via-red-600 to-red-700 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-red-300 dark:focus:ring-red-800 font-semibold rounded text-base px-3 md:px-3 py-2 xl:px-5 md:py-2.5 text-center me-2 mb-2 inline-flex gap-2 items-center">
            <FaRegEnvelope className="text-xl" />
            Email
        </a>
      </div>
      <hr className="my-4 border-slate-900/10 dark:border-white/15" />
      <div className="flex space-x-3 justify-center">
        <a target="_blank" rel="noopener noreferrer" aria-label="Github" className="text-2xl text-slate-700 transition-[color,transform] duration-300 ease-out hover:-translate-y-0.5 hover:text-violet-700 active:scale-90 dark:text-slate-300 dark:hover:text-violet-300 p-1" href="https://github.com/shibu931">
          <FaGithub />
        </a>
        <a
          target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-2xl text-slate-700 transition-[color,transform] duration-300 ease-out hover:-translate-y-0.5 hover:text-violet-700 active:scale-90 dark:text-slate-300 dark:hover:text-violet-300 p-1"
          href="https://www.linkedin.com/in/shippukumar931/"
        >
          <FaLinkedin />
        </a>
        <a target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-2xl text-slate-700 transition-[color,transform] duration-300 ease-out hover:-translate-y-0.5 hover:text-violet-700 active:scale-90 dark:text-slate-300 dark:hover:text-violet-300 p-1" href="https://www.instagram.com/its.shibu__/">
          <FaInstagram />
        </a>
      </div>
    </div>
  );
};

export default ProfileDock;
