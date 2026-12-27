export const personal = {
    name: "Sanjana More",
    shortName: "Sanjana",
    headline: "Developer | AI Enthusiast | Creative Technologist",
    role: "Third-year Computer Science Engineering (Data Science) student",
    intro:
        "I am a third-year Computer Science Engineering (Data Science) student passionate about software development, web technologies and artificial intelligence. I enjoy building practical applications, exploring emerging technologies and creating digital experiences that solve real-world problems.",
    email: "your-email@example.com", // TODO: replace with your real email
    location: "India", // TODO: confirm
    socials: [
        {
            label: "GitHub",
            href: "https://github.com/your-username", // TODO: replace
        },
        {
            label: "LinkedIn",
            href: "https://linkedin.com/in/your-username", // TODO: replace
        },
    ],
    resumeUrl: "/resume/Sanjana-More-Resume.pdf",
} as const;

export const navLinks = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "experience", label: "Experience" },
    { id: "achievements", label: "Achievements" },
    { id: "contact", label: "Contact" },
] as const;