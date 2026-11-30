import { file } from "astro/loaders";
import { z } from "astro/zod";
import { defineCollection } from "astro:content";

// The one list of Warp products. A bad entry fails the build. Order in the file is order on the page.
const products = defineCollection({
  loader: file("src/products.json"),
  schema: z.object({
    name: z.string().min(1),
    job: z.string().min(1),
    blurb: z.string().min(1),
    platforms: z.array(z.enum(["web", "cli", "android", "windows", "linux", "macos", "stremio"])).min(1),
    url: z.url().startsWith("https://").optional(),
    repo: z.url().startsWith("https://"),
  }),
});

export const collections = { products };
