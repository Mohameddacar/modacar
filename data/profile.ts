const START_YEAR = 2022;
const currentYear = new Date().getFullYear();
const dynamicExperience = `${Math.max(3, currentYear - START_YEAR)}+ Years`;

export const profile = {
  name: "Mohamed Dacar",
  role: "Software Engineer & Applied AI Builder",
  location: "Mogadishu, Somalia",
  email: "mohameddacarmohumed@gmail.com",
  phone: "+252614293433",
  whatsapp: "https://wa.me/252614293433",
  youtube: "https://www.youtube.com/@mohameddacar0?sub_confirmation=1",
  facebook: "https://www.facebook.com/mohameddacar.mohumed",
  tiktok: "https://www.tiktok.com/@engdacar0",
  telegram: "https://t.me/dacarcreatives",
  github: "https://github.com/Mohameddacar",
  linkedin: "https://www.linkedin.com/in/mohamed-dacar-48987b190/",
  shortBio:
    "I transform operational problems, data and emerging AI technologies into useful digital products—while making complex technology easier to understand.",
  fullBio:
    "I am Mohamed Dacar, a Computer Science graduate (BSc in CS & IT), software developer and applied AI builder based in Mogadishu. My journey combines university education, structured software training, internships, professional technology roles and independent product development. I learn continuously, but I measure progress through what I can build, explain and improve.",
  principles: [
    "Build for a real user and problem.",
    "Make complex systems understandable.",
    "Use AI responsibly and practically.",
    "Connect learning to visible proof.",
  ],
  roles: [
    "Software Engineer",
    "Applied AI Engineer",
    "Data Analyst",
    "Full-Stack Developer",
    "Content Creator",
  ],
  stats: {
    experience: dynamicExperience,
    projects: "5 Featured",
    languages: "Somali + English",
  },
};
