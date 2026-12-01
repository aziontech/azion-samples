import { defineCollection, defineContentConfig } from "@nuxt/content";
import { z } from "zod";

export default defineContentConfig({
  collections: {
    content: defineCollection({
      type: "page",
      source: "**/*.md",
      schema: z.object({
        topic: z.string().optional(),
        category: z.string().optional(),
        authors: z
          .array(
            z.object({
              name: z.string(),
              avatar: z.string().optional(),
            })
          )
          .optional(),
        tags: z.array(z.string()).optional(),
        createdAt: z.string().optional(),
        updatedAt: z.string().optional(),
      }),
    }),
  },
});
