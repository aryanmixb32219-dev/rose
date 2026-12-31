const cream = "#fff4e5",
  blush = "#ffacbd";
function words(
  s,
  x,
  y,
  font,
  color = cream,
  strength = 1,
  spacing = 0,
  maxWidth = 950,
) {
  if (strength <= 0) return;
  c.save();
  c.textAlign = "center";
  c.font = font;
  c.letterSpacing = spacing + "px";
  c.fillStyle = color;
  c.globalAlpha = clamp(strength);
  c.shadowColor = "#ef548ca1";
  c.shadowBlur = 18;
  c.fillText(s, x, y, maxWidth);
  c.restore();
}
function intro(t) {
  let a = 1 - S(3.29, 3.92, t);
  const shade = c.createLinearGradient(0, 0, 0, 584);
  shade.addColorStop(0, "#0a061355");
  shade.addColorStop(0.78, "#0a051757");
  shade.addColorStop(1, "#0d071800");
  c.save();
  c.globalAlpha = a;
  c.fillStyle = shade;
  c.fillRect(0, 0, W, 584);
  c.restore();
  c.save();
  c.globalAlpha = a;
  c.translate(540, 295 - 5 * t);
  c.scale(0.96 + 0.018 * t, 0.96 + 0.018 * t);
  c.translate(-540, -295);
  let v = -18 + S(0.0, 0.82, t) * 18;
  c.fillStyle = "#ffb48e";
  gleam(c, 425, 165 + v, 9, 0.07 * t);
  gleam(c, 655, 165 + v, 9, 0.07 * t);
  words("POV", 545, 177 + v, "bold 32px Arial", blush, a, 11);
  words(
    "I coded you a rose that says",
    540,
    272 + v,
    "76px Instrument",
    cream,
    a,
  );
  words("“you are the best person”", 540, 409 + v, "italic 148px Instrument", "#ffc7ce", a);
  words("in 143 languages.", 540, 502 + v, "76px Instrument", cream, a);
  c.restore();
}
function titles(t) {
  if (t < 3.92) intro(t);
}
