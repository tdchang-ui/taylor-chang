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

const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  status.textContent = "Thanks! This form isn't connected to a server yet, so wire it up to an email service or backend to actually receive messages.";
  form.reset();
});
