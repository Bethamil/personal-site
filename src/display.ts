// Project a moving height field onto the instrument's glass.
export function display() {
  const screen = document.querySelector<HTMLButtonElement>("#screen")!;
  const canvas = screen.querySelector("canvas")!;
  const ctx = canvas.getContext("2d")!;
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let paused = motion.matches,
    visible = false,
    frame = 0,
    last = 0,
    t = 0,
    page = "home",
    px = 0.5,
    py = 0.5;
  function paint() {
    if (!visible) return;
    const w = canvas.width,
      h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    // Compute each vertex once, then connect both directions of the mesh.
    const cols = 64,
      rows = 30;
    const grid: number[][] = [];
    ctx.lineWidth = Math.max(0.95, w * 0.00185);
    for (let j = 0; j <= rows; j++) {
      const z = j / rows;
      const line: number[] = [];
      grid.push(line);
      ctx.beginPath();
      for (let i = 0; i <= cols; i++) {
        const u = i / cols,
          x = (u - 0.5) * (0.9 + z * 1.35) + 0.5;
        const a = (u - 0.5) * 12,
          b = z * 8 - t;
        const swell =
          Math.sin(a * 1.35 + t * 0.53) * Math.cos(b) +
          0.5 * Math.sin(2 * a - b + t * 0.31);
        const peak = Math.exp(
          -((u - px) ** 2 * 20 + (z - py * 0.65) ** 2 * 13),
        );
        const radius = Math.hypot(a, (z - 0.4) * 10);
        let shape = swell;
        if (page === "about") shape = Math.cos(radius * 2 - t * 2) * 1.3;
        if (page === "work")
          shape = Math.cos(a * 0.8 + t) * Math.sin(b * 1.6) * 1.5;
        if (page === "process") shape = Math.sin(a + b) * 1.6;
        if (page === "products") shape = Math.round(swell * 3) * 0.35;
        if (page === "open")
          shape = Math.sin(a * 2 + b) * Math.cos(a - b) * 1.7;
        if (page === "projects")
          shape = Math.abs(Math.sin(a + t) * Math.cos(b)) * 2;
        if (page === "contact")
          shape = Math.cos(a * 2 - t) * Math.exp(-((z - 0.4) ** 2) * 28) * 1.8;
        const level = shape * 0.085 + peak * 0.31;
        const y = 0.42 + 0.65 * z - level * (1 - z ** 3);
        line.push(x * w, y * h);
        ctx.lineTo(x * w, h * y);
      }
      ctx.strokeStyle = "rgba(255,118,5," + (0.78 + z * 0.22) + ")";
      ctx.fillStyle = "#160c04";
      ctx.lineTo(w * 1.5, h * 2);
      ctx.lineTo(-w, h * 2);
      ctx.fill();
      ctx.stroke();
      if (j > 0) {
        ctx.beginPath();
        for (let i = 0; i <= cols * 2; i += 4) {
          ctx.moveTo(grid[j - 1][i], grid[j - 1][i + 1]);
          ctx.lineTo(line[i], line[i + 1]);
        }
        ctx.strokeStyle = "#ff7700ce";
        ctx.stroke();
      }
    }
    ctx.fillStyle = "#ff991e";
    for (const x of [0.055, 0.945])
      for (const y of [0.09, 0.91]) {
        ctx.fillRect(w * x - w * 0.02, h * y - 1, w * 0.04, 2);
        ctx.fillRect(w * x - 1, h * y - w * 0.02, 2, w * 0.04);
      }
  }
  function animate(now: number) {
    if (now - last > 32) {
      t += Math.min(0.08, (now - last) / 1000);
      last = now;
      paint();
    }
    frame = requestAnimationFrame(animate);
  }
  function update() {
    cancelAnimationFrame(frame);
    screen.toggleAttribute("data-paused", paused);
    screen.title = paused ? "Play animation" : "Pause animation";
    screen.setAttribute("aria-label", screen.title);
    screen.querySelector("span")!.textContent = paused ? "▶" : "";
    paint();
    if (visible && !paused) frame = requestAnimationFrame(animate);
  }
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  }).observe(screen);
  new ResizeObserver(() => {
    canvas.width = Math.round(
      canvas.clientWidth * Math.min(devicePixelRatio, 2),
    );
    canvas.height = Math.round(
      canvas.clientHeight * Math.min(devicePixelRatio, 2),
    );
    paint();
  }).observe(screen);
  screen.onpointermove = (e) => {
    const r = screen.getBoundingClientRect();
    px = (e.clientX - r.left) / r.width;
    py = (e.clientY - r.top) / r.height;
  };
  screen.onclick = () => {
    paused = !paused;
    update();
  };
  motion.onchange = () => {
    paused = motion.matches;
    update();
  };
  update();
  return (chapter: string) => {
    page = chapter;
    paint();
  };
}
