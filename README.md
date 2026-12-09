# Checkpoint Next JS - Portfolio

A portfolio website made with Next.js. It shows who I am, my skills, the projects I built during my training and a contact form.

## Run the project

```bash
npm install
npm run dev
```

Then open http://localhost:3000

To test the production version:

```bash
npm run build
npm start
```

## The pages

- `/` Home: a short introduction and some of my projects
- `/about` About: who I am, my education and my skills
- `/projects` Projects: all my projects (this page is rendered on the server)
- `/contact` Contact: a form that sends a message to an API route
- any other URL shows the custom 404 page

## Project structure

- `pages/` one file = one page. This is the routing of Next.js
- `pages/api/contact.js` the API route used by the contact form
- `components/` the components that are not pages: `Layout`, `Navbar`, `ProjectCard`
- `styles/` the global CSS and one CSS module per page
- `data/profile.js` all the content of the site (name, texts, skills, projects). To update the portfolio, I only change this file

## What I did for each part of the checkpoint

### 1. Getting started with Next.js

- I created the project with `npx create-next-app@latest`, in JavaScript, with the Pages Router (no `app` folder) so the routing is done with the `pages` folder
- I removed the files of the starter template and added the `components` and `data` folders

### 2. Styling and images

- Every component and page has its own CSS module (`Navbar.module.css`, `Home.module.css`...). The class names are local to the file, so two files can use the same class name without problem
- `styles/globals.css` only has the colors (CSS variables), the reset and some shared classes like `.page-title`
- The font (Hanken Grotesk) is loaded with `next/font`
- The icons of the navbar come from the `iconsax-reactjs` package
- The project pictures are displayed with the `Image` component of `next/image`. It resizes the pictures, converts them to a lighter format and loads them only when they are visible on the screen. The pictures are real screenshots of my projects, saved in the `public` folder, so the `src` is just `/projects/name.jpg`

### 3. Page-based routing

- Each file of `pages/` is a route: `index.js` is `/`, `about.js` is `/about`, etc.
- `_app.js` wraps all the pages with the `Layout` component, so the navbar and the footer are on every page without repeating them
- The navbar uses `Link` from `next/link` to change pages without reloading, and `useRouter` to know the current page and highlight it
- `404.js` is the page shown when the URL doesn't exist

### Server-side rendering

- The Projects page exports `getServerSideProps`. This function runs on the server for every request and gives the projects to the page as props, so the HTML sent to the browser already contains the projects
- At the bottom of the page there is the time of the render, it changes each time the page is reloaded
- After `npm run build`, Next.js shows `ƒ /projects` (server-rendered on demand) while the other pages are `○` (static)

### Bonus: the contact form

- The form is a controlled form (`useState`)
- It sends the data with `fetch` to `pages/api/contact.js`, which runs on the server, checks the fields and answers with an error or `{ ok: true }`
- For now the message is only printed in the terminal

## Deployment

The project can be deployed on Vercel: import the GitHub repository on vercel.com and click Deploy, no extra configuration is needed.

## Project pictures

The pictures in `public/projects` are screenshots of my own projects. The network cable project only runs in the terminal, so its picture is the output of `node mst.js`.
