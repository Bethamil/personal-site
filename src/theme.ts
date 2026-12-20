const picker = document.querySelector<HTMLSelectElement>(
  ".theme-picker select",
)!;
const root = document.documentElement;
const key = "bloem.theme";
const system = matchMedia("(prefers-color-scheme: dark)");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const themeColor = document.querySelector<HTMLMetaElement>(
  'meta[name="theme-color"]',
)!;

function illuminate(dark: boolean) {
  if (reduced.matches) return;
  const screen = document.querySelector("#screen canvas");
  if (screen && !screen.parentElement?.hasAttribute("data-paused")) {
    screen.animate(
      [
        { opacity: 1 },
        { opacity: 0.4, offset: 0.21 },
        { opacity: 0.94, offset: 0.38 },
        { opacity: 0.68, offset: 0.48 },
        { opacity: 1 },
      ],
      { duration: 430, easing: "ease-out" },
    );
  }
  document.querySelectorAll(".keys svg").forEach((icon, i) => {
    icon.animate(
      [
        { opacity: 0.45 },
        {
          opacity: 1,
          filter: "drop-shadow(0 0 7px #ff831a)",
          color: dark ? "#ffdf95" : "#ea6900",
        },
        { opacity: 1 },
      ],
      { duration: 430, delay: i * 65, easing: "ease-out" },
    );
  });
  document.querySelectorAll(".lights i, .glass svg").forEach((light) => {
    light.animate(
      [
        { filter: "brightness(.7)" },
        { filter: "brightness(1.7)" },
        { filter: "brightness(1)" },
      ],
      { duration: 540 },
    );
  });
}

function apply() {
  const dark =
    picker.value === "dark" || (picker.value === "system" && system.matches);
  const theme = dark ? "dark" : "light";
  if (root.dataset.theme === theme) return;
  root.dataset.theme = theme;
  themeColor.content = dark ? "#171615" : "#f0e7dc";
  illuminate(dark);
}
function restore() {
  let value: string | null = null;
  try {
    value = localStorage.getItem(key);
  } catch {}
  picker.value = value === "dark" || value === "light" ? value : "system";
  apply();
}
picker.addEventListener("change", () => {
  try {
    if (picker.value === "system") localStorage.removeItem(key);
    else localStorage.setItem(key, picker.value);
  } catch {}
  apply();
});
system.addEventListener("change", apply);
window.addEventListener("storage", (event) => {
  if (event.key === key || event.key === null) restore();
});
window.addEventListener("pageshow", restore);
restore();
