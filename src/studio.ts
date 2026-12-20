import { display } from "./display";
const get = (selector: string) =>
  document.querySelector<HTMLElement>(selector)!;
const all = (selector: string) =>
  Array.from(document.querySelectorAll<HTMLElement>(selector));
const pages = all(".story section");
const keys = all(".keys button");
const meter = all(".meter button");
const toggle = get("#switch");
const dial = get("#dial");
const sound = get("#sound");
const panelToggle = get("#panel-toggle");
const panel = get("#instrument");
function setPanel(open: boolean) {
  panel.classList.toggle("folded", !open);
  panelToggle.setAttribute("aria-expanded", String(open));
  panelToggle.setAttribute(
    "aria-label",
    open ? "Hide instrument" : "Show instrument",
  );
}
panelToggle.onclick = () => setPanel(panel.classList.contains("folded"));
const chapter = (id: string) =>
  Math.max(
    0,
    pages.findIndex((page) => page.id === id),
  );
let current = 0,
  mode = 0,
  angle = -120;
let destination: number | null = null;
let audio: AudioContext | undefined;
let enabled = false;
function tick() {
  if (!enabled || !audio) return;
  const osc = audio.createOscillator(),
    gain = audio.createGain(),
    now = audio.currentTime;
  osc.type = "triangle";
  osc.frequency.setValueAtTime(930, now);
  osc.frequency.exponentialRampToValueAtTime(90, now + 0.03);
  gain.gain.setValueAtTime(0.17, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);
  osc.connect(gain).connect(audio.destination);
  osc.start();
  osc.stop(now + 0.06);
}
sound.onclick = () => {
  if (!audio) audio = new AudioContext();
  enabled = !enabled;
  if (enabled) void audio.resume();
  sound.setAttribute("aria-pressed", String(enabled));
  sound.title = enabled ? "Mute click sounds" : "Enable click sounds";
  hint(enabled ? "Sound on" : "Sound off");
  tick();
};
let timer = 0;
function hint(text: string) {
  clearTimeout(timer);
  get(".hint").textContent = text;
  timer = window.setTimeout(() => (get(".hint").textContent = ""), 1700);
}
const screen = display();
function render(index: number) {
  const delta = index - current;
  angle +=
    ((delta - pages.length * Math.round(delta / pages.length)) * 360) /
    pages.length;
  current = index;
  const page = pages[index];
  mode = Math.floor(index / keys.length);
  toggle.setAttribute("aria-checked", String(Boolean(mode)));
  get(".unit").classList.toggle("second", Boolean(mode));
  keys.forEach((key, i) => {
    const target = mode * keys.length + i;
    const number = String(target + 1).padStart(2, "0");
    key.querySelector("span")!.textContent = number;
    key.title = number + " · " + pages[target].dataset.name;
    key.setAttribute("aria-label", key.title);
    key.setAttribute("aria-pressed", String(target === index));
  });
  meter.forEach((item, i) => {
    item.classList.toggle("active", i <= index);
    item.setAttribute("aria-label", pages[i].dataset.name!);
    item.setAttribute("aria-current", i === index ? "step" : "false");
  });
  const name = page.dataset.name!;
  get("#chapter").textContent = name;
  get("#number").textContent = "0" + (index + 1);
  dial.style.setProperty("--angle", angle + "deg");
  dial.setAttribute("aria-label", name + ". Turn to change chapter");
  screen(page.id);
}
// Keep the reading position stable when the mobile controls fold away.
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const header = get("header");
const studio = get(".studio");
const story = get(".story");
// Use the intro itself as the reference so resizing the panel never
// moves the point at which the transition finishes.
function sync() {
  const intro = pages[0].getBoundingClientRect();
  const fraction = Math.min(
    1,
    Math.max(0, (header.offsetHeight - intro.top) / (intro.height * 0.8)),
  );
  const compact = reduced.matches
    ? Number(fraction >= 0.5)
    : fraction * fraction * (3 - 2 * fraction);
  studio.style.setProperty("--compact", String(compact));
  const bottom =
    window.innerHeight - parseFloat(getComputedStyle(studio).paddingBottom);
  const mobile = panelToggle.offsetWidth > 0;
  const middle = mobile
    ? header.offsetHeight + Math.min(intro.height, story.clientHeight) / 2
    : (header.offsetHeight + bottom) / 2;
  const index = pages.findIndex(
    (p) => p.getBoundingClientRect().bottom > middle,
  );
  if (index >= 0 && index !== current) {
    if (destination === null) setPanel(index === 0);
    render(index);
  }
}
function go(index: number, keepOpen = false) {
  index = (index + pages.length) % pages.length;
  setPanel(keepOpen || index === 0);
  const page = pages[index];
  if (location.hash !== "#" + page.id)
    history.pushState(null, "", "#" + page.id);
  destination = index;
  tick();
  page.scrollIntoView({
    behavior: reduced.matches ? "instant" : "smooth",
    block: "start",
  });
  sync();
  if (Math.abs(page.getBoundingClientRect().top - header.offsetHeight) < 1)
    destination = null;
}
function restore() {
  destination = null;
  const index = chapter(location.hash.slice(1));
  setPanel(index === 0);
  render(index);
  pages[index].scrollIntoView({ block: "start", behavior: "instant" });
  sync();
}
window.addEventListener("popstate", restore);
window.addEventListener("resize", sync);
reduced.addEventListener("change", sync);
let scrollTimer = 0;
function finishScroll() {
  clearTimeout(scrollTimer);
  destination = null;
  sync();
  const hash = "#" + pages[current].id;
  if (location.hash !== hash) history.replaceState(null, "", hash);
}
function trackScroll() {
  sync();
  // Older Safari versions don't dispatch scrollend on an overflow container.
  clearTimeout(scrollTimer);
  scrollTimer = window.setTimeout(finishScroll, 180);
}
for (const target of [document, story]) {
  target.addEventListener("scroll", trackScroll, { passive: true });
  target.addEventListener("scrollend", finishScroll);
}
document.addEventListener("click", (event) => {
  const link = (event.target as Element).closest("a");
  if (
    !link ||
    link.origin !== location.origin ||
    link.pathname !== "/" ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  )
    return;
  event.preventDefault();
  const hash = link.hash.slice(1);
  go(chapter(hash));
});
keys.forEach((key, i) => {
  key.onclick = () => go(mode * keys.length + i);
  key.onpointerenter = () => hint(key.title);
  key.onfocus = () => hint(key.title);
});
meter.forEach((item, i) => (item.onclick = () => go(i)));
get("#reset").onclick = () => {
  go(0);
};
get("#next").onclick = () => go((destination ?? current) + 1);
get("#prev").onclick = () => go((destination ?? current) - 1);
function side(n: number) {
  go(n * keys.length + (current % keys.length), true);
}
all("[data-side]").forEach((btn, i) => (btn.onclick = () => side(i)));
let startX = 0;
toggle.onpointerdown = (e) => {
  startX = e.clientX;
  toggle.setPointerCapture(e.pointerId);
};
toggle.onpointermove = (e) => {
  if (!toggle.hasPointerCapture(e.pointerId)) return;
  const bounds = toggle.getBoundingClientRect();
  const x = Math.min(
    0.73,
    Math.max(0, (e.clientX - bounds.left) / bounds.width - 0.135),
  );
  get("#switch span").style.transform =
    "translateX(" + x * toggle.clientWidth + "px)";
};
toggle.onpointercancel = () =>
  get("#switch span").style.removeProperty("transform");
toggle.onpointerup = (e) => {
  get("#switch span").style.removeProperty("transform");
  const rect = toggle.getBoundingClientRect();
  side(
    Math.abs(e.clientX - startX) < 5
      ? 1 - mode
      : Number(e.clientX > rect.left + rect.width / 2),
  );
};
toggle.onclick = (e) => {
  if (!e.detail) side(1 - mode);
};
toggle.onkeydown = (e) => {
  if (["ArrowRight", "ArrowLeft"].includes(e.key)) {
    e.preventDefault();
    side(Number(e.key === "ArrowRight"));
  }
};
let lastAngle = 0,
  turn = 0,
  moved = false;
function direction(e: PointerEvent) {
  const r = dial.getBoundingClientRect();
  return Math.atan2(
    e.clientY - r.top - r.height / 2,
    e.clientX - r.left - r.width / 2,
  );
}
dial.onpointerenter = () => hint("Turn or click to change chapter");
dial.onpointerdown = (e) => {
  dial.setPointerCapture(e.pointerId);
  lastAngle = direction(e);
  turn = 0;
  moved = false;
};
dial.onpointermove = (e) => {
  if (!dial.hasPointerCapture(e.pointerId)) return;
  const a = direction(e),
    diff = a - lastAngle;
  lastAngle = a;
  turn += Math.atan2(Math.sin(diff), Math.cos(diff));
  if (Math.abs(turn) > 0.62) {
    moved = true;
    go((destination ?? current) + Math.sign(turn));
    turn = 0;
  }
};
dial.onclick = (e) => {
  if (!moved || !e.detail) go((destination ?? current) + 1);
};
dial.onkeydown = (e) => {
  if (e.key.startsWith("Arrow")) {
    e.preventDefault();
    go(
      (destination ?? current) +
        (["ArrowRight", "ArrowUp"].includes(e.key) ? 1 : -1),
    );
  }
};
document.body.classList.add("ready");
restore();
document.addEventListener("keydown", (event) => {
  if (
    event.target instanceof HTMLSelectElement ||
    event.defaultPrevented ||
    event.metaKey ||
    event.ctrlKey ||
    event.altKey ||
    event.shiftKey
  )
    return;
  if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
    event.preventDefault();
    go((destination ?? current) + (event.key === "ArrowRight" ? 1 : -1));
  }
});
