import { links } from "@/config";

export const navItems = [
  { name: "About", link: "#about" },
  { name: "Projects", link: "#projects" },
  { name: "Achievements", link: "#testimonials" },
  { name: "Contact", link: "#contact" },
] as const;

export const gridItems = [
  {
    id: 1,
    title: "I prioritize clean architecture and scalable backend solutions",
    description: "",
    className: "lg:col-span-3 md:col-span-6 md:row-span-4 lg:min-h-[60vh]",
    imgClassName: "w-full h-full",
    titleClassName: "justify-end",
    img: "/b1.svg",
    spareImg: "",
  },
  {
    id: 2,
    title: "I'm flexible with remote collaboration and time zones",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "",
    spareImg: "",
  },
  {
    id: 3,
    title: "My tech stack",
    description: "I constantly try to improve",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-center",
    img: "",
    spareImg: "",
  },
  {
    id: 4,
    title: "Java enthusiast with a passion for backend systems and clean code.",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "/grid.svg",
    spareImg: "/b4.svg",
  },
  {
    id: 5,
    title: "Currently building an AI-powered learning platform — CodeDeck",
    description: "The Inside Scoop",
    className: "md:col-span-3 md:row-span-2",
    imgClassName: "absolute right-0 bottom-0 md:w-96 w-60",
    titleClassName: "justify-center md:justify-start lg:justify-center",
    img: "/b5.svg",
    spareImg: "/grid.svg",
  },
  {
    id: 6,
    title: "Do you want to start a project together?",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-center md:max-w-full max-w-60 text-center",
    img: "",
    spareImg: "",
  },
] as const;

export const projects = [
  {
    id: 1,
    // TODO: Replace "/p1.svg" with your Collision Prediction project screenshot once available.
    // Suggested path: "/p1.png" — place it in the public/ folder and update this value.
    title: "Collision Prediction & Prevention System",
    des: "A real-time system that predicts vehicle collisions using trajectory analysis and Time-to-Collision (TTC) algorithms. Achieved ~25% improvement in prediction efficiency. Selected as an ISRO Smart India Hackathon 2025 National Finalist.",
    img: "/p1.svg",
    iconLists: ["/re.svg", "/tail.svg", "/ts.svg"],
    // Project is not publicly available yet. Both buttons are intentionally hidden.
    // Re-enable by adding: liveDemo: "https://..." and githubRepo: "https://github.com/..."
    liveDemo: undefined,
    githubRepo: undefined,
  },
  {
    id: 2,
    title: "CodeDeck — AI Powered Learning Platform",
    des: "Full-stack platform for DSA practice, aptitude training, and company-wise coding prep. Integrates AI-based hint generation and adaptive learning using Computer Vision. Optimized backend queries to under 20ms response time.",
    img: "/p2.png",
    iconLists: ["/re.svg", "/tail.svg", "/ts.svg", "/next.svg", "/c.svg"],
    liveDemo: "https://codedeck-jade.vercel.app",
    githubRepo: "https://github.com/CodewithMalhar/Codedeck",
  },
  {
    id: 3,
    title: "Notes Hub — Cloud Note-Taking App",
    des: "Cloud-based note-taking app built with React.js and Firebase. Features secure authentication, real-time CRUD via Firestore, and a fully responsive UI. Deployed on Vercel with a focus on performance and data security.",
    img: "/p3.png",
    iconLists: ["/re.svg", "/tail.svg", "/ts.svg", "/three.svg", "/c.svg"],
    liveDemo: "https://noteshub-nine.vercel.app",
    githubRepo: "https://github.com/CodewithMalhar/noteshub",
  },
] as const;

export const achievements = [
  {
    quote:
      "Selected among the Top 4 teams out of 80 teams. Built an AI-powered Collision Prediction and Prevention System that reached the national final and was evaluated by ISRO experts.",
    name: "Smart India Hackathon 2025 Finalist",
    title: "Top 4 of 80 Teams · ISRO Problem Statement",
    initials: "SIH",
  },
  {
    quote:
      "Ranked among the Top 15 teams out of 250 participating teams for an innovative software engineering project presented at Sanjay Ghodawat College, Kolhapur.",
    name: "MSBTE State Level Project Competition Finalist",
    title: "Top 15 of 250 Teams · Sanjay Ghodawat College, Kolhapur",
    initials: "MSBTE",
  },
  {
    quote:
      "Finished among the Top 10 teams out of 70 participating teams in a national-level hackathon organized by DYPCET. Demonstrated strong problem-solving and rapid prototyping skills.",
    name: "Great Ninja Hack 2025 Finalist",
    title: "Top 10 of 70 Teams · DYPCET",
    initials: "GNH",
  },
  {
    quote:
      "Earned Oracle Cloud Infrastructure Foundations Associate and Oracle AI Vector Search Professional certifications, strengthening expertise in cloud technologies and modern AI-powered databases.",
    name: "Oracle Certified Professional",
    title: "OCI Foundations Associate · Oracle AI Vector Search Professional",
    initials: "OCI",
  },
] as const;

// Keep testimonials as alias pointing to achievements for backward compat with InfiniteMovingCards
export const testimonials = achievements;

export const companies = [
  {
    id: 1,
    name: "cloudinary",
    img: "/cloud.svg",
    nameImg: "/cloudName.svg",
  },
  {
    id: 2,
    name: "appwrite",
    img: "/app.svg",
    nameImg: "/appName.svg",
  },
  {
    id: 3,
    name: "HOSTINGER",
    img: "/host.svg",
    nameImg: "/hostName.svg",
  },
  {
    id: 4,
    name: "stream",
    img: "/s.svg",
    nameImg: "/streamName.svg",
  },
  {
    id: 5,
    name: "docker.",
    img: "/dock.svg",
    nameImg: "/dockerName.svg",
  },
] as const;

export const workExperience = [
  {
    id: 1,
    title: "Java Full Stack Trainee — QSpiders",
    desc: "Training in Core Java, JDBC, SQL, Servlets, and Spring Boot. Built backend apps using Java + Oracle SQL and applied OOP principles for maintainable code.",
    className: "md:col-span-2",
    thumbnail: "/exp1.svg",
  },
  {
    id: 2,
    title: "Software Development Intern — Malleable Software Pvt. Ltd.",
    desc: "Developed an Advanced Library Management System in Java. Implemented authentication, file handling modules, and reusable architecture using OOP principles.",
    className: "md:col-span-2",
    thumbnail: "/exp2.svg",
  },
  {
    id: 3,
    title: "SIH 2025 Finalist — Collision Prediction System",
    desc: "Selected as ISRO Smart India Hackathon 2025 Finalist. Built a real-time collision prediction system — top 4 out of 80 teams.",
    className: "md:col-span-2",
    thumbnail: "/exp3.svg",
  },
  {
    id: 4,
    title: "MSBTE State Level Finalist — CodeDeck Platform",
    desc: "AI-powered learning platform reached State Level Project Competition Finals — top 15 out of 250 teams. Built AI hint generation and adaptive learning backend.",
    className: "md:col-span-2",
    thumbnail: "/exp4.svg",
  },
] as const;

export const socialMedia = [
  {
    name: "GitHub",
    img: "/git.svg",
    link: "https://github.com/CodewithMalhar",
  },
  {
    name: "LinkedIn",
    img: "/link.svg",
    link: "https://www.linkedin.com/in/malhar-kulkarni",
  },
] as const;

export const techStack = {
  stack1: ["Java", "Spring Boot", "REST APIs"],
  stack2: ["SQL", "Python", "React.js"],
} as const;
