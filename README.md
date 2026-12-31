<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/4963e608-4df9-450b-8bb7-9a9e22bfd37a

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Blog (WordPress)

Articles are written in WordPress and read by this site through the WordPress REST API. A published article shows up here on the next page load, with no deploy.

1. In WordPress, open Settings > Permalinks and choose "Post name".
2. Put the WordPress address in `blog.wordpressUrl` in [src/data/content.ts](src/data/content.ts). It must start with `https://`. Until it is set, the blog shows the sample articles in `src/data/posts.json`.
3. For each article, set a category, a featured image and an excerpt. The site shows all three.

To try another WordPress site locally, set `VITE_WORDPRESS_URL` in `.env.local`; it overrides the address in `content.ts`.
