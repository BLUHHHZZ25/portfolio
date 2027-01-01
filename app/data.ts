import { images } from "@/public/images"

export const portfolioData = {
  name: "Roger Moore A. Sangol",
  shortName: "Roger Sangol",
  title: "Full-Stack Developer",
  tagline: "React Native, Next.js, and cloud-based microservices",
  location: "Bagong Silang, Caloocan City, Philippines",
  timeZone: "Asia/Manila",
  // Date of the last real content change. Search engines read it from the sitemap
  // and structured data, so update it when you edit this file.
  updatedAt: "2027-01-01",
  seo: {
    siteName: "Roger Moore Sangol",
    title: "Roger Moore Sangol – Full-Stack Developer in the Philippines",
    description:
      "Full-Stack Developer in Caloocan City, Philippines, building React Native apps, Next.js websites and FastAPI backends. Open to full-time and freelance work.",
  },
  email: "rogermooresangol@gmail.com",
  phone: "+639935171690",
  calendly: "https://calendly.com/rogermooresangol",
  resume: "https://fmblbxbwvaemmzhuiwou.supabase.co/storage/v1/object/public/portfolio/roger_2026.pdf",
  social: {
    github:    "https://github.com/BLUHHHZZ25",
    linkedin:  "https://www.linkedin.com/in/roger-moore-sangol-885520275/",
    facebook:  "https://www.facebook.com/roger.sangol/",
    instagram: "https://www.instagram.com/_murrzzz/",
  },
  bio: "Full-Stack Developer specializing in React Native, Next.js, and cloud-based microservices. I create scalable, high-performance mobile and web applications with a strong focus on user experience and practical solutions. I also build websites using WordPress, Elementor, and other modern website builders.",

  experience: [
    {
      company: "RapidooPH Inc.",
      role: "Full-Stack Developer Specialist",
      period: "Dec 2023 – Present",
      highlights: [
        "Developed and maintained React Native apps for rider and booker platforms using TypeScript, Redux, and WatermelonDB.",
        "Designed a closed-loop in-app wallet system enabling seamless in-app payments.",
        "Integrated UnionBank APIs and PayMongo for wallet cash-in and cash-out transactions.",
        "Implemented real-time rider tracking and route polylines via Google Maps & Directions API.",
        "Built and maintained backend microservices using FastAPI and Python.",
        "Deployed services on AWS (EC2 + S3) for performance and scalability.",
        "Managed Android APK and iOS build configurations for React Native apps.",
        "Wrote unit tests using Jest to ensure code quality.",
      ],
    },
    {
      company: "Freelance",
      role: "WordPress & Next.js Developer",
      period: "Jan 2024 – Present",
      highlights: [
        "Built and maintained WordPress websites with Elementor — optimized for performance and responsiveness.",
        "Implemented on-page SEO across all projects to improve search visibility.",
        "Developed eCommerce and business websites for PH and international clients.",
        "Created websites using Duda and Webflow platforms.",
        "Built custom web applications using Next.js and Express.js.",
        "Designed and managed PostgreSQL and MySQL databases for scalable solutions.",
      ],
    },
  ],

  education: [
    {
      school: "University of Caloocan City",
      degree: "Bachelor of Science in Computer Science",
      period: "Aug 2019 – June 2023",
    },
    {
      school: "Bestlink College of the Philippines",
      degree: "Information Communication Technology – Major in Programming",
      period: "June 2017 – May 2019",
    },
  ],

  projects: [
    {
      title: "RapidooPH Rider & Booker App",
      description:
        "A full-featured ride-hailing platform with real-time rider tracking, route polylines via Google Maps, and a closed-loop in-app wallet supporting UnionBank and PayMongo cash-in/out transactions.",
      image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&q=80",
      imageAlt: "Hand holding a phone that is running a mobile app",
      stack: ["React Native", "TypeScript", "Redux", "FastAPI", "AWS", "PostgreSQL"],
      link: "https://play.google.com/store/apps/details?id=com.rapidoo_riderapp.production",
    },
    {
      title: "Tala Notes",
      description:
        "A workspace for notes, plans and databases, alone or with a team. People edit the same page together and see each other's cursors live, and one set of rows can be viewed eight ways, including board, table, calendar and timeline.",
      image: images.projects.talaNotes,
      imageAlt: "Tala Notes page with a launch checklist and a teammate's cursor in the text",
      stack: ["Next.js", "TypeScript", "Supabase", "Yjs", "TailwindCSS"],
      link: "#",
    },
    {
      title: "Sukli Budget Tracker",
      description:
        "A budget tracker that shows what you earned, what you spent and what you spent it on, by day, week and month. Type an entry like a text message, such as “grab 180 yesterday”, and it works out the category and date. Works offline, with or without an account.",
      image: images.projects.sukli,
      imageAlt: "Sukli on a laptop and a phone, showing monthly spending with sample data",
      stack: ["React", "TypeScript", "Vite", "PostgreSQL", "Better Auth"],
      link: "https://sukli-brown.vercel.app",
    },
    {
      title: "Mini World Shooter",
      description:
        "A 4 against 4 first-person shooter that runs in the browser, on a laptop or a phone. It has online matches, private lobbies, bots, eight maps and a co-op story mode for up to four players.",
      image: images.projects.miniWorld,
      imageAlt: "First-person view of a match in a desert town with three enemy soldiers",
      stack: ["Next.js", "TypeScript", "Three.js", "Socket.IO"],
      link: "https://mini-world-shooter.onrender.com",
    },
    {
      title: "JIOMTC Attendance System",
      description:
        "Attendance and membership management for a church. Members check in by scanning a QR code at the door, and leaders manage services, groups and house churches, with each role seeing only what it should.",
      image: images.projects.jiomtcAttendance,
      imageAlt: "Sign-in page of the JIOMTC attendance system",
      stack: ["Next.js", "TypeScript", "Supabase", "TailwindCSS", "TanStack Query"],
      link: "https://attendance.jiomtc.online",
    },
    {
      title: "Agents Virtual Office",
      description:
        "A live 3D office that shows what Claude Code agents are doing. Each session gets a character at a desk, and helpers walk in and sit down when work is handed to them. Comes with 33 customizable characters and 12 themes.",
      image: images.projects.agentsVirtualOffice,
      imageAlt: "Isometric 3D office with characters working at desks and an activity list",
      stack: ["React", "TypeScript", "Three.js", "Node.js", "Vite"],
      link: "#",
    },
    {
      title: "Chords Book",
      description:
        "Chord sheets for guitar, ukulele and piano that you can transpose, simplify, autoscroll and listen to. Players can write their own sheets, keep them private, or import them from ChordPro files.",
      image: images.projects.chordsBook,
      imageAlt: "Chord sheet in Chords Book for a demo song",
      stack: ["Next.js", "TypeScript", "Supabase", "TailwindCSS"],
      link: "#",
    },
    {
      title: "Juan Cafe Point of Sale",
      description:
        "Built a cloud-based Point-of-Sale (POS) system for a milk tea and coffee shop in the Philippines using Next.js, PostgreSQL, Tailwind CSS, and Supabase. The system streamlines order management, inventory tracking, and sales reporting, improving operational efficiency.",
      image: images.projects.juanCafe,
      imageAlt: "Home page of the Juan's Cafe point-of-sale web app",
      stack: ["PostgreSQL", "Tailwind CSS", "Supabase", "Vercel", "Next.js"],
      link: "https://cafe.murrzzz.xyz",
    },
    {
      title: "Portfolio Website",
      description:
        "This portfolio — built with Next.js 16 App Router, React 19, TailwindCSS v4, and GSAP. Features dark/light theming, a live GitHub contribution graph, and a responsive layout optimized for all screen sizes.",
      image: images.projects.portfolio,
      imageAlt: "Roger Moore Sangol's portfolio, with a profile sidebar beside a README-style page",
      stack: ["Next.js", "TypeScript", "TailwindCSS", "GSAP"],
      link: "https://www.murrzzz.xyz",
    },
    {
      title: "Ace Tech Electronics",
      description:
        "Developed a fully responsive business website using WordPress and Elementor for a local company in the Philippines. The site allows customers to easily book services and inquire about products for sale, helping the business streamline customer interactions and increase engagement.",
      stack: ["Wordpress", "Elementor", "CSS", "HTML"],
      link: "https://upsavr.ph/",
    },
    {
      title: "eCommerce & Business Websites",
      description:
        "Custom eCommerce and business sites built for PH and international clients using Next.js, WordPress, and Webflow — with on-page SEO, performance optimization, and full responsiveness.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
      imageAlt: "Laptop showing a website analytics dashboard",
      stack: ["Next.js", "WordPress", "TailwindCSS", "MySQL", "Webflow"],
      link: "#",
    },
  ],

  skills: {
    Languages: ["JavaScript", "TypeScript", "Python", "PHP"],
    Frontend: ["React", "React Native", "Next.js", "HTML5", "CSS", "TailwindCSS", "Bootstrap", "jQuery"],
    Backend: ["Node.js", "Express.js", "FastAPI"],
    Databases: ["PostgreSQL", "MySQL", "WatermelonDB", "Supabase", "Firebase"],
    "Tools & Cloud": ["AWS (EC2, S3)", "Jest", "Redux", "Zustand", "JWT", "Cloudflare", "Hostinger"],
    "CMS & Builders": ["WordPress", "Elementor", "Duda", "Webflow", "Wix"],
  },
}
