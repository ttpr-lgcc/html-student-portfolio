// ============================================
// PORTFOLIO SCRIPT
// ============================================

console.log("Portfolio script loaded ✅");


// ============================================
// DARK MODE TOGGLE
// ============================================
// Toggles a `dark-mode` class on <body>. The CSS
// variables in styles.css do all the visual work.

const themeToggle = document.querySelector("#theme-toggle");

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");
        const isDark = document.body.classList.contains("dark-mode");
        themeToggle.textContent = isDark ? "☀️" : "🌙";
        console.log(`Theme toggled → ${isDark ? "dark" : "light"}`);
    });
} else {
    console.warn("No #theme-toggle button found.");
}


// ============================================
// PROJECTS — rendered from a JS array
// ============================================
// To add a new project, just push another object
// into this array. The DOM is built from it below.

const projects = [
    {
        title: "Personal Portfolio Website",
        description:
            "A responsive one-page portfolio built with semantic HTML, custom CSS, and vanilla JavaScript. The site includes a professional profile section, skills, projects, contact links, resume download, and a light/dark mode toggle.",
        link: "https://liman-alam.github.io/html-student-portfolio/",
        tags: ["HTML", "CSS", "JavaScript", "Responsive Design"],
    },
    {
        title: "Full-Stack Web Development Bootcamp Projects",
        description:
            "A collection of projects built through the Tech Talent Pipeline Residency Web Development Bootcamp, focusing on JavaScript, React, Node.js, Express, PostgreSQL, Git, and collaborative development workflows.",
        link: "https://github.com/liman-alam",
        tags: ["React", "Node.js", "Express", "PostgreSQL", "GitHub"],
    },
    {
        title: "Python Projects Collection",
        description:
            "A collection of beginner-to-intermediate Python projects that helped me strengthen my programming fundamentals, problem-solving skills, control flow, functions, data structures, and clean coding habits.",
        link: "https://github.com/liman-alam/Python_Projects",
        tags: ["Python", "Problem Solving", "Functions", "Data Structures"],
    },
];

const grid = document.querySelector("#projects-grid");

if (grid) {
    projects.forEach((project) => {
        const card = document.createElement("article");
        card.className = "project-card";

        const title = document.createElement("h3");
        title.textContent = project.title;

        const description = document.createElement("p");
        description.textContent = project.description;

        const tagList = document.createElement("div");
        tagList.className = "project-card__tags";
        project.tags.forEach((label) => {
            const tag = document.createElement("span");
            tag.className = "project-card__tag";
            tag.textContent = label;
            tagList.appendChild(tag);
        });

        const link = document.createElement("a");
        link.className = "project-card__link";
        link.href = project.link;
        link.textContent = "View project →";

        card.append(title, description, tagList, link);
        grid.appendChild(card);
    });
}


// ============================================
// FOOTER YEAR
// ============================================

const yearEl = document.querySelector("#year");
if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
}
