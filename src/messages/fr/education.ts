import { Education } from "../types"

export default [
   {
      degree: "Licence Nationale",
      fieldOfStudy:
         "Technologies de l'informatique, parcours Développement des Systèmes d'Information (DSI)",
      institution:
         "Institut Supérieur des Études Technologiques de Radès (ISET Radès)",
      institutionUrl: "https://www.isetr.rnu.tn",
      startDate: "2023-09",
      endDate: "2026-07",
      mention: "Mention Très Bien",
      description:
         "Diplômé en juillet 2026 avec la mention Très Bien. J'ai obtenu une moyenne de 16,10/20 en dernière année et la note de 17,75/20 pour mon projet de fin d'études. La formation portait sur l'ingénierie logicielle, les bases de données, les réseaux et l'architecture orientée services.",
   },
   {
      degree: "Certificat",
      fieldOfStudy: "Développement logiciel (bootcamp accéléré)",
      institution: "Coding Dojo",
      institutionUrl: "https://www.codingdojo.com",
      startDate: "2023-09",
      endDate: "2023-12",
      description:
         "J’ai suivi un bootcamp intensif en ligne en développement logiciel, centré sur les technologies web fullstack, les principes de clean code et les méthodes de travail agiles. J’y ai acquis une expérience pratique à travers la réalisation d’applications dans des délais serrés.",
      certification: {
         href: "https://app.diplomasafe.com/en-US/diploma/d1202b62c0d64a1d0f78d4c5814d6ed87f1b5e6f5",
         title: "Voir le certificat",
      },
   },

   {
      degree: "Baccalauréat",
      fieldOfStudy: "Informatique",
      institution: "Lycée Route De La Plage Soliman",
      startDate: "2019-09",
      endDate: "2023-06",
      mention: "Mention Très Bien",
      description:
         "Diplômé avec la mention Très Bien en informatique, avec de solides bases en mathématiques, physique, algorithmique et programmation.",
   },
] satisfies Array<Education>
