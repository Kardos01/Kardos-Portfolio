export const personalInfo = {
  name: "Kardos Abdalla Ahmed",
  shortName: "Kardos",
  role: "Software Engineer & IT Officer",
  email: "hello@kardosahmed.dev",
  phone: "+964 770 544 5727",
  location: "Sulaymaniyah, Kurdistan Region of Iraq",
  availability: "Available for new opportunities",
  /** File in /public */
  resumeFile: "KardosAhmed.pdf",
  heroDescription:
    "I design, build and run production systems — e-commerce platforms, internal business tools and Microsoft-integrated solutions — with Next.js, React, Spring Boot, NestJS and PostgreSQL.",
  typingTitles: [
    "Software Engineer",
    "Full-Stack Developer",
    "Problem Solver",
    "IT Officer",
    "Microsoft Integrator",
  ],
};

export const resumeUrl = `${import.meta.env.BASE_URL}${personalInfo.resumeFile}`;
