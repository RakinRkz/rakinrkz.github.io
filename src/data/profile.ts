import type { Profile } from './types';

export const profile: Profile = {
  name: 'A. K. M. Rakinuzzaman',
  shortName: 'Rakinuzzaman',
  headline:
    'Software engineer building production SaaS end to end: TypeScript/React front ends over C#/.NET and Python services, and modernising legacy .NET suites in place.',
  location: 'Dhaka, Bangladesh',
  availability: 'open to relocation and remote',
  email: 'rakinuzzaman@gmail.com',
  github: 'https://github.com/RakinRkz',
  linkedin: 'https://www.linkedin.com/in/akm-rakinuzzaman/',
  about:
    "I build production SaaS end to end: TypeScript/React front ends over C#/.NET and Python services, deployed on AWS with Docker and Kubernetes. At Cefalo I took one product in a hospitality software suite from an empty repository to production, including its Tesseract OCR pipeline.",
  aboutLegacy:
    "Much of that is legacy work: the suite is a long-lived ASP.NET Framework/Core application on SQL Server and IIS, where I cut page-load times ~60%, turned a report that never finished into a ~15-second one, and modernised it in place — OpenID Connect/OpenIddict auth, a shared configuration system, and React/Next.js front ends over the existing services. I'm strongest on system design, identity and security, SQL performance and production debugging, and hands-on with Flutter, data pipelines, and LLM/RAG and coding-agent tooling.",
};
