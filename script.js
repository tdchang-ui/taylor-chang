const tabLinks = document.querySelectorAll(".tab-link");
const tabContents = document.querySelectorAll(".tab-content");

tabLinks.forEach(link => {
  link.addEventListener("click", () => {
    const target = link.dataset.tab;

    tabLinks.forEach(l => l.classList.remove("active"));
    tabContents.forEach(c => c.classList.remove("active"));

    link.classList.add("active");
    document.getElementById(target).classList.add("active");

    history.replaceState(null, "", `#${target}`);
  });
});

function activateTabFromHash() {
  const hash = window.location.hash.replace("#", "");
  const link = document.querySelector(`.tab-link[data-tab="${hash}"]`);
  if (link) link.click();
}

window.addEventListener("hashchange", activateTabFromHash);
activateTabFromHash();

document.getElementById("year").textContent = new Date().getFullYear();
