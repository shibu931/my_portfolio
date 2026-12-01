import { allLinks } from '@/data'
import React from 'react'
import ServiceCard from './ui/ServiceCard'
import { RevealGroup, RevealItem, SectionHeading } from './motion/Reveal'

const Services = () => {
    const services = [
        {
            title:'Web Development',
            iconDark:'web-dark.png',
            iconLight:'web-light.png',
        },
        {
            title:'Digital Marketing',
            iconDark:'digital-dark.png',
            iconLight:'digital-light.png',
        },
        {
            title:'App Development',
            iconDark:'app-dark.png',
            iconLight:'app-light.png',
        },
        {
            title:'Video Editing',
            iconDark:'video-dark.png',
            iconLight:'video-light.png',
        },
    ]
  return (
    <div className="panel h-full flex flex-col" id='services'>
    <div className="flex lg:justify-between flex-col gap-1 lg:flex-row lg:items-end">
      <SectionHeading>Services I Offer</SectionHeading>
      <a
        href={allLinks.service.href}
        className="nav-btn self-start lg:self-auto"
      >
        {allLinks.service.label}
      </a>
    </div>
    <RevealGroup className="flex-1 mt-4 sm:mt-5 grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4" stagger={0.08}>
        {
            services.map(({title,iconDark,iconLight})=>(
                <RevealItem key={title} className="h-full">
                  <ServiceCard title={title} iconDark={iconDark} iconLight={iconLight}/>
                </RevealItem>
            ))
        }
    </RevealGroup>
  </div>
  )
}

export default Services