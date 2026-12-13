// Defines what a "project" file must contain (checked when the site builds).
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.string().optional(),      // e.g. "May 2025"
    type: z.string(),                 // e.g. "web app", "cli", "open source"
    tech: z.array(z.string()),
    team: z.boolean().default(false), // true = shows a "team project" label
    role: z.string().optional(),      // your part, shown on the project page
    highlights: z.array(z.object({ title: z.string(), text: z.string() })).default([]),
    github: z.string().url().optional(),
    demo: z.string().url().optional(),
    featured: z.boolean().default(true),
    order: z.number().default(99),    // lower = shown first
  }),
});

export const collections = { projects };
