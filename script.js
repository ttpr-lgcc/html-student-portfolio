// ============================================
// PORTFOLIO SCRIPT — FINAL VERSION
// ============================================

console.log("Portfolio script loaded successfully 🚀");


// ============================================
// DARK MODE TOGGLE
// ============================================

const themeToggle = document.querySelector("#theme-toggle");

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");

        const isDark = document.body.classList.contains("dark-mode");

        // update icon
        themeToggle.textContent = isDark ? "☀️" : "🌙";

        console.log(`Theme switched to: ${isDark ? "Dark Mode" : "Light Mode"}`);
    });
}


// ============================================
// PROJECTS DATA (REAL PROJECTS)
// ============================================

const projects = [
    {
        title: "Cyber-Resilient Banking SOC (Wazuh)",
        description:
            "Built a Security Operations Center using Wazuh SIEM to detect and respond to simulated cyber attacks with real-time alerting and log analysis.",
        link: "#",
        tags: ["Cybersecurity", "Wazuh", "SIEM", "Linux"],
    },
    {
        title: "LAN Cache / Proxy Server",
        description:
            "Designed a Docker-based LAN caching system to reduce bandwidth usage and optimize network performance in a simulated environment.",
        link: "#",
        tags: ["Networking", "Docker", "Linux", "Proxy"],
    },
    {
        title: "Arduino Robotics Project",
        description:
            "Developed an Arduino-based robot using sensors and microcontrollers to automate movement and respond to environmental inputs.",
        link: "#",
        tags: ["Arduino", "Embedded Systems", "C++"],
    },
    {
        title: "CTF Security Labs",
        description:
            "Completed Capture The Flag challenges involving cryptography, web exploitation, and system vulnerabilities.",
        link: "#",
        tags: ["CTF", "Ethical Hacking", "Security"],
    }
];


// ============================================
// RENDER PROJECTS TO DOM
// ============================================

const grid = document.querySelector("#projects-grid");

if (grid) {
    // clear existing content (important if re-rendering)
    grid.innerHTML = "";

    projects.forEach((project) => {
        const card = document.createElement("article");
        card.className = "project-card";

        const title = document.createElement("h3");
        title.textContent = project.title;

        const description = document.createElement("p");
        description.textContent = project.description;

        // TAGS
        const tagList = document.createElement("div");
        tagList.className = "project-card__tags";

        project.tags.forEach((tagText) => {
            const tag = document.createElement("span");
            tag.className = "project-card__tag";
            tag.textContent = tagText;
            tagList.appendChild(tag);
        });

        // LINK (only if real link exists)
        let linkEl = null;
        if (project.link && project.link !== "#") {
            linkEl = document.createElement("a");
            linkEl.href = project.link;
            linkEl.target = "_blank";
            linkEl.rel = "noopener noreferrer";
            linkEl.className = "project-card__link";
            linkEl.textContent = "View project →";
        }

        // assemble card
        card.appendChild(title);
        card.appendChild(description);
        card.appendChild(tagList);

        if (linkEl) {
            card.appendChild(linkEl);
        }

        grid.appendChild(card);
    });

    console.log(`Rendered ${projects.length} projects`);
} else {
    console.warn("No #projects-grid found in HTML.");
}


// ============================================
// FOOTER YEAR
// ============================================

const yearEl = document.querySelector("#year");

if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
}


// ============================================
// EXTRA (OPTIONAL DEBUG / PERSONAL TOUCH)
// ============================================

// simple fun interaction (safe + optional)
document.addEventListener("DOMContentLoaded", () => {
    console.log("DOM fully loaded and parsed ✅");
});