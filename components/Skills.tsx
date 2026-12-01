import React from "react";
import {skills} from '../data.js'
import Image from "next/image";
import { RevealGroup, RevealItem, SectionHeading } from "./motion/Reveal";

const Skills = () => {
  return (
    <div id="skills">
      <SectionHeading>My Skills</SectionHeading>
      <div className="mt-8 sm:mt-10">
      <RevealGroup className="flex flex-wrap gap-12" stagger={0.04}>
          {skills.map((skill) => (
            <RevealItem key={skill.name}>
            <div className='block-container w-[4.25rem] h-[4.25rem]'>
              <div className="btn-back shadow-btn-back-light dark:shadow-btn-back-dark rounded-xl" />
              <div title={skill.name+" - "+skill.type}  className='btn-front dark:bg-slate-950/25 rounded-xl flex flex-col justify-center items-center'>
                {/* {skill.imageUrl.src} */}
                <Image src={skill.imageUrl.src} width={60} height={60} alt={skill.name} className='w-1/2 h-1/2 object-contain' />
                <span className="text-xs line-clamp-1 mt-1 text-gray-700 dark:text-gray-300">{skill.name}</span>
              </div>
            </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </div>
  );
};

export default Skills;
