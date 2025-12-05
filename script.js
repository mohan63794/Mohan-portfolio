// PROJECT BUTTONS
document.addEventListener("DOMContentLoaded", () => {
    const buttons = document.querySelectorAll(".project-btn");

    buttons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const project = btn.getAttribute("data-project");
            if (project) {
                window.location.href = `project-${project}.html`;
            }
        });
    });
});
 
// CERTIFICATE POPUP
const popup = document.getElementById('certPopup');
const popupImg = document.getElementById('popupImg');
const closePopup = document.getElementById('closePopup');

// Run this only if popup exists
if (popup && popupImg && closePopup) {
    const certImgs = document.querySelectorAll(".cert-card img");
    
    certImgs.forEach((img) => {
        img.addEventListener("click", () => {
            popup.style.display = "flex";
            popupImg.src = img.src;
        });
    });

    closePopup.addEventListener("click", () => {
        popup.style.display = "none";
    });

    popup.addEventListener("click", (e) => {
        if (e.target === popup) popup.style.display = "none";
    });
}

// MENU TOGGLE
document.addEventListener("DOMContentLoaded", function () {
    const menuBtn = document.getElementById("menu-btn");
    const navbar = document.getElementById("navbar");
    const menuIcon = document.getElementById("menu-icon");

    if (!menuBtn || !navbar || !menuIcon) return;

    function toggleMenu() {
        navbar.classList.toggle("active");
        const isOpen = navbar.classList.contains("active");

        menuIcon.classList.toggle("bx-menu", !isOpen);
        menuIcon.classList.toggle("bx-x", isOpen);
    }

    menuBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleMenu();
    });

    document.addEventListener("click", (e) => {
        if (!navbar.contains(e.target) && !menuBtn.contains(e.target)) {
            navbar.classList.remove("active");
            menuIcon.classList.add("bx-menu");
            menuIcon.classList.remove("bx-x");
        }
    });
});// ACTIVE NAV — CLICK + SCROLL
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar a");

// Click active
navLinks.forEach(link => {
    link.addEventListener("click", function () {
        navLinks.forEach(nav => nav.classList.remove("active"));
        this.classList.add("active");
    });
});
// SCROLL ACTIVE NAVIGATION HIGHLIGHT
document.addEventListener("DOMContentLoaded", () => {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".navbar a");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const id = entry.target.getAttribute("id");
        const link = document.querySelector(`.navbar a[href="#${id}"]`);

        if (entry.isIntersecting) {
          navLinks.forEach((a) => a.classList.remove("active"));
          link.classList.add("active");
        }
      });
    },
    {
      threshold: 0.35,
      rootMargin: "0px 0px -20% 0px",
    }
  );

  sections.forEach((section) => observer.observe(section));
});
