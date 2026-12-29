import { Education } from "../types"

export default [
   {
      degree: "الإجازة الوطنية",
      fieldOfStudy: "تكنولوجيات الإعلامية، مسار تطوير نظم المعلومات",
      institution: "المعهد العالي للدراسات التكنولوجية برادس (ISET رادس)",
      institutionUrl: "https://www.isetr.rnu.tn",
      startDate: "2023-09",
      endDate: "2026-07",
      mention: "بملاحظة حسن جدا",
      description:
         "تخرّجت في جويلية 2026 بملاحظة حسن جدًّا. بلغ معدّلي في السنة النهائية 16.10/20، ونال مشروع التخرّج 17.75/20. شمل التكوين هندسة البرمجيات، وقواعد البيانات، والشبكات، والبنية الموجّهة نحو الخدمات (SOA).",
   },
   {
      degree: "شهادة",
      fieldOfStudy: "تطوير البرمجيات (معسكر تدريبي مكثف)",
      institution: "Coding Dojo",
      institutionUrl: "https://www.codingdojo.com",
      startDate: "2023-09",
      endDate: "2023-12",
      description:
         "أتممت برنامجاً تدريبياً مكثفاً عبر الإنترنت في تطوير البرمجيات يركّز على تقنيات الويب الشاملة، ومبادئ كتابة الكود النظيف، وأساليب العمل الرشيق (Agile). اكتسبت من خلاله خبرة عملية في بناء تطبيقات حقيقية ضمن مهل زمنية ضيّقة.",
      certification: {
         href: "https://app.diplomasafe.com/en-US/diploma/d1202b62c0d64a1d0f78d4c5814d6ed87f1b5e6f5",
         title: "عرض الشهادة",
      },
   },
   {
      degree: "البكالوريا",
      fieldOfStudy: "علوم الإعلامية",
      institution: "المعهد الثانوي طريق الشاطئ بسليمان",
      startDate: "2019-09",
      endDate: "2023-06",
      mention: "بملاحظة حسن جدا",
      description:
         "تحصلت على شهادة البكالوريا بملاحظة حسن جدًّا في علوم الإعلامية، مع قاعدة قوية في الرياضيات، الفيزياء، الخوارزميات، والبرمجة.",
   },
] satisfies Array<Education>
