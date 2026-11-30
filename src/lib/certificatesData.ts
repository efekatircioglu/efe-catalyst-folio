export interface Certificate {
  title: string;
  date: string;
  /** Credential link; omitted when there is no online credential. */
  url?: string;
  issuer?: string;
  note?: string;
}

export interface CertificateGroup {
  title: string;
  certificates: Certificate[];
}

const linkedInLearning = (id: string) =>
  `https://www.linkedin.com/learning/certificates/${id}/`;

export const certificateGroups: CertificateGroup[] = [
  {
    title: "AI-assisted development",
    certificates: [
      { title: "Claude Code in Action by Anthropic", date: "Jul 2026", url: linkedInLearning("4726172ab68b828c174b322621feb5b6e14d1c2f0f568070baca42b98e1afe32") },
      { title: "Claude Code 101: From Prompt to Product", date: "Jul 2026", url: linkedInLearning("8bcc0d56c1bbb8d339aabf1a5c7dc4a3fdbad20909d9db90f667b902153e75e1") },
      { title: "Advanced Prompting with GitHub Copilot", date: "Jul 2026", url: linkedInLearning("9d7590bda29c3971e01ce3c771df03e1783c8695e3e167c4a32ed19003e289a8") },
      { title: "AI Pair Programming with GitHub Copilot", date: "Jul 2026", url: linkedInLearning("0a78a6937a8bdb722f6d13cb423733b9800882109f9ee8da90b71c93d642a2f3") },
    ],
  },
  {
    title: "Architecture and cloud",
    certificates: [
      { title: "Software Architecture: Breaking a Monolith into Microservices", date: "Aug 2026", url: linkedInLearning("1ed6a13dbb8da42c47ae43e690847265384dfcd3cd4db4f1290d4b2d8ef50e20") },
      { title: "Software Architecture Foundations", date: "Jul 2026", url: linkedInLearning("20ec28ee399d4c49ff0637d6d05137720d52eeba952f4d42cacd28d69ff8b32c") },
      { title: "Software Architecture: Patterns for Developers", date: "Jul 2026", url: linkedInLearning("430e12053b288801604e68389aa3a157c25a33b8e75d4959f56c21b33f05f027") },
      { title: "Building Serverless Applications in AWS", date: "Jul 2026", url: linkedInLearning("be5831dfec691242b66f67858e75b48d04e28d99b628d2e2254891926f271800") },
      { title: "Learning Amazon Web Services (AWS) for Developers", date: "Jul 2026", url: linkedInLearning("3cf6266ef5ef39e2f2db239b9fb3e38056d1055e1ffbe269deb8b1e11e2e31e5") },
    ],
  },
  {
    title: "Software engineering practice",
    certificates: [
      { title: "Software Development Life Cycle (SDLC)", date: "Jul 2026", url: linkedInLearning("28063954b3932f361cac96eb6789c15683c763ad0193c6ac9790cfab9fad6730") },
      { title: "Agile Software Development: Scrum for Developers", date: "Jul 2026", url: linkedInLearning("e707884b014bdd43d5ef7ae72966ea0921acf5e099775c6ebf01eb59c0eb0871") },
      { title: "Software Testing Foundations: Test Techniques", date: "Jul 2026", url: linkedInLearning("d2debfa4d63aefb2b28a064c531bb4096b69079f457a0f432ac40cd4f90ec4b2") },
      { title: "Programming Foundations: Test-Driven Development", date: "Jul 2026", url: linkedInLearning("7c07618017b31abfeb92b7aa71e5829748848252f272ce7b44c2a7289e2cd250") },
      { title: "Practical GitHub Project Management and Collaboration", date: "Jul 2026", url: linkedInLearning("e55253536477c76ec07f084e7dcb3fc72e973d361fdf6fdc9264836731924ce5") },
      { title: "Programming Foundations: Version Control with Git", date: "Jul 2026", url: linkedInLearning("5802b4aaeca377a63fb080e01c85c492c086ff77112836c26f5a1897e0c6a5aa") },
      { title: "8 Git Commands You Should Know", date: "Jul 2026", url: linkedInLearning("49d387ad2cb70583fe99a62c86ceec975c2bcc0a76c331886c929dc5a2e225b4") },
      { title: "Technical Writing: Quick Start Guides", date: "Jul 2026", url: linkedInLearning("6866f82668b78a4d38e8b7949c844c35fedb8a8b8ee82c7e8c7c6d612ff16567") },
    ],
  },
  {
    title: "Programming",
    certificates: [
      { title: "Programming Foundations: Fundamentals", date: "Jul 2026", url: linkedInLearning("43da5ee16fd2ae0a92c96648977bfb66a4831169e6d928ce7b6ac55caf3ee397") },
      { title: "Programming Foundations: Object-Oriented Design", date: "Jul 2026", url: linkedInLearning("8cae7179e0a9720a41ee5b069e9cc6f071c6d2d77674184eaaf3178fea193a0b") },
      { title: "Python Practice: Real-World Coding Challenges", date: "Jul 2026", url: linkedInLearning("fa45561cb35203bd541fc964d8ac913eceaa6b564a55b7e6d910d695872a1e56") },
    ],
  },
  {
    title: "Web development and languages",
    certificates: [
      {
        title: "The Complete Full-Stack Web Development Bootcamp",
        issuer: "Udemy",
        date: "Jun 2025",
        url: "https://www.udemy.com/certificate/UC-99c08b90-6293-4f1f-ae4f-280bb0587f3e/",
        note: "HTML, CSS, JavaScript, React, Node.js, PostgreSQL, Web3",
      },
      {
        title: "DELF French Level B2",
        issuer: "Institut français de Turquie",
        date: "Jun 2022",
      },
    ],
  },
];
