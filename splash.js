// 알갱이가 흩뿌려져 퍼진 배경. 커서(터치) 주변의 알갱이는 하얗게 밝아짐
(() => {
  const canvas = document.getElementById("paint");
  const ctx = canvas.getContext("2d");
  const RADIUS = 230; // 밝아지는 범위 (px)
  const green = document.createElement("canvas"); // 미리 그려 둔 초록 알갱이
  const white = document.createElement("canvas"); // 같은 모양의 흰색
  const spot = document.createElement("canvas"); // 커서 주변만 잘라낸 흰색
  let width = 0, height = 0, ratio = 1, cursor = null, waiting = false;

  // 새로고침해도 같은 모양이 나오도록 고정된 난수 사용
  let seed;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const between = (a, b) => a + random() * (b - a);

  function grain(c, x, y, size, alpha) {
    c.globalAlpha = alpha;
    c.beginPath();
    c.arc(x, y, size, 0, Math.PI * 2);
    c.fill();
  }

  // 한 지점에서 알갱이가 퍼져 나간 모양: 중심은 빽빽하고 멀수록 성기고 작아짐
  function burst(c, x, y, r, count, alpha) {
    // 방향마다 퍼진 거리를 다르게 해서 동그랗게 뭉치지 않게 함
    const reach = Array.from({ length: 24 }, () => between(0.45, 1.7));
    for (let i = 0; i < count; i++) {
      const turn = random() * reach.length;
      const k = Math.floor(turn), mix = turn - k;
      const stretch = reach[k] * (1 - mix) + reach[(k + 1) % reach.length] * mix;
      const angle = (turn / reach.length) * Math.PI * 2;
      const spread = random() ** 1.05;
      const far = r * stretch * spread * 3.8 + between(-6, 6);
      const size = random() ** 6 * 2.8 * (1 - spread * 0.6) + 0.5;
      grain(c, x + Math.cos(angle) * far, y + Math.sin(angle) * far, size, alpha * (1 - spread * 0.65) * between(0.5, 1));
    }
  }

  function paint() {
    seed = 20261207;
    const c = green.getContext("2d");
    for (const layer of [green, white, spot]) {
      layer.width = width * ratio;
      layer.height = height * ratio;
    }
    c.setTransform(ratio, 0, 0, ratio, 0, 0);
    c.fillStyle = "#2bc574";
    const unit = Math.max(90, Math.min(width, height) * 0.2);
    const density = (unit / 160) ** 2; // 작은 화면에서는 알갱이 수를 줄임
    const bursts = [
      [0.88, 0.18, 1, 3400],
      [0.04, 0.92, 1.15, 3200],
      [0.7, 0.82, 0.55, 1100],
      [0.1, 0.1, 0.4, 600],
    ];
    for (const [px, py, scale, count] of bursts) {
      burst(c, width * px, height * py, unit * scale, Math.round(count * Math.max(0.45, density)), 0.9);
    }
    // 화면 전체에 옅게 퍼진 알갱이
    const count = Math.round((width * height) / 1400);
    for (let i = 0; i < count; i++) {
      grain(c, random() * width, random() * height, random() ** 6 * 2 + 0.5, between(0.15, 0.6));
    }
    const w = white.getContext("2d");
    w.drawImage(green, 0, 0);
    w.globalCompositeOperation = "source-in";
    w.fillStyle = "#fff";
    w.fillRect(0, 0, white.width, white.height);
  }

  function show() {
    waiting = false;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(green, 0, 0);
    if (!cursor) return;
    const s = spot.getContext("2d");
    const x = cursor.x * ratio, y = cursor.y * ratio;
    const fade = s.createRadialGradient(x, y, 0, x, y, RADIUS * ratio);
    fade.addColorStop(0, "rgba(0,0,0,1)");
    fade.addColorStop(1, "rgba(0,0,0,0)");
    s.globalCompositeOperation = "copy";
    s.drawImage(white, 0, 0);
    s.globalCompositeOperation = "destination-in";
    s.fillStyle = fade;
    s.fillRect(0, 0, spot.width, spot.height);
    ctx.drawImage(spot, 0, 0);
  }

  function resize() {
    // 캔버스의 CSS 크기를 그대로 사용. 크기가 같으면(주소창만 움직이면) 다시 그리지 않음
    const nextWidth = canvas.clientWidth, nextHeight = canvas.clientHeight;
    if (nextWidth === width && nextHeight === height) return;
    width = nextWidth;
    height = nextHeight;
    ratio = Math.min(devicePixelRatio || 1, 2);
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    paint();
    show();
  }

  function light(point) {
    cursor = { x: point.clientX, y: point.clientY };
    document.documentElement.style.setProperty("--mx", cursor.x + "px");
    document.documentElement.style.setProperty("--my", cursor.y + "px");
    document.documentElement.classList.add("pointing");
    if (!waiting) {
      waiting = true;
      requestAnimationFrame(show);
    }
  }

  addEventListener("pointermove", light, { passive: true });
  addEventListener("pointerdown", light, { passive: true });
  addEventListener("touchmove", (event) => light(event.touches[0]), { passive: true });
  addEventListener("resize", resize);
  resize();
})();
