import { Education } from "../types"

export default [
   {
      degree: "National Bachelor's Degree (Licence)",
      fieldOfStudy:
         "Computer Science Technology, Development of Information Systems",
      institution:
         "Higher Institute of Technological Studies of Radès (ISET Radès)",
      institutionUrl: "https://www.isetr.rnu.tn",
      startDate: "2023-09",
      endDate: "2026-07",
      mention: "Highest Honours",
      description:
         "Graduated in July 2026 with the mention Très Bien. My final-year average was 16.10/20, and my final-year project was graded 17.75/20. The program covered software engineering, databases, networking, and service-oriented architecture.",
   },
   {
      degree: "Certificate",
      fieldOfStudy: "Software Development (Accelerated Bootcamp)",
      institution: "Coding Dojo",
      institutionUrl: "https://www.codingdojo.com",
      startDate: "2023-09",
      endDate: "2023-12",
      description:
         "Completed an intensive online software development bootcamp focused on fullstack web technologies, clean code principles, and agile workflows. Gained hands-on experience building real-world apps under tight deadlines.",
      certification: {
         href: "https://app.diplomasafe.com/en-US/diploma/d1202b62c0d64a1d0f78d4c5814d6ed87f1b5e6f5",
         title: "Show credentials",
      },
   },

   {
      degree: "Baccalauréat",
      fieldOfStudy: "Computer Science",
      institution: "Lycée Route De La Plage Soliman",
      startDate: "2019-09",
      endDate: "2023-06",
      mention: "Highest Honours",
      description:
         "Graduated with Highest Honours in Computer Science, with a strong foundation in mathematics, physics, algorithms, and programming.",
   },
] satisfies Array<Education>
