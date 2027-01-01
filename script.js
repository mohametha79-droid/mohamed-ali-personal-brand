// Update the contact and social links below before publishing.
const siteSettings = {
  linkedin: "https://so.linkedin.com/in/mohamed-ali-6a7942360",
  github: "https://github.com/mohametha79-droid",
  facebook: "https://www.facebook.com/share/156JkX72Q5p/",
  tiktok: "https://tiktok.com/@fagaare2",
  instagram: "https://www.instagram.com/giraffe.16213311?hvrq=MmViZjJ1aDdweWs1",
  whatsapp: "https://wa.me/252638140667",
  youtube: "https://www.youtube.com/@SAHAN-MUSIC1"
};

document.getElementById("year").textContent = new Date().getFullYear();

const socialTargets = {
  LinkedIn: siteSettings.linkedin,
  GitHub: siteSettings.github,
  Facebook: siteSettings.facebook,
  TikTok: siteSettings.tiktok,
  Instagram: siteSettings.instagram,
  WhatsApp: siteSettings.whatsapp,
  YouTube: siteSettings.youtube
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



// Light / dark appearance
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("ma-theme");
const preferredDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  if (themeToggle) {
    const dark = theme === "dark";
    themeToggle.innerHTML = `<span class="theme-icon" aria-hidden="true">${dark ? "☀" : "☾"}</span><span class="theme-label">${dark ? "Light" : "Dark"}</span>`;
    themeToggle.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
  }
}
applyTheme(savedTheme || (preferredDark ? "dark" : "light"));
themeToggle?.addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  localStorage.setItem("ma-theme", next);
  applyTheme(next);
});

// Accent colour selector. The selected palette is remembered on this device.
const paletteButtons = document.querySelectorAll("[data-palette]");
function applyPalette(palette) {
  const allowed = ["blue", "teal", "violet", "amber"];
  const selected = allowed.includes(palette) ? palette : "blue";
  document.documentElement.dataset.palette = selected;
  paletteButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.palette === selected));
  });
}
applyPalette(localStorage.getItem("ma-palette") || "blue");
paletteButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const palette = button.dataset.palette;
    localStorage.setItem("ma-palette", palette);
    applyPalette(palette);
  });
});
