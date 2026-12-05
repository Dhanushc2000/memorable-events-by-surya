import { defineCollection, z } from 'astro:content';

const eventsCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum([
      'Weddings & Engagements',
      'Birthdays & Anniversaries',
      'Private Parties',
      'Event Decoration & Themes',
    ]),
    date: z.string(),
    location: z.string(),
    client: z.string().optional(),
    guestCount: z.number().optional(),
    featuredImage: z.string(),
    galleryImages: z.array(z.string()).default([]),
    highlights: z.array(z.string()).default([]),
    testimonial: z
      .object({
        quote: z.string(),
        author: z.string(),
        relation: z.string().optional(),
      })
      .optional(),
  }),
});

export const collections = {
  events: eventsCollection,
};
