# Jaskarn Singh — Developer Portfolio

A responsive React + Vite portfolio for Java Backend Developer Jaskarn Singh.

## Run locally

1. Install Node.js (LTS).
2. Run `npm install` in this folder.
3. Run `npm run dev` and open the local URL shown by Vite.
4. Run `npm run build` to create the production site in `dist/`.

## Resume and profile links

The resume download is served from `public/resume.pdf`. Update this file when the resume changes. The contact email and phone number are listed in `src/main.jsx`; profile names are shown there, but profile URLs were not included in the supplied resume.

Review all resume details in `src/main.jsx` before publishing updates to the source resume.

## Deploy

### Vercel

1. Push this folder to a GitHub repository.
2. Import the repository at https://vercel.com/new.
3. Use `npm run build` as the build command and `dist` as the output directory.

### Netlify

1. Push this folder to GitHub or upload the project to Netlify.
2. Set the build command to `npm run build` and publish directory to `dist`.
