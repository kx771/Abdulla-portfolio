
const pages = document.querySelectorAll(".page");
const navLinks = document.querySelectorAll(".nav-link");
const navigationButtons = document.querySelectorAll("[data-go]");

function showPage(pageName) {

    // Hide all pages
    pages.forEach(page => {
        page.classList.remove("active");
    });

    // Show selected page
    const selectedPage = document.getElementById(pageName);

    if (selectedPage) {
        selectedPage.classList.add("active");
    }

    // Update navigation buttons
    navLinks.forEach(link => {
        link.classList.remove("active");

        if (link.dataset.page === pageName) {
            link.classList.add("active");
        }
    });

    // Update browser URL
    history.pushState(null, "", "#" + pageName);

    // Return to top
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// Navbar navigation
navLinks.forEach(link => {

    link.addEventListener("click", () => {
        showPage(link.dataset.page);
    });

});

// Buttons inside pages
navigationButtons.forEach(button => {

    button.addEventListener("click", () => {
        showPage(button.dataset.go);
    });

});

// Browser back and forward
window.addEventListener("popstate", () => {

    const pageName = location.hash.replace("#", "") || "home";

    showPage(pageName);

});

// Open page if URL has a hash
const initialPage = location.hash.replace("#", "");

if (initialPage && document.getElementById(initialPage)) {
    showPage(initialPage);
}

// Footer year
const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}
