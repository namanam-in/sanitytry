# PulseForge Gym Template

This is a static gym website template designed to be hosted on Netlify while content is managed in Sanity.

## What is included

- Responsive gym landing page
- Netlify-ready lead capture form
- Client-side Sanity content fetching
- Local fallback data so the site still works before Sanity is connected
- Example Sanity schema notes

## Deploy flow

1. Push the `sanitytry` folder to a GitHub repository.
2. Connect that repository to Netlify.
3. Deploy the site.
4. Replace the values in `sanity-config.js` with your Sanity project ID and dataset.

## Sanity flow

1. Create a Sanity project and dataset.
2. Create a Sanity Studio in a separate project or folder.
3. Add the schema examples from `sanity-schema-notes.md`.
4. Publish content entries in Sanity.
5. The frontend will automatically fetch the content from the hosted Sanity dataset.

## Important note

You do not need to keep your local machine running after deployment. Netlify hosts the website on its cloud infrastructure, and Sanity hosts your content separately.
