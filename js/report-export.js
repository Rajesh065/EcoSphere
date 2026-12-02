document.addEventListener("DOMContentLoaded", () => {
  const button = document.createElement("button");

  button.type = "button";
  button.textContent = "Download Carbon Report (CSV)";
  button.className =
    "px-4 py-3 rounded-xl bg-emerald-600 text-white font-medium";

  const main = document.querySelector("main");
  if (!main) return;

  main.prepend(button);

  button.addEventListener("click", () => {
    let logs = [];

    try {
      logs = JSON.parse(localStorage.getItem("ecosphere_logs") || "[]");
      if (!Array.isArray(logs)) logs = [];
    } catch {}

    const columns = ["label", "detail", "emission", "time", "cat"];

    const escapeCSV = value =>
      '"' + String(value ?? "").replace(/"/g, '""') + '"';

    const rows = [
      columns.join(","),
      ...logs.map(item =>
        columns.map(column => escapeCSV(item[column])).join(",")
      )
    ];

    const blob = new Blob([rows.join("\r\n")], {
      type: "text/csv;charset=utf-8"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "ecosphere-carbon-report.csv";
    link.click();

    URL.revokeObjectURL(url);
  });
});
