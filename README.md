# Warplabs

The home page of the Warp tools: [warplabs.info](https://warplabs.info). Astro, Tailwind, no framework.

**Adding a product:** add one entry to [`src/products.json`](src/products.json) and push. `url` is optional; leave it out when there is no hosted version. A bad entry fails the build.

```bash
bun install
bun run dev
```

Pushing `main` deploys to GitHub Pages. [MIT](LICENSE)
