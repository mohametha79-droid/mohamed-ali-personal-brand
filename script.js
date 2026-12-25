// Update the contact and social links below before publishing.
const siteSettings = {
  email: "your-email@example.com",
  linkedin: "",
  github: "",
  facebook: ""
};

document.getElementById("year").textContent = new Date().getFullYear();

const emailButton = document.getElementById("emailButton");
const emailText = document.getElementById("emailText");
emailButton.href = `mailto:${siteSettings.email}`;
emailText.href = `mailto:${siteSettings.email}`;
emailText.textContent = siteSettings.email === "your-email@example.com"
  ? "Add your email address"
  : siteSettings.email;

const socialTargets = {
  LinkedIn: siteSettings.linkedin,
  GitHub: siteSettings.github,
  Facebook: siteSettings.facebook
};

document.querySelectorAll("[data-placeholder-link]").forEach((link) => {
  const platform = link.textContent.replace(" ↗", "").trim();
  const target = socialTargets[platform];
  if (target) {
    link.href = target;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  } else {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      alert(`Add your ${platform} profile link in script.js first.`);
    });
  }
});

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});
