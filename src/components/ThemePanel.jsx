import React, { useEffect, useState } from "react";

/* Client palette */
const PALETTE = {
  softGold: "#F6BD60",
  cream:    "#F7EDE2",
  blush:    "#F5CAC3",
  olive:    "#84A59D",
  coral:    "#F28482",
};

/* Hex → "h s% l%" for tailwind hsl(var(--x)) */
function hexToHslString(hex) {
  const c = hex.replace("#", "");
  const bigint = parseInt(c, 16);
  const r = (bigint >> 16) & 255, g = (bigint >> 8) & 255, b = bigint & 255;
  const r1 = r/255, g1 = g/255, b1 = b/255;
  const max = Math.max(r1,g1,b1), min = Math.min(r1,g1,b1);
  let h, s, l = (max + min) / 2;
  if (max === min) { h = s = 0; }
  else {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r1: h = (g1 - b1) / d + (g1 < b1 ? 6 : 0); break;
      case g1: h = (b1 - r1) / d + 2; break;
      case b1: h = (r1 - g1) / d + 4; break;
    }
    h /= 6;
  }
  return `${Math.round(h*360)} ${Math.round(s*100)}% ${Math.round(l*100)}%`;
}

/* Persist */
const KEY = "mp-theme-v1";

export default function ThemePanel() {
  const [dark, setDark] = useState(false);
  const [accent, setAccent] = useState(PALETTE.olive);
  const [bg, setBg] = useState(""); // empty = use CSS var background

  /* Load saved */
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem(KEY) || "{}");
    if (saved.dark !== undefined) setDark(!!saved.dark);
    if (saved.accent) setAccent(saved.accent);
    if (saved.bg !== undefined) setBg(saved.bg);
  }, []);

  /* Apply theme variables */
  useEffect(() => {
    const root = document.documentElement;

    // Dark / light toggle (warm dark already defined in index.css :root.dark)
    root.classList.toggle("dark", dark);

    // Accent drives --primary (and ring via CSS)
    const hsl = hexToHslString(accent);
    root.style.setProperty("--primary", hsl);
    root.style.setProperty("--ring", hsl);

    // Background color (optional override using hex; otherwise rely on CSS var)
    if (bg) {
      // If user picks a bg hex, convert to HSL variable so Tailwind utilities react
      root.style.setProperty("--background", hexToHslString(bg));
      // Auto-pick readable foreground (simple heuristic)
      const isLight =
        (() => {
          const c = bg.replace("#", "");
          const r = parseInt(c.substring(0,2),16);
          const g = parseInt(c.substring(2,4),16);
          const b = parseInt(c.substring(4,6),16);
          const lum = 0.2126*r + 0.7152*g + 0.0722*b;
          return lum > 150;
        })();
      root.style.setProperty("--foreground", isLight ? "220 9% 10%" : "0 0% 96%");
    }

    localStorage.setItem(KEY, JSON.stringify({ dark, accent, bg }));
  }, [dark, accent, bg]);

  const BG_OPTIONS = [
    PALETTE.softGold, PALETTE.cream, PALETTE.blush, PALETTE.olive, PALETTE.coral
  ];
  const ACCENT_OPTIONS = [
    PALETTE.olive, PALETTE.softGold, PALETTE.coral, PALETTE.blush, PALETTE.cream
  ];

  return (
    <div id="theme-panel">
      <div className="theme-panel-inner">
        <div className="theme-row">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium">Theme</p>
            <button
              onClick={() => setDark(d => !d)}
              className="px-3 py-1.5 text-sm rounded-md border border-[hsl(var(--border))] hover:bg-[hsl(var(--secondary))] transition"
            >
              {dark ? "Warm Dark" : "Light"}
            </button>
          </div>
        </div>

        <div className="theme-row">
          <p className="text-xs font-semibold opacity-80">Background</p>
          <div className="swatches">
            {BG_OPTIONS.map((c) => (
              <button
                key={c}
                className="swatch"
                style={{ background: c }}
                onClick={() => setBg(c)}
                aria-label={`Set background ${c}`}
              />
            ))}
            <button
              className="swatch"
              style={{ background: "transparent" }}
              onClick={() => setBg("")}
              aria-label="Reset to default background"
              title="Reset"
            />
          </div>
        </div>

        <div className="theme-row">
          <p className="text-xs font-semibold opacity-80">Accent</p>
          <div className="swatches">
            {ACCENT_OPTIONS.map((c) => (
              <button
                key={c}
                className="swatch"
                style={{ background: c }}
                onClick={() => setAccent(c)}
                aria-label={`Set accent ${c}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
