// ============================================
// PORTFOLIO SCRIPT
// ============================================

console.log("Portfolio script loaded ✅");

// ============================================
// DARK MODE TOGGLE
// ============================================

const themeToggle = document.querySelector("#theme-toggle");

if (themeToggle) {

    themeToggle.addEventListener("click", () => {

        document.body.classList.toggle("dark-mode");

        const isDark =
            document.body.classList.contains("dark-mode");

        themeToggle.textContent =
            isDark ? "☀️" : "🌙";

        console.log(
            `Theme toggled → ${isDark ? "dark" : "light"}`
        );
    });

} else {

    console.warn("No #theme-toggle button found.");

}

// ============================================
// PROJECTS
// ============================================

const projects = [

    {
        title: "Personal Portfolio",

        description:
            "This portfolio website was built from scratch using semantic HTML, CSS, and vanilla JavaScript.",

        link: "https://github.com/Jonathon10",

        tags: ["HTML", "CSS", "JavaScript"],
    },

    {
        title: "CUNYConnect",

        description:
            "A student-focused mobile app with advising, events, jobs, and Blackboard integration.",

        link: "https://github.com/Jonathon10",

        tags: ["React Native", "JavaScript", "Mobile App"],
    },

    {
        title: "Class Lab Project",

        description:
            "A web development project created while learning DOM manipulation and responsive design.",

        link: "https://github.com/Jonathon10",

        tags: ["DOM", "GitHub", "Web Development"],
    },
];

// ============================================
// RENDER PROJECTS
// ============================================

const grid = document.querySelector("#projects-grid");

if (grid) {

    projects.forEach((project) => {

        const card =
            document.createElement("article");

        card.className = "project-card";

        const title =
            document.createElement("h3");

        title.textContent = project.title;

        const description =
            document.createElement("p");

        description.textContent =
            project.description;

        const tagList =
            document.createElement("div");

        tagList.className =
            "project-card__tags";

        project.tags.forEach((label) => {

            const tag =
                document.createElement("span");

            tag.className =
                "project-card__tag";

            tag.textContent = label;

            tagList.appendChild(tag);

        });

        const link =
            document.createElement("a");

        link.className =
            "project-card__link";

        link.href = project.link;

        link.textContent =
            "View project →";

        link.target = "_blank";

        link.rel = "noopener";

        card.append(
            title,
            description,
            tagList,
            link
        );

        grid.appendChild(card);

    });

}

// ============================================
// FOOTER YEAR
// ============================================

const yearEl =
    document.querySelector("#year");

if (yearEl) {

    yearEl.textContent =
        new Date().getFullYear();

}