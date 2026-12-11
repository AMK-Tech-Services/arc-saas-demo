const modal = document.getElementById("signup-modal");
const openButtons = document.queryAll ? document.querySelectorAll("[data-open-modal]") : document.querySelectorAll("[data-open-modal]");

openButtons.forEach((button) => {
  button.addEventListener("click", () => {
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.getElementById("work-email").focus();
  });
});

document.querySelector(".modal-close").addEventListener("click", closeModal);
modal.addEventListener("click", (event) => {
  if (event.target === modal) closeModal();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeModal();
});
function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

// Keep the demo functional without a backend.
document.getElementById("signup-form").onsubmit = (event) => {
  event.preventDefault();
  const button = event.currentTarget.querySelector("button");
  button.textContent = "Workspace created ✓";
  button.disabled = true;
  setTimeout(closeModal, 900);
};

document.querySelector(".menu-button").addEventListener("click", (event) => {
  const nav = document.querySelector(".nav");
  nav.classList.toggle("open");
  event.currentTarget.setAttribute("aria-expanded", nav.classList.contains("open"));
});

document.querySelectorAll(".side-item[data-view]").forEach((item) => {
  item.addEventListener("click", () => {
    document.querySelectorAll(".side-item").forEach((button) => button.classList.remove("active"));
    item.classList.add("active");
    const titles = {
      overview: "Good morning, Alex",
      analytics: "Performance overview",
      team: "Your team",
      tasks: "Project tasks"
    };
    document.getElementById("app-title").textContent = titles[item.dataset.view];
  });
});

document.getElementById("range-select").addEventListener("change", (event) => {
  const amount = { week: "$48,290", month: "$184,620", year: "$1.2M" }[event.target.value];
  document.querySelector(".chart-card .card-header strong").textContent = amount;
});

document.getElementById("watch-demo").addEventListener("click", () => {
  document.querySelector(".dashboard-shell").animate(
    [
      { transform: "perspective(1200px) rotateY(-2deg) scale(1)" },
      { transform: "perspective(1200px) rotateY(0deg) scale(1.025)" },
      { transform: "perspective(1200px) rotateY(-2deg) scale(1)" }
    ],
    { duration: 700, easing: "ease-out" }
  );
});
