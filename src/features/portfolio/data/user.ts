import type { User } from "@/features/portfolio/types/user"

export const USER: User = {
  firstName: "Abdessamed",
  lastName: "Benaidja",
  displayName: "Abdessamed Benaidja",
  username: "its-abdou",
  gender: "male",
  pronouns: "he/him",
  bio: "Creating systems that solve real problems.",
  flipSentences: [
    "Creating systems that solve real problems.",
    "Deep Learning & ML Engineer",
    "Data Science Student @ Lille",
  ],
  address: "Lille, France",
  phoneNumber: "KzMzNzUxNTc4NTEw", //  base64 encoded
  email: "YWJkZXNzYW1lZC5iZW5haWRqYS5ldHVAdW5pdi1saWxsZS5mcg==", // base64 encoded
  website: "https://its-abdou.tech",
  resumeUrl: "/docs/resume.pdf",
  jobTitle: "Data Science Master's Student",
  jobs: [
    {
      title: "M1 Data Science Student",
      company: "Université de Lille",
      website: "https://www.univ-lille.fr",
      experienceId: "education",
    },
  ],
  about: `
- **Engineering graduate** in Information Systems Engineering & Management (ENPO), currently pursuing an **M1 in Data Science** at Université de Lille, École Centrale de Lille and IMT Nord Europe.
- Hands-on experience in **deep learning**, **model training**, and **AI application development** through a final-year AI internship, personal projects, and collaborative work on language models.
- Strong software engineering background: **Python**, **PyTorch**, backend development, and LLM tooling (**Hugging Face**, **Unsloth**, **vLLM**, **LangGraph**).
- Currently **seeking an internship in Deep Learning or Machine Learning**.
`,
  avatar: "https://avatars.githubusercontent.com/u/152995137?v=4",
  ogImage: "/images/og-v2.png",
  timeZone: "Europe/Paris",
  keywords: [
    "abdessamed benaidja",
    "abdessamed",
    "benaidja",
    "its-abdou",
    "data science",
    "machine learning",
    "deep learning",
    "enpo",
    "oran",
    "lille",
  ],
  dateCreated: "2023-10-20",
}
