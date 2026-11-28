// Рисует вывеску/баннер на <canvas>: госязык (кыргызский) сверху и крупнее, официальный (русский) ниже.
// drawSign(canvas, {kg, ru, sub, style, w, h})
window.SIGN_STYLES = {
  dark:   { bg: "#14213d", kg: "#ffffff", ru: "#c9d3ea", sub: "#fca311", line: "#fca311" },
  light:  { bg: "#fbf7ef", kg: "#1b1b1b", ru: "#5c5648", sub: "#b5541c", line: "#b5541c" },
  green:  { bg: "#0f5c45", kg: "#ffffff", ru: "#cfe9df", sub: "#ffd166", line: "#ffd166" },
  red:    { bg: "#9b1c1c", kg: "#ffffff", ru: "#f6d5d5", sub: "#ffe08a", line: "#ffe08a" },
  pink:   { bg: "#fde8ee", kg: "#5a1430", ru: "#8a4a62", sub: "#c2185b", line: "#c2185b" }
};

window.drawSign = function (canvas, o) {
  const W = o.w || 1600, H = o.h || 600, S = window.SIGN_STYLES[o.style] || window.SIGN_STYLES.dark;
  canvas.width = W; canvas.height = H;
  const c = canvas.getContext("2d");
  c.fillStyle = S.bg; c.fillRect(0, 0, W, H);
  const pad = Math.round(W * 0.06);
  // рамка-акцент
  c.strokeStyle = S.line; c.lineWidth = Math.max(4, W * 0.004);
  c.strokeRect(pad / 2, pad / 2, W - pad, H - pad);

  const fit = (text, weight, maxSize, maxW, family) => {
    let size = maxSize;
    do { c.font = `${weight} ${size}px ${family}`; size -= 2; } while (c.measureText(text).width > maxW && size > 10);
    return size + 2;
  };
  const FAM = '"Rubik", "Segoe UI", Arial, sans-serif';
  const maxW = W - pad * 2.2;
  const kg = (o.kg || "").trim(), ru = (o.ru || "").trim(), sub = (o.sub || "").trim();
  const kgSize = fit(kg, 800, Math.round(H * 0.34), maxW, FAM);
  const ruSize = Math.min(fit(ru, 600, Math.round(H * 0.17), maxW, FAM), Math.round(kgSize * 0.62));
  const subSize = sub ? Math.min(fit(sub, 600, Math.round(H * 0.09), maxW, FAM), Math.round(ruSize * 0.75)) : 0;
  const gap = H * 0.05;
  const total = kgSize + (ru ? gap + ruSize : 0) + (sub ? gap * 1.4 + subSize : 0);
  let y = (H - total) / 2;
  c.textAlign = "center"; c.textBaseline = "top";
  c.fillStyle = S.kg; c.font = `800 ${kgSize}px ${FAM}`; c.fillText(kg, W / 2, y); y += kgSize;
  if (ru) { y += gap; c.fillStyle = S.ru; c.font = `600 ${ruSize}px ${FAM}`; c.fillText(ru, W / 2, y); y += ruSize; }
  if (sub) {
    y += gap * 0.7;
    c.fillStyle = S.line; c.fillRect(W / 2 - W * 0.06, y, W * 0.12, Math.max(3, H * 0.008)); y += gap * 0.7;
    c.fillStyle = S.sub; c.font = `600 ${subSize}px ${FAM}`; c.fillText(sub, W / 2, y);
  }
};
