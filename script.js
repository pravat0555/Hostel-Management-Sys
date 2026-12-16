
const sidebar = document.getElementById("sidebar");
const menuBtn = document.getElementById("menuBtn");

const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");

// Mobile sidebar
menuBtn.addEventListener("click", () => {
    sidebar.classList.toggle("show");
});

// Close sidebar when clicking outside
document.addEventListener("click", (event) => {
    if (
        window.innerWidth <= 768 &&
        sidebar.classList.contains("show") &&
        !sidebar.contains(event.target) &&
        !menuBtn.contains(event.target)
    ) {
        sidebar.classList.remove("show");
    }
});

// Dark and light mode
function applyTheme(theme) {
    document.body.classList.toggle("dark-mode", theme === "dark");

    themeIcon.className = theme === "dark"
        ? "fas fa-sun"
        : "fas fa-moon";

    themeToggle.title = theme === "dark"
        ? "Switch to light mode"
        : "Switch to dark mode";
}

// Load saved theme
const savedTheme = localStorage.getItem("collegeTheme") || "light";
applyTheme(savedTheme);

// Theme toggle
themeToggle.addEventListener("click", () => {
    const newTheme = document.body.classList.contains("dark-mode")
        ? "light"
        : "dark";

    applyTheme(newTheme);
    localStorage.setItem("collegeTheme", newTheme);
});

// Active navigation
const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        navLinks.forEach(item => item.classList.remove("active"));
        link.classList.add("active");

        sidebar.classList.remove("show");
    });
});

// Student search
const studentSearch = document.getElementById("studentSearch");
const studentRows = document.querySelectorAll("#studentTable tbody tr");

studentSearch.addEventListener("input", () => {
    const value = studentSearch.value.toLowerCase();

    studentRows.forEach(row => {
        row.style.display = row.textContent.toLowerCase().includes(value)
            ? ""
            : "none";
    });
});
