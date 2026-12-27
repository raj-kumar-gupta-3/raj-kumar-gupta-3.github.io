const button = document.getElementById("menu-button");
const menu = document.getElementById("menu");

function setMenu(open) {
  menu.classList.toggle("open", open);
  button.setAttribute("aria-expanded", String(open));
}

button.addEventListener("click", () => setMenu(!menu.classList.contains("open")));

menu.addEventListener("click", (event) => {
  if (event.target.tagName === "A") setMenu(false);
});

document.getElementById("year").textContent = new Date().getFullYear();