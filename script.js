const navToggle = document.querySelector(".nav-toggle");
const navList = document.querySelector(".nav-list");
const header = document.querySelector(".site-header");

if (navToggle && navList) {
  navToggle.addEventListener("click", () => {
    navList.classList.toggle("open");
  });

  navList.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navList.classList.remove("open");
    });
  });
}

window.addEventListener("scroll", () => {
  if (window.scrollY > 16) {
    document.body.classList.add("nav-scrolled");
  } else {
    document.body.classList.remove("nav-scrolled");
  }
});

const revealElements = document.querySelectorAll(".reveal");

if (revealElements.length) {
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
    }
  );

  revealElements.forEach((el) => observer.observe(el));
}
