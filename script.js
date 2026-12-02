// Dark mode
const themeToggle = document.getElementById("themeToggle");

const savedTheme = localStorage.getItem("nurma-theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark");
    themeToggle.textContent = "☼";
}

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    const isDark = document.body.classList.contains("dark");

    localStorage.setItem(
        "nurma-theme",
        isDark ? "dark" : "light"
    );

    themeToggle.textContent = isDark ? "☼" : "◐";
});


// Mobile menu
const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", () => {
    navigation.classList.toggle("open");
});

navigation.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navigation.classList.remove("open");
    });
});


// Scroll animations
const elements = document.querySelectorAll(
    ".section, .quote-section, .project-card, .hero-content, .hero-image"
);

elements.forEach(element => {
    element.classList.add("reveal");
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

elements.forEach(element => {
    observer.observe(element);
});