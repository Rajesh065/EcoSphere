document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("logForm");
  if (!form) return;

  form.addEventListener("submit", event => {
    const fields = [...form.querySelectorAll("input, select")];

    for (const field of fields) {
      if (field.type === "number") {
        const value = Number(field.value);

        if (field.value.trim() === "" ||
            !Number.isFinite(value) || value < 0) {
          event.preventDefault();
          field.setCustomValidity("Enter a valid non-negative number.");
          field.reportValidity();
          return;
        }
      }
    }
  }, true);

  form.addEventListener("input", event => {
    event.target.setCustomValidity("");
  });
});
