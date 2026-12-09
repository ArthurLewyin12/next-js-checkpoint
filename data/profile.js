// All the content of the portfolio is in this file,
// so I only have to change it here to update every page.

export const profile = {
  name: "Mel Cedric Datcha",
  initials: "MD",
  headline: "Full stack web developer in training",
  description:
    "I'm learning full stack web development at GOMYCODE. I like building things step by step, from the database to the interface.",
};

// shown on the About page
export const about = [
  "I'm following the full stack JavaScript track at GOMYCODE. Each module ends with a checkpoint: a small project that I build and push on GitHub.",
  "I started with algorithms and data structures (graphs, queues, minimum spanning trees), then databases with SQL, then React, Redux, TypeScript and now Next.js.",
  "What I like the most is seeing a project work from end to end: the logic, the data and what the user sees.",
];

export const education = [
  {
    school: "GOMYCODE",
    degree: "Full stack JavaScript developer track",
    period: "2026",
  },
];

export const skills = [
  "JavaScript",
  "TypeScript",
  "React",
  "Redux",
  "Next.js",
  "Node.js",
  "SQL",
  "HTML & CSS",
  "Git & GitHub",
];

// The projects. Each image is a real screenshot of the project, saved in public/projects.
// "featured: true" means the project is also shown on the home page.
export const projects = [
  {
    slug: "todo-redux",
    title: "To do app with Redux",
    description: "Add, edit and filter tasks. The list of tasks and the filter are kept in a Redux store.",
    tags: ["React", "Redux"],
    image: "/projects/todo-redux.jpg",
    imageAlt: "The to do app with three tasks and the All, Not done and Done filters",
    featured: true,
  },
  {
    slug: "slack-bot",
    title: "Slack bot",
    description: "A bot made with Bolt that answers some trigger words and the /hello command, and logs the messages.",
    tags: ["Node.js", "Slack API"],
    image: "/projects/slack-bot.jpg",
    imageAlt: "The bot answering hello, thanks and bye in a Slack channel",
    featured: true,
  },
  {
    slug: "movie-app",
    title: "Movie app with React Router",
    description: "A list of movies with a search and a rating filter, and a page for each movie with its trailer.",
    tags: ["React", "React Router"],
    image: "/projects/movie-app.jpg",
    imageAlt: "The movie app with its search bar, rating filter and movie posters",
    featured: true,
  },
  {
    slug: "network-cables",
    title: "Network cable optimization",
    description: "The cheapest way to connect all the computers of an office, with Kruskal's and Prim's algorithms.",
    tags: ["JavaScript", "Algorithms"],
    // this project has no interface, so the picture is the output of the script in the terminal
    image: "/projects/network-cables.jpg",
    imageAlt: "The output of the script in the terminal, with the cables chosen by Kruskal",
    featured: false,
  },
];
