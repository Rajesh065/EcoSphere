document.addEventListener("DOMContentLoaded", () => {
  const key = "ecosphere_action_plan";

  function getPlan() {
    try {
      const value = JSON.parse(localStorage.getItem(key) || "[]");
      return Array.isArray(value) ? value : [];
    } catch {
      return [];
    }
  }

  const headings = [...document.querySelectorAll("h2, h3")]
    .filter(item => item.closest("main"));

  headings.forEach((heading, index) => {
    const name = heading.textContent.trim();
    if (!name) return;

    const button = document.createElement("button");
    button.type = "button";
    button.textContent = getPlan().includes(name)
      ? "Saved to action plan"
      : "Save to action plan";
    button.className =
      "mt-2 px-3 py-2 rounded-lg text-sm border border-emerald-500 text-emerald-700";

    button.addEventListener("click", () => {
      const plan = getPlan();
      if (!plan.includes(name)) plan.push(name);

      try {
        localStorage.setItem(key, JSON.stringify(plan));
        button.textContent = "Saved to action plan";
        button.disabled = true;
      } catch {
        if (window.EcoSphere) {
          EcoSphere.showToast("Unable to save action plan.", "error");
        }
      }
    });

    heading.insertAdjacentElement("afterend", button);
  });
});
