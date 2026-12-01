import {
    css,
    github,
    html,
    javascript,
    mongodb,
    nextjs,
    nodejs,
    react,
    redux,
    tailwindcss,
    typescript,
    aws,
    java,
    springboot,
    mysql,
    wordpress,
    shopify
} from "./public/assets/icons";

// const contactLinks = [
//     {
//         title:'Call Me',
//         href:'tel:+919319115745',
//         className:'bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800',
//         icon:<FaPhone/>,
//         iconStyle:'w-5 rotate-90'
//     },
//     {
//         title:'',
//         href:'',
//         className:'',
//         icon:<FaTelegramPlane/>
//     }
// ]

export const skills = [
    {
        imageUrl: html,
        name: "HTML",
        type: "Frontend",
    },
    {
        imageUrl: css,
        name: "CSS",
        type: "Frontend",
    },
    {
        imageUrl: tailwindcss,
        name: "Tailwind CSS",
        type: "Frontend",
    },
    {
        imageUrl: javascript,
        name: "JavaScript",
        type: "Frontend",
    },
    {
        imageUrl: typescript,
        name: "TypeScript",
        type: "Frontend",
    },
    {
        imageUrl: react,
        name: "React",
        type: "Frontend",
    },
    {
        imageUrl: nextjs,
        name: "Next.js",
        type: "Frontend",
    },
    {
        imageUrl: nodejs,
        name: "Node.js",
        type: "Backend",
    },
    {
        imageUrl: java,
        name: "Java",
        type: "Backend",
    },
    {
        imageUrl: springboot,
        name: "Spring Boot",
        type: "Backend",
    },
    {
        imageUrl: aws,
        name: "AWS",
        type: "Cloud",
    },
    {
        imageUrl: github,
        name: "GitHub",
        type: "Version Control",
    },
    {
        imageUrl: mongodb,
        name: "MongoDB",
        type: "Database",
    },
    {
        imageUrl: mysql,
        name: "MySQL",
        type: "Database",
    },
    {
        imageUrl: wordpress,
        name: "Wordpress",
        type: "Website Builder",
    },
    {
        imageUrl: shopify,
        name: "Shopify",
        type: "Website Builder",
    },

]

export const allLinks ={
    service:{
        label:'See All Services',
        href:'#'
    },
    projects:{
        label:"All Project's",
        href:'#'
    },
    connectLink:{
        label:"Book an Appointment",
        href:'https://calendly.com/shippu-hypexdev'
    }
}

export const projects = [
    {
      title: "PaceShift",
      category: "D2C Storefront",
      description: "Storefront for a performance athleisure brand built for Indian heat, with product drops, colourway selection, a training Protocol and a refer-and-earn flow.",
      image: "projects/paceshift.webp",
      link: "https://paceshift.in/",
      domain: "paceshift.in",
      technologies: ["Next.js", "React", "E-commerce"],
      accent: "227, 13, 30",
      pan: true,
    },
    {
      title: "Leemart",
      category: "Brand & Catalogue",
      description: "Website for an RO, UV and alkaline water purification brand, presenting residential and commercial product ranges with quote and consultation requests.",
      image: "projects/leemart.webp",
      link: "https://www.leemartro.com/",
      domain: "leemartro.com",
      technologies: ["Next.js", "React"],
      accent: "37, 99, 235",
      pan: true,
    },
    {
      title: "The Student Helpline",
      category: "Education Platform",
      description: "Study-abroad and academic services platform covering country and exam guides, writing services, video content and free consultation booking.",
      image: "projects/studenthelpline.webp",
      link: "https://www.thestudenthelpline.com/",
      domain: "thestudenthelpline.com",
      technologies: ["React", "Vite"],
      accent: "99, 102, 241",
      pan: true,
    },
    {
      title: "Café de Mukteshwar",
      category: "Hospitality",
      description: "Website for a café in Mukteshwar, Nainital, with menu, gallery, booking enquiries and WhatsApp chat for guests.",
      image: "projects/cafeinmukteshwar.webp",
      link: "https://www.cafeinmukteshwar.com/",
      domain: "cafeinmukteshwar.com",
      technologies: ["HTML", "CSS", "jQuery"],
      accent: "201, 161, 74",
      pan: false,
    },
    {
      title: "Steroidskaufen",
      category: "E-commerce",
      description: "German-language online shop with a multi-category catalogue, product search, customer reviews and a multilingual storefront.",
      image: "projects/steroidskaufen.webp",
      link: "https://steroidskaufen.com/",
      domain: "steroidskaufen.com",
      technologies: ["PrestaShop", "E-commerce"],
      accent: "184, 144, 47",
      pan: true,
    },
];
