document.addEventListener("DOMContentLoaded", () => {
  const key = "ecosphere_joined_challenges";

  document.querySelectorAll("button").forEach(button => {
    if (!/challenge/i.test(button.textContent)) return;

    button.addEventListener("click", () => {
      let joined = [];

      try {
        joined = JSON.parse(localStorage.getItem(key) || "[]");
        if (!Array.isArray(joined)) joined = [];
      } catch {}

      const name =
        button.closest("section, article, div")?.querySelector("h2, h3")
          ?.textContent.trim() || button.textContent.trim();

      if (!joined.includes(name)) joined.push(name);

      try {
        localStorage.setItem(key, JSON.stringify(joined));
        button.textContent = "Challenge joined";
        button.disabled = true;
      } catch {
        if (window.EcoSphere) {
          EcoSphere.showToast("Unable to save participation.", "error");
        }
      }
    });
  });
});
