import audiophile1080 from "@/assets/projects/audiophile-1080.webp";
import audiophile540 from "@/assets/projects/audiophile-540.webp";
import audiophile720 from "@/assets/projects/audiophile-720.webp";
import designo1080 from "@/assets/projects/designo-1080.webp";
import designo540 from "@/assets/projects/designo-540.webp";
import designo720 from "@/assets/projects/designo-720.webp";
import devjobs1080 from "@/assets/projects/devjobs-1080.webp";
import devjobs540 from "@/assets/projects/devjobs-540.webp";
import devjobs720 from "@/assets/projects/devjobs-720.webp";
import invoices1080 from "@/assets/projects/invoices-1080.webp";
import invoices540 from "@/assets/projects/invoices-540.webp";
import invoices720 from "@/assets/projects/invoices-720.webp";
import kanban1080 from "@/assets/projects/kanban-1080.webp";
import kanban540 from "@/assets/projects/kanban-540.webp";
import kanban720 from "@/assets/projects/kanban-720.webp";
import matinee1080 from "@/assets/projects/matinee-1080.webp";
import matinee540 from "@/assets/projects/matinee-540.webp";
import matinee720 from "@/assets/projects/matinee-720.webp";
import type { StaticImageData } from "next/image";

export type Project = {
  title: string;
  tags: string[];
  website: string;
  code: string;
  thumbnail: { alt: string; images: StaticImageData[] };
};

export const projects: Project[] = [
  {
    title: "Kanban board",
    tags: ["Next.js", "TypeScript", "Cloudflare D1"],
    website:
      "https://kanban-task-management-web-app.abdelrhman-ahmed8881.workers.dev",
    code: "https://github.com/MrBlackvanta/kanban-task-management-web-app",
    thumbnail: {
      alt: "The Platform Launch board in its light theme over the same board in its dark one",
      images: [kanban540, kanban720, kanban1080],
    },
  },
  {
    title: "Invoice manager",
    tags: ["Next.js", ".NET", "PostgreSQL"],
    website: "https://invoice-app.abdelrhman-ahmed8881.workers.dev",
    code: "https://github.com/MrBlackvanta/invoice-app",
    thumbnail: {
      alt: "The invoice list with paid, pending and draft statuses, in its light theme over its dark one",
      images: [invoices540, invoices720, invoices1080],
    },
  },
  {
    title: "Audiophile store",
    tags: ["Next.js", ".NET", "PostgreSQL"],
    website:
      "https://audiophile-ecommerce-website.abdelrhman-ahmed8881.workers.dev",
    code: "https://github.com/MrBlackvanta/audiophile-ecommerce-website",
    thumbnail: {
      alt: "The store home page, led by the XX99 Mark II headphones, over the ZX9 speaker page",
      images: [audiophile540, audiophile720, audiophile1080],
    },
  },
  {
    title: "Matinee movie library",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    website: "https://entertainment-web-app.abdelrhman-ahmed8881.workers.dev",
    code: "https://github.com/MrBlackvanta/entertainment-web-app",
    thumbnail: {
      alt: "The Matinee home page, its trending row above the recommendations, over the Movies page",
      images: [matinee540, matinee720, matinee1080],
    },
  },
  {
    title: "Devjobs job board",
    tags: ["Next.js", "TypeScript", ".NET"],
    website: "https://devjobs-web-app.abdelrhman-ahmed8881.workers.dev",
    code: "https://github.com/MrBlackvanta/devjobs-web-app",
    thumbnail: {
      alt: "The grid of job postings under its search bar, in the light theme over the dark one",
      images: [devjobs540, devjobs720, devjobs1080],
    },
  },
  {
    title: "Designo agency site",
    tags: ["Next.js", "TypeScript", "Leaflet"],
    website:
      "https://designo-multi-page-website.abdelrhman-ahmed8881.workers.dev",
    code: "https://github.com/MrBlackvanta/designo-multi-page-website",
    thumbnail: {
      alt: "The Designo home page over its web design portfolio",
      images: [designo540, designo720, designo1080],
    },
  },
];
