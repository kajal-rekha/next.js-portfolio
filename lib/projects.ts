export type ProjectCategory = "SaaS" | "eCommerce" | "Full-Stack" | "Chatbot";

export type Project = {
  title: string;
  category: ProjectCategory;
  desc: string;
  highlights: string[];
  tags: string[];
  liveLink: string;
  repoLink?: string;
  frontEndLink?: string;
  backendLink?: string;
  image: string;
  isAI?: boolean;
};

export const ProjectsData: Project[] = [
  {
    title: "Pure Hill Glow",
    category: "eCommerce",
    desc: "Pure Hill Glow is a full-stack e-commerce storefront and bilingual (EN/BN) store management console built for authentic Myanmar, Thailand, and hill-inspired beauty and skincare products. It combines a smooth shopping experience with a real-time analytics dashboard for revenue tracking, order status workflows, low-stock alerts, and full catalog CMS.",
    highlights: [
      "Bilingual (EN/BN) Store Console with revenue & order analytics",
      "Real-time order status management & low-stock watchlist",
      "Full CMS for products, categories, banners, reviews & customers",
    ],
    tags: [
      "Next.js",
      "Redux",
      "Redux Persist",
      "MongoDB",
      "Tailwind CSS",
      "SWR",
      "Framer Motion",
      "SwiperJS",
      "Axios",
      "Lenis",
      "AOS",
      "clsx",
    ],
    liveLink: "https://purehillglow.vercel.app",
    repoLink: "https://github.com/kajal-rekha/purehillglow",
    image: "/images/purehillglow-dashboard.jpg",
  },
  {
    title: "Subnivo",
    category: "SaaS",
    desc: "Subnivo is a full-stack subscription management SaaS platform built with Next.js, React, MongoDB, and Stripe. It allows users to explore subscription plans, make secure payments, and manage their subscriptions from a personal dashboard. Admins can manage users, plans, subscriptions, payments, and platform activity from an admin dashboard.",
    highlights: [
      "Subscription plan browsing & lifecycle",
      "Stripe secure payment processing",
      "Personal & Admin management dashboards",
    ],
    tags: [
      "Next.js",
      "React",
      "Stripe",
      "Redux",
      "Redux Persist",
      "MongoDB",
      "Tailwind CSS",
    ],
    liveLink: "https://subnivo.vercel.app/",
    repoLink: "https://github.com/kajal-rekha/subnivo",
    image:
      "https://res.cloudinary.com/dh0ado2ir/image/upload/v1791170796/adnin-das_iukbao.png",
  },
  {
    title: "Luminex Lux - An Online Jewelry Shop",
    category: "eCommerce",
    desc: "Luminex Lux is an online jewelry shop. Seamlessly navigate through detailed product pages, secure user authentication, and a smooth shopping cart. Powered by Next.js, TypeScript, Redux, Redux Persist, SwiperJS, SWR, clsx, Lenis, and more.",
    highlights: [
      "Detailed jewelry product pages",
      "Secure user authentication",
      "Persistent shopping cart with Redux",
    ],
    tags: [
      "Next.js",
      "TypeScript",
      "Redux",
      "Redux Persist",
      "MongoDB",
      "Tailwind CSS",
      "Framer Motion",
      "SWR",
      "SwiperJS",
      "Axios",
      "Lenis",
      "AOS",
      "clsx",
    ],
    liveLink: "https://luminex-lux.vercel.app",
    frontEndLink: "https://github.com/kajal-rekha/luminex-client",
    backendLink: "https://github.com/kajal-rekha/luminex-server",
    image:
      "https://res.cloudinary.com/dh0ado2ir/image/upload/c_crop,g_north,w_1366,h_885,y_140/v1793270852/luminex3_odgxql.png",
  },
  {
    title: "Cordemy - An Online Learning Platform",
    category: "Full-Stack",
    desc: "Cordemy is an innovative online learning platform that provides a unique and immersive educational experience. It leverages a powerful tech stack, including Next.js, React, Prisma, Stripe, NextAuth, Tailwind CSS, clsx, and Axios, to deliver a feature-rich platform for learners and instructors.",
    highlights: [
      "Learner & instructor course workflows",
      "NextAuth authentication & Prisma ORM",
      "Stripe checkout integration",
    ],
    tags: [
      "Next.js",
      "Prisma",
      "Stripe",
      "NextAuth",
      "MongoDB",
      "Tailwind CSS",
      "Axios",
      "Context API",
    ],
    liveLink: "https://cordemy-theta.vercel.app",
    repoLink: "https://github.com/kajal-rekha/cordemy",
    image:
      "https://res.cloudinary.com/dh0ado2ir/image/upload/v1793271049/cordemy_iqyppb.png",
  },
  {
    title: "Celestia - Chat Assistant",
    category: "Chatbot",
    desc: "Celestia is a responsive knowledge-based chat assistant designed for interactive conversations. It uses string-similarity matching for predefined responses, integrates RESTful backend APIs with MongoDB for data management, and includes user authentication alongside administrative content management.",
    highlights: [
      "Responsive chat UI for knowledge-based conversations",
      "Predefined response matching with string-similarity",
      "User authentication & admin content management",
    ],
    tags: [
      "React.js",
      "Node.js",
      "Express",
      "MongoDB",
      "string-similarity",
      "Tailwind CSS",
    ],
    liveLink: "https://celestia-fawn.vercel.app",
    frontEndLink: "https://github.com/kajal-rekha/celestia-client",
    backendLink: "https://github.com/kajal-rekha/celestia-server",
    image:
      "https://res.cloudinary.com/dh0ado2ir/image/upload/v1792685854/celestia_wnw2es.png",
  },
  {
    title: "Tech Alpha - An Ecommerce Website",
    category: "eCommerce",
    desc: "Tech Alpha is an e-commerce project built using React, Redux, and Tailwind CSS. It is a modern, fast, and responsive web application designed for an optimal shopping experience, using Redux Toolkit for state management and Tailwind CSS for styling.",
    highlights: [
      "Redux Toolkit & Thunk state management",
      "Fast responsive product storefront",
      "Dedicated REST backend API",
    ],
    tags: [
      "React",
      "Redux",
      "Redux Thunk",
      "Redux Toolkit",
      "Axios",
      "Tailwind CSS",
    ],
    liveLink: "https://tech-alpha-ecommerce.netlify.app/",
    frontEndLink: "https://github.com/kajal-rekha/tech-alpha",
    backendLink: "https://github.com/kajal-rekha/tech-alpha-server",
    image:
      "https://res.cloudinary.com/dh0ado2ir/image/upload/v1677934825/Screenshot_36_efvmrv.png",
  },
  {
    title: "Aero Tix - Flight Booking App",
    category: "Full-Stack",
    desc: "Aero Tix is a modern flight booking application designed to make trip planning simple, fast, and visually polished. Users can explore destinations, compare options, and complete bookings through a clean, responsive interface tailored for a smooth travel experience.",
    highlights: [
      "Destination search & flight comparison",
      "Stripe-powered booking checkout",
      "Full-stack Next.js & TypeScript",
    ],
    tags: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "React",
      "Stripe",
      "MongoDB",
      "Axios",
    ],
    liveLink: "https://aero-tix.vercel.app/",
    repoLink: "https://github.com/kajal-rekha/aero-tix",
    image:
      "https://res.cloudinary.com/dh0ado2ir/image/upload/v1792687136/aero-tix_xqofwv.png",
  },
];
