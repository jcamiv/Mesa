(() => {
  const root = document.documentElement;
  const storageKey = "mesa-theme";
  const storedTheme = window.localStorage.getItem(storageKey);
  let activeTheme =
    storedTheme === "light" || storedTheme === "dark"
      ? storedTheme
      : window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";

  const applyTheme = () => {
    root.classList.remove("theme--light", "theme--dark");
    root.classList.add(`theme--${activeTheme}`);

    document.querySelectorAll(".theme-toggle").forEach((toggle) => {
      toggle.setAttribute("aria-checked", String(activeTheme === "dark"));
    });
  };

  applyTheme();

  document.addEventListener("DOMContentLoaded", () => {
    applyTheme();

    document.querySelectorAll(".theme-toggle").forEach((toggle) => {
      toggle.addEventListener("click", () => {
        activeTheme = activeTheme === "dark" ? "light" : "dark";
        window.localStorage.setItem(storageKey, activeTheme);
        applyTheme();
      });
    });
  });
})();
