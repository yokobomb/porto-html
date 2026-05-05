const menuButton = document.querySelector(".menu-toggle");
const primaryMenu = document.querySelector("#primary-menu");

if (menuButton && primaryMenu) {
  menuButton.addEventListener("click", () => {
    const isOpen = primaryMenu.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  });

  primaryMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      primaryMenu.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open menu");
    });
  });
}
