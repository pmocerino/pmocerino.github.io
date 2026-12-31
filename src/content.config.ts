import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";
import { topics } from "./data/topics";

const schema = z.object({
  title: z.string(),
  description: z.string(),
  date: z.coerce.date(),
  topic: z.enum(
    topics.map((topic) => topic.title) as [
      string,
      ...string[]
    ]
  ),
  readingTime: z.string().optional(),
  draft: z.boolean().default(false),
});

const writing = defineCollection({
  loader: glob({
    pattern: "**/*.md",
    base: "./src/content/writing",
  }),
  schema,
});

const research = defineCollection({
  loader: glob({
    pattern: "**/*.md",
    base: "./src/content/research",
  }),
  schema,
});

const projects = defineCollection({
  loader: glob({
    pattern: "**/*.md",
    base: "./src/content/projects",
  }),
  schema,
});

export const collections = {
  writing,
  research,
  projects,
};