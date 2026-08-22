import { defineCollection, z } from 'astro:content';

const projectsCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.string(),
    status: z.string(),
    technologies: z.array(z.string()),
    date: z.string(),
    featured: z.boolean().default(false),
    metrics: z
      .array(
        z.object({
          label: z.string(),
          value: z.string(),
        })
      )
      .optional(),
    githubUrl: z.string().url().optional(),
    liveUrl: z.string().url().optional(),
    image: z.string().optional(),
    seoTitle: z.string().optional(),
    seoDescription: z.string().optional(),
  }),
});

const researchCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    journal: z.string(),
    publicationDate: z.string(),
    status: z.string().default('Completed and Published'),
    respondents: z.number().optional(),
    abstract: z.string(),
    doi: z.string().optional(),
    publicationUrl: z.string().url().optional(),
    category: z.string().default('Neuromarketing & Consumer Analytics'),
    featured: z.boolean().default(false),
    seoTitle: z.string().optional(),
    seoDescription: z.string().optional(),
  }),
});

export const collections = {
  projects: projectsCollection,
  research: researchCollection,
};
