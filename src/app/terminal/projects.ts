export interface Project {
  id: string;
  name: string;
  role: string;
  period: string;
  description: string;
  technologies: string[];
  repositoryUrl?: string;
}

export const PROJECTS: Project[] = [
  {
    id: 'awp-document-automation',
    name: 'AWP Document Automation System',
    role: 'Full-Stack Developer',
    period: 'Jan 2024 — Feb 2024',
    description:
      'Built a web application to automate work completion reports, replacing manual Excel workflows. Implemented CSV parsing, template-based XLSX generation, and user and report management.',
    technologies: [
      'Java',
      'Spring Boot',
      'Angular',
      'Apache POI',
      'PostgreSQL',
    ],
  },
  {
    id: 'social-media-platform',
    name: 'Social Media Platform',
    role: 'Full-Stack Developer',
    period: 'Dec 2023 — Jan 2024',
    description:
      'Built a social networking platform with an admin panel and Express.js backend integration. Configured HTTPS and implemented measures to prevent SQL injection.',
    technologies: ['JavaScript', 'Express.js'],
  },
  {
    id: 'psychology-website',
    name: 'Psychology Website',
    role: 'Front-End Developer',
    period: 'Feb 2024 — Mar 2024',
    description:
      'Built a responsive website for a psychology service with interactive components and client-side form validation.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
  },
];
