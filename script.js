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



const projects = [
    {
        title: "Personal Portfolio",
        description:
            "This very page — built from scratch using semantic HTML, CSS Grid + custom properties, and vanilla JavaScript. My first lab in the cohort.",
        link: "#",
        tags: ["HTML", "CSS", "JavaScript"],
    },
    {
        title: "Latin Translator",
        description: "Changing what ever word given into latin word",
        link: "https://github.com/tenzedorjay/js-pigLatin-lagcc-002",
        tags: ["JavaScript"],
    }, 
      {
        title: "Magazine Design",
        description: "Designed a Kendrick album",
        link: "https://github.com/tenzedorjay/Magazine-Design-2",
        tags: ["JavaScript"],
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
