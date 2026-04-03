// ================== Top Nav Scroll ==================
window.addEventListener("scroll", () => {
    const nav = document.getElementById("topNav");

    if (window.scrollY > window.innerHeight - 100) {
        nav.style.display = "flex";
        nav.style.background = "rgba(0, 0, 0, 0.8)";
    } else {
        nav.style.display = "none";
    }

    highlightNav();
});

// ================== Smooth Scroll ==================
document.querySelectorAll("a[href^='#']").forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        const targetId = this.getAttribute("href");

        // Ignore if it's just "#"
        if (targetId === "#") return;

        const target = document.querySelector(targetId);

        if (target) {
            e.preventDefault(); // only prevent if valid target exists

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});
// ================== Active Nav Highlight ==================
function highlightNav() {
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll("#topNav a");

    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.style.color = "white";

        if (link.getAttribute("href") === "#" + current) {
            link.style.color = "#a855f7";
        }
    });
}

// ================== Project Button Glow Click Effect ==================
document.querySelectorAll(".project-buttons a").forEach(btn => {
    btn.addEventListener("click", () => {
        btn.style.boxShadow = "0 0 20px #ff6fd8";

        setTimeout(() => {
            btn.style.boxShadow = "";
        }, 300);
    });
});

// ================== Hover Animation Enhancement ==================
document.querySelectorAll(".project-card").forEach(card => {
    card.addEventListener("mouseenter", () => {
        card.style.transform = "scale(1.03)";
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "scale(1)";
    });
});