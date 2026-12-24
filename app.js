/* Birthday Wishes With Name — Blogger editor bundle (generated, do not edit).
   drawCard/encodeGif ported from birthday-card-generator lib/draw.ts + lib/gif.ts. */
(function(){"use strict";








/** Fallback chain covering every script the site supports (Latin, Cyrillic,
 *  CJK, Arabic, Urdu, Devanagari, Bengali, Thai, Vietnamese). */
const SCRIPT_FALLBACK = "'Noto Sans', 'Noto Sans SC', 'Noto Sans TC', 'Noto Sans JP', 'Noto Sans KR', " +
    "'Noto Sans Arabic', 'Noto Nastaliq Urdu', 'Noto Sans Devanagari', 'Noto Sans Bengali', " +
    "'Hind Siliguri', 'Noto Sans Thai', sans-serif";
const FONTS = [
    // Font-pair presets (Tanvir, 2026-12-22): display font for greeting/name,
    // paired companion font for message text.
    { id: "great-vibes-poppins", label: "Great Vibes + Poppins", stack: `'Great Vibes', 'Dancing Script', ${SCRIPT_FALLBACK}`, weight: 400, subStack: `'Poppins', ${SCRIPT_FALLBACK}`, subWeight: 500 },
    { id: "playfair-lora", label: "Playfair + Lora", stack: `'Playfair Display', ${SCRIPT_FALLBACK}`, weight: 700, subStack: `'Lora', ${SCRIPT_FALLBACK}`, subWeight: 500 },
    { id: "parisienne-montserrat", label: "Parisienne + Montserrat", stack: `'Parisienne', 'Dancing Script', ${SCRIPT_FALLBACK}`, weight: 400, subStack: `'Montserrat', ${SCRIPT_FALLBACK}`, subWeight: 500 },
    { id: "cinzel-jost", label: "Cinzel + Jost", stack: `'Cinzel', 'Playfair Display', ${SCRIPT_FALLBACK}`, weight: 700, subStack: `'Jost', ${SCRIPT_FALLBACK}`, subWeight: 500 },
    { id: "dancing-nunito", label: "Dancing Script + Nunito", stack: `'Dancing Script', ${SCRIPT_FALLBACK}`, weight: 700, subStack: `'Nunito', ${SCRIPT_FALLBACK}`, subWeight: 600 },
    { id: "alex-brush-raleway", label: "Alex Brush + Raleway", stack: `'Alex Brush', 'Dancing Script', ${SCRIPT_FALLBACK}`, weight: 400, subStack: `'Raleway', ${SCRIPT_FALLBACK}`, subWeight: 500 },
    { id: "cormorant-inter", label: "Cormorant + Inter", stack: `'Cormorant Garamond', 'Playfair Display', ${SCRIPT_FALLBACK}`, weight: 700, subStack: `'Inter', ${SCRIPT_FALLBACK}`, subWeight: 500 },
    { id: "sacramento-quicksand", label: "Sacramento + Quicksand", stack: `'Sacramento', 'Dancing Script', ${SCRIPT_FALLBACK}`, weight: 400, subStack: `'Quicksand', ${SCRIPT_FALLBACK}`, subWeight: 600 },
    { id: "marcellus-work-sans", label: "Marcellus + Work Sans", stack: `'Marcellus', 'Playfair Display', ${SCRIPT_FALLBACK}`, weight: 400, subStack: `'Work Sans', ${SCRIPT_FALLBACK}`, subWeight: 500 },
    { id: "poppins-bold-light", label: "Poppins ExtraBold + Light", stack: `'Poppins', ${SCRIPT_FALLBACK}`, weight: 800, subStack: `'Poppins', ${SCRIPT_FALLBACK}`, subWeight: 300 },
    { id: "handwriting", label: "Handwriting", stack: `'Caveat', 'Dancing Script', ${SCRIPT_FALLBACK}`, weight: 700, subStack: `'Nunito', ${SCRIPT_FALLBACK}`, subWeight: 600 },
    { id: "native", label: "Native script", stack: SCRIPT_FALLBACK, weight: 700 },
];
/** 10 Bengali font-pair presets (verified Google Fonts Bengali families). */
const BN = (d, b) => ({ stack: `'${d}', 'Galada', ${SCRIPT_FALLBACK}`, subStack: `'${b}', ${SCRIPT_FALLBACK}` });
const FONTS_BN = [
    { id: "bn-galada-hind", label: "গালাদা স্টাইল", weight: 400, subWeight: 600, ...BN("Galada", "Hind Siliguri") },
    { id: "bn-baloo-hind", label: "বালু দা এক্সট্রাবোল্ড", weight: 800, subWeight: 600, ...BN("Baloo Da 2", "Hind Siliguri") },
    { id: "bn-anek-hind", label: "অনেক বাংলা বোল্ড", weight: 800, subWeight: 600, ...BN("Anek Bangla", "Hind Siliguri") },
    { id: "bn-serif-hind", label: "নোটো সেরিফ রাজকীয়", weight: 900, subWeight: 600, ...BN("Noto Serif Bengali", "Hind Siliguri") },
    { id: "bn-atma-hind", label: "আত্মা হাতে-লেখা", weight: 700, subWeight: 600, ...BN("Atma", "Hind Siliguri") },
    { id: "bn-galada-baloo", label: "গালাদা + বালু দা", weight: 400, subWeight: 600, ...BN("Galada", "Baloo Da 2") },
    { id: "bn-serif-baloo", label: "সেরিফ + বালু দা", weight: 900, subWeight: 600, ...BN("Noto Serif Bengali", "Baloo Da 2") },
    { id: "bn-mina-hind", label: "মিনা মিষ্টি", weight: 700, subWeight: 600, ...BN("Mina", "Hind Siliguri") },
    { id: "bn-hind-bold", label: "হিন্দ শিলিগুড়ি বোল্ড", weight: 700, subWeight: 500, ...BN("Hind Siliguri", "Hind Siliguri") },
    { id: "bn-tiro-noto", label: "তিরো বাংলা ক্লাসিক", weight: 400, subWeight: 700, ...BN("Tiro Bangla", "Noto Sans Bengali") },
];
const TEXT_COLORS = ["", "#ffffff", "#1f2430", "#c2185b", "#6a1b9a", "#1565c0", "#00897b", "#e65100", "#b8860b"];
/** Largest font size (<= start, >= min) at which `text` fits `maxWidth`. Pure logic, unit-testable with a stub ctx. */
function fitFontSize(measure, maxWidth, start, min = 18) {
    let size = start;
    while (size > min && measure(size) > maxWidth)
        size -= 2;
    return size;
}
function wrapLines(measure, text, maxWidth, maxLines = 3) {
    const rawWords = text.trim().split(/\s+/).filter(Boolean);
    // Scripts without spaces (Chinese, Japanese, Thai) arrive as one long
    // "word"; split those into character chunks that fit the line.
    const words = [];
    for (const w of rawWords) {
        if (measure(w) <= maxWidth) {
            words.push(w);
            continue;
        }
        let chunk = "";
        for (const ch of w) {
            if (chunk && measure(chunk + ch) > maxWidth) {
                words.push(chunk);
                chunk = ch;
            }
            else
                chunk += ch;
        }
        if (chunk)
            words.push(chunk);
    }
    const lines = [];
    let line = "";
    for (const word of words) {
        const next = line ? `${line} ${word}` : word;
        if (measure(next) <= maxWidth || !line)
            line = next;
        else {
            lines.push(line);
            line = word;
            if (lines.length === maxLines)
                break;
        }
    }
    if (line && lines.length < maxLines)
        lines.push(line);
    if (lines.length === maxLines && words.join(" ") !== lines.join(" ")) {
        lines[maxLines - 1] = lines[maxLines - 1].replace(/\s*\S*$/, "") + "…";
    }
    return lines;
}
function rng(seed) {
    let s = seed * 2654435761 % 4294967296;
    return () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; };
}
function circle(ctx, x, y, r, fill) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
}
function balloon(ctx, x, y, r, color) {
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(x, y, r * 0.82, r, 0, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(x - r * 0.3, y - r * 0.35, r * 0.22, r * 0.34, -0.4, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255,255,255,0.45)";
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(x - 5, y + r);
    ctx.lineTo(x + 5, y + r);
    ctx.lineTo(x, y + r + 12);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(x, y + r + 12);
    ctx.bezierCurveTo(x - 14, y + r + 60, x + 14, y + r + 110, x, y + r + 170);
    ctx.strokeStyle = "rgba(90,90,110,0.55)";
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.restore();
}
function flower(ctx, x, y, r, petal, centre) {
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        ctx.beginPath();
        ctx.ellipse(x + Math.cos(a) * r * 0.62, y + Math.sin(a) * r * 0.62, r * 0.55, r * 0.34, a, 0, Math.PI * 2);
        ctx.fillStyle = petal;
        ctx.fill();
    }
    circle(ctx, x, y, r * 0.34, centre);
}
function star(ctx, x, y, r, color) {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
        const rad = i % 2 === 0 ? r : r * 0.45;
        const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
        const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
        if (i === 0)
            ctx.moveTo(px, py);
        else
            ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
}
function cake(ctx, cx, baseY, w, accent, accent2, dark) {
    const tiers = [1, 0.76, 0.52];
    let y = baseY;
    tiers.forEach((t, i) => {
        const tw = w * t, th = w * 0.21;
        y -= th;
        ctx.fillStyle = i % 2 === 0 ? accent : accent2;
        ctx.beginPath();
        ctx.roundRect(cx - tw / 2, y, tw, th, 14);
        ctx.fill();
        // icing drips
        ctx.fillStyle = dark ? "#fff7e6" : "#ffffff";
        ctx.beginPath();
        ctx.roundRect(cx - tw / 2, y, tw, th * 0.34, 14);
        ctx.fill();
        for (let d = 0; d < 7; d++) {
            const dx = cx - tw / 2 + (d + 0.5) * (tw / 7);
            circle(ctx, dx, y + th * 0.34, tw / 26, dark ? "#fff7e6" : "#ffffff");
        }
    });
    // candles
    const topY = y;
    [-0.16, 0, 0.16].forEach((off, i) => {
        const x = cx + off * w;
        ctx.fillStyle = i === 1 ? accent2 : accent;
        ctx.fillRect(x - 6, topY - 58, 12, 58);
        ctx.beginPath();
        ctx.ellipse(x, topY - 76, 10, 18, 0, 0, Math.PI * 2);
        ctx.fillStyle = "#ffb300";
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(x, topY - 72, 4.5, 9, 0, 0, Math.PI * 2);
        ctx.fillStyle = "#fff3c4";
        ctx.fill();
    });
    // plate
    ctx.beginPath();
    ctx.ellipse(cx, baseY + 14, w * 0.62, 18, 0, 0, Math.PI * 2);
    ctx.fillStyle = dark ? "rgba(255,255,255,0.25)" : "rgba(0,0,0,0.10)";
    ctx.fill();
}
function animalFace(ctx, cx, cy, r, accent, accent2, seed) {
    const kind = seed % 3; // 0 bear, 1 cat, 2 bunny
    ctx.fillStyle = accent;
    if (kind === 0) {
        circle(ctx, cx - r * 0.72, cy - r * 0.72, r * 0.34, accent);
        circle(ctx, cx + r * 0.72, cy - r * 0.72, r * 0.34, accent);
    }
    if (kind === 1) {
        [[-1, 0], [1, 0]].forEach(([s]) => {
            ctx.beginPath();
            ctx.moveTo(cx + s * r * 0.85, cy - r * 0.35);
            ctx.lineTo(cx + s * r * 0.62, cy - r * 1.15);
            ctx.lineTo(cx + s * r * 0.2, cy - r * 0.78);
            ctx.closePath();
            ctx.fill();
        });
    }
    if (kind === 2) {
        [-0.4, 0.4].forEach((s) => { ctx.beginPath(); ctx.ellipse(cx + s * r, cy - r * 1.25, r * 0.24, r * 0.62, s * 0.35, 0, Math.PI * 2); ctx.fill(); });
    }
    circle(ctx, cx, cy, r, accent2);
    circle(ctx, cx - r * 0.36, cy - r * 0.12, r * 0.09, "#263238");
    circle(ctx, cx + r * 0.36, cy - r * 0.12, r * 0.09, "#263238");
    ctx.beginPath();
    ctx.ellipse(cx, cy + r * 0.34, r * 0.42, r * 0.3, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(cx, cy + r * 0.24, r * 0.13, r * 0.09, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#37474f";
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cx, cy + r * 0.38, r * 0.2, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.strokeStyle = "#37474f";
    ctx.lineWidth = r * 0.05;
    ctx.stroke();
    circle(ctx, cx - r * 0.62, cy + r * 0.28, r * 0.16, "rgba(255,105,135,0.55)");
    circle(ctx, cx + r * 0.62, cy + r * 0.28, r * 0.16, "rgba(255,105,135,0.55)");
    // party hat
    ctx.beginPath();
    ctx.moveTo(cx - r * 0.34, cy - r * 0.82);
    ctx.lineTo(cx + r * 0.1, cy - r * 1.75);
    ctx.lineTo(cx + r * 0.42, cy - r * 0.72);
    ctx.closePath();
    ctx.fillStyle = accent;
    ctx.fill();
    circle(ctx, cx + r * 0.1, cy - r * 1.78, r * 0.14, "#ffd54f");
}
function decorate(ctx, w, h, t) {
    const p = t.palette;
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, p.bg);
    grad.addColorStop(1, p.bg2);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
    const rand = rng(t.seed);
    const u = w / 1080;
    switch (t.family) {
        case "balloons": {
            const cols = [p.accent, p.accent2, "#ffd54f", "#4fc3f7", "#ba68c8"];
            for (let i = 0; i < 7; i++) {
                const left = i % 2 === 0;
                balloon(ctx, (left ? 60 + rand() * 200 : w - 60 - rand() * 200) * u, (90 + rand() * h * 0.32), (62 + rand() * 46) * u, cols[i % cols.length]);
            }
            for (let i = 0; i < 40; i++)
                circle(ctx, rand() * w, rand() * h, (3 + rand() * 5) * u, cols[i % cols.length]);
            break;
        }
        case "cake": {
            for (let i = 0; i < 50; i++) {
                ctx.save();
                ctx.translate(rand() * w, rand() * h * 0.55);
                ctx.rotate(rand() * Math.PI);
                ctx.fillStyle = [p.accent, p.accent2, "#ffd54f"][i % 3];
                ctx.fillRect(-9 * u, -3 * u, 18 * u, 6 * u);
                ctx.restore();
            }
            break; // cake itself drawn in layout (below text)
        }
        case "floral": {
            const corners = [[0, 0], [w, 0], [0, h], [w, h]];
            corners.forEach(([cx, cy], ci) => {
                for (let i = 0; i < 6; i++) {
                    const a = rand() * Math.PI * 2, d = rand() * 260 * u;
                    flower(ctx, cx + Math.cos(a) * d, cy + Math.sin(a) * d, (34 + rand() * 44) * u, i % 2 ? p.accent : p.accent2, "#fff8e1");
                }
                for (let i = 0; i < 8; i++) {
                    const a = rand() * Math.PI * 2, d = rand() * 300 * u;
                    ctx.beginPath();
                    ctx.ellipse(cx + Math.cos(a) * d, cy + Math.sin(a) * d, 30 * u, 13 * u, a, 0, Math.PI * 2);
                    ctx.fillStyle = "rgba(76,140,90,0.55)";
                    ctx.fill();
                }
                void ci;
            });
            break;
        }
        case "black-gold": {
            ctx.strokeStyle = p.accent;
            ctx.lineWidth = 3 * u;
            ctx.strokeRect(42 * u, 42 * u, w - 84 * u, h - 84 * u);
            ctx.lineWidth = 1.4 * u;
            ctx.strokeRect(60 * u, 60 * u, w - 120 * u, h - 120 * u);
            for (let i = 0; i < 90; i++)
                circle(ctx, rand() * w, rand() * h, (1.5 + rand() * 3.5) * u, p.accent2);
            [[70, 70], [w / u - 70, 70], [70, h / u - 70], [w / u - 70, h / u - 70]].forEach(([x, y]) => star(ctx, x * u, y * u, 20 * u, p.accent));
            break;
        }
        case "pastel-cute": {
            const cols = [p.accent, p.accent2, "#ffd1e8", "#b2ebf2", "#fff9c4"];
            for (let i = 0; i < 26; i++)
                circle(ctx, rand() * w, rand() * h, (16 + rand() * 52) * u, cols[i % cols.length] + "");
            ctx.globalAlpha = 0.5;
            for (let i = 0; i < 18; i++)
                star(ctx, rand() * w, rand() * h, (10 + rand() * 14) * u, "#ffffff");
            ctx.globalAlpha = 1;
            break;
        }
        case "confetti": {
            const cols = [p.accent, p.accent2, "#ffca28", "#ef5350", "#42a5f5", "#ab47bc"];
            for (let i = 0; i < 220; i++) {
                ctx.save();
                ctx.translate(rand() * w, rand() * h);
                ctx.rotate(rand() * Math.PI);
                ctx.fillStyle = cols[i % cols.length];
                if (i % 3 === 0) {
                    ctx.beginPath();
                    ctx.arc(0, 0, 7 * u, 0, Math.PI * 2);
                    ctx.fill();
                }
                else
                    ctx.fillRect(-13 * u, -4 * u, 26 * u, 8 * u);
                ctx.restore();
            }
            break;
        }
        case "watercolor": {
            for (let i = 0; i < 16; i++) {
                const x = rand() * w, y = rand() * h, r = (90 + rand() * 210) * u;
                const g = ctx.createRadialGradient(x, y, 0, x, y, r);
                const col = i % 2 ? p.accent : p.accent2;
                g.addColorStop(0, col);
                g.addColorStop(1, "rgba(255,255,255,0)");
                ctx.globalAlpha = 0.30;
                ctx.fillStyle = g;
                ctx.beginPath();
                ctx.arc(x, y, r, 0, Math.PI * 2);
                ctx.fill();
                ctx.globalAlpha = 1;
            }
            break;
        }
        case "neon": {
            ctx.save();
            ctx.shadowColor = p.accent;
            ctx.shadowBlur = 34 * u;
            ctx.strokeStyle = p.accent;
            ctx.lineWidth = 5 * u;
            ctx.beginPath();
            ctx.roundRect(54 * u, 54 * u, w - 108 * u, h - 108 * u, 48 * u);
            ctx.stroke();
            ctx.shadowColor = p.accent2;
            ctx.strokeStyle = p.accent2;
            ctx.lineWidth = 2.5 * u;
            ctx.beginPath();
            ctx.roundRect(80 * u, 80 * u, w - 160 * u, h - 160 * u, 38 * u);
            ctx.stroke();
            ctx.restore();
            for (let i = 0; i < 70; i++)
                circle(ctx, rand() * w, rand() * h, (1.5 + rand() * 3) * u, i % 2 ? p.accent : p.accent2);
            break;
        }
        case "kids-animal": {
            const cols = [p.accent, p.accent2, "#ffd54f", "#81c784"];
            // bunting
            for (let row = 0; row < 2; row++) {
                const y0 = (30 + row * 90) * u;
                ctx.beginPath();
                ctx.moveTo(0, y0);
                ctx.quadraticCurveTo(w / 2, y0 + 130 * u, w, y0);
                ctx.strokeStyle = "rgba(90,90,110,0.5)";
                ctx.lineWidth = 3 * u;
                ctx.stroke();
                for (let i = 0; i < 9; i++) {
                    const tt = (i + 0.5) / 9;
                    const x = tt * w, y = y0 + 2 * tt * (1 - tt) * 130 * u;
                    ctx.beginPath();
                    ctx.moveTo(x - 34 * u, y);
                    ctx.lineTo(x + 34 * u, y);
                    ctx.lineTo(x, y + 62 * u);
                    ctx.closePath();
                    ctx.fillStyle = cols[(i + row) % cols.length];
                    ctx.fill();
                }
            }
            for (let i = 0; i < 36; i++)
                circle(ctx, rand() * w, h * 0.45 + rand() * h * 0.55, (4 + rand() * 6) * u, cols[i % cols.length]);
            break;
        }
        case "minimal": {
            ctx.strokeStyle = p.accent;
            ctx.lineWidth = 2.5 * u;
            ctx.strokeRect(56 * u, 56 * u, w - 112 * u, h - 112 * u);
            circle(ctx, w / 2, 150 * u, 7 * u, p.accent);
            ctx.beginPath();
            ctx.moveTo(w / 2 - 90 * u, 150 * u);
            ctx.lineTo(w / 2 - 24 * u, 150 * u);
            ctx.moveTo(w / 2 + 24 * u, 150 * u);
            ctx.lineTo(w / 2 + 90 * u, 150 * u);
            ctx.stroke();
            break;
        }
    }
}
/** Premium theme-matched text helpers (2026-12-22 redesign): greeting and
 *  name are rendered as part of the artwork — gradient metallic/script
 *  lettering with layered shadow and a fine outline, an integrated
 *  gradient panel with double hairline border, flourish divider. */
function goldGradient(ctx, x, y, size, dark) {
    const g = ctx.createLinearGradient(x, y - size * 0.6, x, y + size * 0.6);
    if (dark) {
        g.addColorStop(0, "#fff3c4");
        g.addColorStop(0.45, "#f6c453");
        g.addColorStop(0.75, "#b8860b");
        g.addColorStop(1, "#ffe9a8");
    }
    else {
        g.addColorStop(0, "#8a5a12");
        g.addColorStop(0.4, "#c9971c");
        g.addColorStop(0.7, "#8a5a12");
        g.addColorStop(1, "#d9a92b");
    }
    return g;
}
/** Image-texture text fill (Tanvir: image instead of solid colour):
 *  gold-foil / rose-glitter pattern clipped into the letters. */
function shade(hex, amt) {
    const m = /^#([0-9a-f]{6})$/i.exec(hex.trim());
    if (!m)
        return hex;
    const n = parseInt(m[1], 16);
    const c = (v) => Math.max(0, Math.min(255, v + amt));
    return `rgb(${c(n >> 16)},${c((n >> 8) & 255)},${c(n & 255)})`;
}
const foilCache = new Map();
function foilPattern(ctx, kind, seed) {
    const key = `${kind}-${seed % 7}`;
    let cv = foilCache.get(key);
    if (!cv) {
        cv = document.createElement("canvas");
        cv.width = cv.height = 320;
        const c = cv.getContext("2d");
        const stops = {
            "gold-dark": ["#fff3c4", "#f6c453", "#b8860b", "#ffe9a8", "#c9971c"],
            "gold-badge": ["#8a5a12", "#c9971c", "#f6c453", "#c9971c", "#8a5a12"],
            "rose-light": ["#ffd9e8", "#f7a8c4", "#e56aa0", "#ffe3ee"],
            "rose-deep": ["#ffb3d1", "#e91e63", "#ad1457", "#f48fb1", "#c2185b"],
            "violet": ["#e1bee7", "#9c27b0", "#6a1b9a", "#ce93d8"],
        };
        const cols = stops[kind] ?? stops["gold-dark"];
        const g = c.createLinearGradient(0, 0, 320, 0);
        cols.forEach((col, i) => g.addColorStop(i / (cols.length - 1), col));
        c.fillStyle = g;
        c.fillRect(0, 0, 320, 320);
        const rand = rng(seed * 31 + 7);
        for (let i = 0; i < 1400; i++) {
            c.globalAlpha = 0.08 + rand() * 0.34;
            c.fillStyle = rand() > 0.5 ? "#ffffff" : "#7a4d00";
            const r = 0.6 + rand() * 2.2;
            c.beginPath();
            c.arc(rand() * 320, rand() * 320, r, 0, Math.PI * 2);
            c.fill();
        }
        c.globalAlpha = 0.85;
        c.strokeStyle = "#ffffff";
        c.lineWidth = 1.4;
        for (let i = 0; i < 26; i++) {
            const x = rand() * 320, y = rand() * 320, r = 4 + rand() * 8;
            c.beginPath();
            c.moveTo(x - r, y);
            c.lineTo(x + r, y);
            c.moveTo(x, y - r);
            c.lineTo(x, y + r);
            c.stroke();
        }
        c.globalAlpha = 1;
        foilCache.set(key, cv);
    }
    return ctx.createPattern(cv, "repeat") ?? "#c9971c";
}
function textTexture(ctx, chosen, t, part, y = 0, size = 120) {
    const g = ctx.createLinearGradient(0, y - size * 0.62, 0, y + size * 0.62);
    if (chosen) {
        g.addColorStop(0, shade(chosen, 45));
        g.addColorStop(0.5, chosen);
        g.addColorStop(1, shade(chosen, -55));
        return g;
    }
    if (t.dark) {
        if (part === "name") { // rose-gold on dark
            g.addColorStop(0, "#ffe3ee");
            g.addColorStop(0.45, "#f7a8c4");
            g.addColorStop(0.75, "#e56aa0");
            g.addColorStop(1, "#ffd9e8");
        }
        else { // bright gold on dark
            g.addColorStop(0, "#fff6d5");
            g.addColorStop(0.45, "#f6c453");
            g.addColorStop(0.75, "#d9a92b");
            g.addColorStop(1, "#ffe9a8");
        }
    }
    else if (part === "name") { // deep rose -> magenta -> violet, high contrast on cream panel
        g.addColorStop(0, "#e91e63");
        g.addColorStop(0.5, "#ad1457");
        g.addColorStop(1, "#6a1b9a");
    }
    else { // deep antique gold greeting on cream panel
        g.addColorStop(0, "#b8860b");
        g.addColorStop(0.5, "#8a5a12");
        g.addColorStop(1, "#c9971c");
    }
    return g;
}
function premiumText(ctx, text, x, y, size, fill, u, dark) {
    ctx.save();
    ctx.lineJoin = "round";
    ctx.miterLimit = 2;
    // soft drop shadow
    ctx.shadowColor = dark ? "rgba(0,0,0,0.7)" : "rgba(74,20,48,0.45)";
    ctx.shadowBlur = 12 * u;
    ctx.shadowOffsetY = 5 * u;
    // dark outline (keeps letters readable on any background/panel)
    ctx.lineWidth = Math.max(2.5, size * 0.055);
    ctx.strokeStyle = dark ? "rgba(20,8,24,0.85)" : "rgba(58,16,40,0.78)";
    ctx.strokeText(text, x, y);
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;
    // fine white rim inside the dark outline
    ctx.lineWidth = Math.max(1.2, size * 0.022);
    ctx.strokeStyle = dark ? "rgba(255,246,220,0.9)" : "rgba(255,252,246,0.95)";
    ctx.strokeText(text, x, y);
    ctx.fillStyle = fill;
    ctx.fillText(text, x, y);
    ctx.restore();
}
function flourish(ctx, cx, y, wdt, color, u) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.6 * u;
    ctx.lineCap = "round";
    for (const s of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(cx + s * 30 * u, y);
        ctx.bezierCurveTo(cx + s * wdt * 0.35, y - 16 * u, cx + s * wdt * 0.7, y + 14 * u, cx + s * wdt, y);
        ctx.stroke();
        // curl at the end
        ctx.beginPath();
        ctx.arc(cx + s * (wdt + 10 * u), y, 9 * u, s > 0 ? Math.PI * 0.9 : Math.PI * 0.1, s > 0 ? Math.PI * 2.4 : Math.PI * 1.6, s < 0);
        ctx.stroke();
        circle(ctx, cx + s * wdt * 0.55, y - 3 * u, 4 * u, color);
    }
    // centre diamond + heart dot
    ctx.save();
    ctx.translate(cx, y);
    ctx.rotate(Math.PI / 4);
    ctx.fillStyle = color;
    ctx.fillRect(-10 * u, -10 * u, 20 * u, 20 * u);
    ctx.restore();
    circle(ctx, cx, y, 4.5 * u, "#ffffff");
    ctx.restore();
}
function drawCard(ctx, w, h, t, o) {
    const p = t.palette;
    const u = w / 1080;
    const bg = o.bgImage && o.bgImage.naturalWidth > 0 ? o.bgImage : null;
    if (bg) {
        const scale = Math.max(w / bg.naturalWidth, h / bg.naturalHeight);
        const dw = bg.naturalWidth * scale, dh = bg.naturalHeight * scale;
        ctx.drawImage(bg, (w - dw) / 2, (h - dh) / 2, dw, dh);
        const vg = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.45, w / 2, h / 2, Math.max(w, h) * 0.75);
        vg.addColorStop(0, "rgba(0,0,0,0)");
        vg.addColorStop(1, t.dark ? "rgba(0,0,0,0.35)" : "rgba(80,40,20,0.14)");
        ctx.fillStyle = vg;
        ctx.fillRect(0, 0, w, h);
    }
    else {
        decorate(ctx, w, h, t);
    }
    const name = o.name.trim() || o.yourName || "Your Name";
    const message = o.message.trim();
    const hasPhoto = o.showPhotoFrame;
    const tall = h / w;
    const letter = !!o.letterMode;
    const fromText = o.fromName?.trim() ? `${o.fromLabel || "From"} ${o.fromName.trim()}` : "";
    const ageText = o.age.trim()
        ? (o.ageLabel || `${o.age.trim()}${/^\d+$/.test(o.age.trim()) ? ordinalSuffix(parseInt(o.age.trim(), 10)) : ""} Birthday`)
        : "";
    // ---- Measure everything first so the panel fits content exactly ----
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const greetingRaw = (o.greeting || "Happy Birthday").trim();
    const latinish = /^[\p{Script=Latin}\p{Script=Cyrillic}\s'’!-]+$/u.test(greetingRaw);
    const greetStack = (latinish || o.font.id.startsWith("bn-")) ? o.font.stack : SCRIPT_FALLBACK;
    const scripty = /script|calligraphy|romantic|great-vibes|parisienne|dancing|alex|sacramento/.test(o.font.id);
    let greetSize = fitFontSize((s) => { ctx.font = `${o.font.weight} ${s}px ${greetStack}`; return ctx.measureText(greetingRaw).width; }, w * 0.80, (latinish || o.font.id.startsWith("bn-") ? (scripty ? 122 : 104) : 76) * u, 34 * u);
    let nameSize = fitFontSize((s) => { ctx.font = `${o.font.weight} ${s}px ${o.font.stack}`; return ctx.measureText(name).width; }, w * 0.80, (scripty ? 168 : 128) * u, 36 * u);
    const subStack = o.font.subStack ?? `'Poppins', ${SCRIPT_FALLBACK}`;
    const subWeight = o.font.subWeight ?? 500;
    // Message auto-shrink: largest size whose wrapped lines fit the budget.
    const maxMsgLines = letter ? 10 : 5;
    let mSize = (letter ? 48 : 54) * u;
    let msgLines = [];
    const measureMsg = (size) => {
        ctx.font = `${letter ? 600 : subWeight} ${size}px ${letter ? `'Caveat', ${subStack}` : subStack}`;
        return wrapLines((s) => ctx.measureText(s).width, message, w * 0.78, 99);
    };
    if (message) {
        msgLines = measureMsg(mSize);
        while (msgLines.length > maxMsgLines && mSize > 34 * u) {
            mSize -= 3 * u;
            msgLines = measureMsg(mSize);
        }
        if (msgLines.length > maxMsgLines)
            msgLines = msgLines.slice(0, maxMsgLines);
    }
    const fromSize = fromText ? fitFontSize((s) => { ctx.font = `400 ${s}px 'Galada', 'Parisienne', 'Dancing Script', ${SCRIPT_FALLBACK}`; return ctx.measureText(fromText).width; }, w * 0.8, 72 * u, 32 * u) : 0;
    const ageSize = ageText ? fitFontSize((s) => { ctx.font = `800 ${s}px 'Baloo Da 2', 'Cinzel', 'Poppins', 'Hind Siliguri', ${SCRIPT_FALLBACK}`; return ctx.measureText(ageText).width + 96 * u; }, w * 0.84, 46 * u, 26 * u) : 0;
    let padTop = 64 * u, padBottom = 58 * u;
    const greetH = greetSize * 1.12;
    const nameH = nameSize * 1.18;
    const flourishH = 74 * u;
    const ageH = ageText ? 118 * u : 0;
    const msgH = msgLines.length ? msgLines.length * mSize * 1.42 + 18 * u : 0;
    const fromH = fromText ? fromSize * 1.25 + 26 * u : 0; // dedicated signature line
    let contentH = padTop + greetH + nameH + flourishH + ageH + msgH + fromH + padBottom;
    // Photo sits above the panel, never crowding the greeting.
    let photoR = Math.min(w, h) * 0.185;
    let photoCy = tall > 1.4 ? h * 0.16 : photoR + 54 * u;
    let topLimit = hasPhoto ? photoCy + photoR + 40 * u : 40 * u;
    const bottomLimit = h - 36 * u;
    // If content is taller than the space, shrink message then name/greeting.
    let guard = 0;
    while (contentH > bottomLimit - topLimit && guard++ < 80) {
        if (hasPhoto && photoR > Math.min(w, h) * 0.12) {
            photoR -= 6 * u;
            photoCy = tall > 1.4 ? Math.max(photoR + 40 * u, h * 0.16 - (Math.min(w, h) * 0.185 - photoR)) : photoR + 44 * u;
            topLimit = photoCy + photoR + 34 * u;
        }
        else if (padTop > 40 * u) {
            padTop -= 6 * u;
            padBottom = Math.max(36 * u, padBottom - 6 * u);
        }
        else if (message && mSize > 30 * u) {
            mSize -= 2 * u;
            msgLines = measureMsg(mSize).slice(0, maxMsgLines);
        }
        else if (nameSize > 48 * u) {
            nameSize -= 4 * u;
        }
        else if (greetSize > 40 * u) {
            greetSize -= 4 * u;
        }
        else
            break;
        contentH = padTop + greetSize * 1.12 + nameSize * 1.18 + flourishH + ageH +
            (msgLines.length ? msgLines.length * mSize * 1.42 + 18 * u : 0) + fromH + padBottom;
    }
    const panelH = Math.min(contentH, bottomLimit - topLimit);
    const panelY = hasPhoto
        ? topLimit
        : Math.max(topLimit, Math.min((h - panelH) / 2, bottomLimit - panelH));
    const panelX = w * 0.06, panelW = w * 0.88;
    if (hasPhoto) {
        const shape = o.photoShape ?? "round";
        const S = photoR * 2;
        const path = (inset) => {
            const x = w / 2 - photoR + inset, y = photoCy - photoR + inset, s = S - inset * 2;
            ctx.beginPath();
            if (shape === "round")
                ctx.arc(w / 2, photoCy, photoR - inset, 0, Math.PI * 2);
            else if (shape === "square")
                ctx.rect(x, y, s, s);
            else if (shape === "rounded")
                ctx.roundRect(x, y, s, s, s * 0.22);
            else if (shape === "arch") {
                ctx.moveTo(x, y + s);
                ctx.lineTo(x, y + s * 0.42);
                ctx.arc(w / 2, y + s * 0.42, s / 2, Math.PI, 0);
                ctx.lineTo(x + s, y + s);
                ctx.closePath();
            }
            else { // heart
                const cx = w / 2, top = y + s * 0.30;
                ctx.moveTo(cx, y + s * 0.96);
                ctx.bezierCurveTo(x - s * 0.08, y + s * 0.55, x + s * 0.02, top - s * 0.30, cx - s * 0.24, top - s * 0.26);
                ctx.bezierCurveTo(cx - s * 0.08, top - s * 0.24, cx, top - s * 0.10, cx, top);
                ctx.bezierCurveTo(cx, top - s * 0.10, cx + s * 0.08, top - s * 0.24, cx + s * 0.24, top - s * 0.26);
                ctx.bezierCurveTo(x + s * 0.98, top - s * 0.30, x + s * 1.08, y + s * 0.55, cx, y + s * 0.96);
                ctx.closePath();
            }
        };
        ctx.save();
        ctx.shadowColor = "rgba(0,0,0,0.35)";
        ctx.shadowBlur = 26 * u;
        ctx.shadowOffsetY = 10 * u;
        path(-16 * u);
        ctx.fillStyle = "#ffffff";
        ctx.fill();
        ctx.restore();
        path(-16 * u);
        ctx.strokeStyle = goldGradient(ctx, w / 2, photoCy, photoR * 2, false);
        ctx.lineWidth = 8 * u;
        ctx.stroke();
        path(-30 * u);
        ctx.strokeStyle = p.accent;
        ctx.lineWidth = 2.5 * u;
        ctx.setLineDash([3 * u, 12 * u]);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.save();
        path(0);
        ctx.clip();
        if (o.photo) {
            const img = o.photo;
            const scale = Math.max(S / img.naturalWidth, S / img.naturalHeight) * o.photoZoom;
            const dw = img.naturalWidth * scale, dh = img.naturalHeight * scale;
            ctx.fillStyle = "#ffffff";
            ctx.fillRect(w / 2 - photoR, photoCy - photoR, S, S);
            ctx.drawImage(img, w / 2 - dw / 2 + (o.photoX / 100) * photoR, photoCy - dh / 2 + (o.photoY / 100) * photoR, dw, dh);
        }
        else {
            const g = ctx.createLinearGradient(0, photoCy - photoR, 0, photoCy + photoR);
            g.addColorStop(0, t.dark ? "rgba(255,255,255,0.20)" : "rgba(255,255,255,0.9)");
            g.addColorStop(1, t.dark ? "rgba(255,255,255,0.08)" : "rgba(255,240,230,0.85)");
            ctx.fillStyle = g;
            ctx.fillRect(w / 2 - photoR, photoCy - photoR, S, S);
            ctx.fillStyle = p.sub;
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            const photoLabel = o.yourPhoto || "Your Photo";
            const photoSize = fitFontSize((sz) => { ctx.font = `700 ${sz}px 'Baloo Da 2', 'Poppins', 'Hind Siliguri', ${SCRIPT_FALLBACK}`; return ctx.measureText(photoLabel).width; }, photoR * 1.7, 46 * u, 24 * u);
            ctx.font = `700 ${photoSize}px 'Baloo Da 2', 'Poppins', 'Hind Siliguri', ${SCRIPT_FALLBACK}`;
            ctx.fillText(photoLabel, w / 2, photoCy);
        }
        ctx.restore();
    }
    // Image-textured panel: gradient + foil glitter pattern clipped inside.
    if (bg) {
        ctx.save();
        ctx.shadowColor = "rgba(60,25,5,0.25)";
        ctx.shadowBlur = 34 * u;
        ctx.shadowOffsetY = 10 * u;
        const g = ctx.createLinearGradient(0, panelY, 0, panelY + panelH);
        if (t.dark) {
            g.addColorStop(0, "rgba(16,12,28,0.88)");
            g.addColorStop(0.5, "rgba(24,16,36,0.84)");
            g.addColorStop(1, "rgba(10,8,20,0.88)");
        }
        else {
            g.addColorStop(0, "rgba(255,253,248,0.94)");
            g.addColorStop(0.5, "rgba(255,249,240,0.92)");
            g.addColorStop(1, "rgba(255,244,232,0.94)");
        }
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.roundRect(panelX, panelY, panelW, panelH, 54 * u);
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.shadowOffsetY = 0;
        ctx.beginPath();
        ctx.roundRect(panelX, panelY, panelW, panelH, 54 * u);
        ctx.clip();
        ctx.globalAlpha = t.dark ? 0.10 : 0.05;
        ctx.fillStyle = foilPattern(ctx, t.dark ? "gold-dark" : "rose-light", t.seed);
        ctx.fillRect(panelX, panelY, panelW, panelH);
        ctx.globalAlpha = 1;
        ctx.restore();
        ctx.save();
        ctx.strokeStyle = t.dark ? "rgba(246,196,83,0.7)" : "rgba(184,134,11,0.6)";
        ctx.lineWidth = 3 * u;
        ctx.beginPath();
        ctx.roundRect(panelX, panelY, panelW, panelH, 54 * u);
        ctx.stroke();
        ctx.strokeStyle = t.dark ? "rgba(255,255,255,0.28)" : "rgba(255,255,255,0.85)";
        ctx.lineWidth = 1.6 * u;
        ctx.beginPath();
        ctx.roundRect(panelX + 13 * u, panelY + 13 * u, panelW - 26 * u, panelH - 26 * u, 44 * u);
        ctx.stroke();
        ctx.restore();
    }
    // ---- Draw text block inside the measured panel ----
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    let cursor = panelY + padTop + greetSize * 0.56;
    ctx.font = `${o.font.weight} ${greetSize}px ${greetStack}`;
    premiumText(ctx, greetingRaw, w / 2, cursor, greetSize, textTexture(ctx, o.textColor, t, "greeting", cursor, greetSize), u, t.dark);
    cursor += greetSize * 0.56 + nameSize * 0.62;
    ctx.font = `${o.font.weight} ${nameSize}px ${o.font.stack}`;
    premiumText(ctx, name, w / 2, cursor, nameSize, textTexture(ctx, o.textColor, t, "name", cursor, nameSize), u, t.dark);
    cursor += nameSize * 0.56 + 34 * u;
    flourish(ctx, w / 2, cursor, w * 0.21, o.textColor || (t.dark ? "#f6c453" : "#b8860b"), u);
    cursor += 40 * u;
    if (ageText) {
        ctx.font = `800 ${ageSize}px 'Baloo Da 2', 'Cinzel', 'Poppins', 'Hind Siliguri', ${SCRIPT_FALLBACK}`;
        const tw = ctx.measureText(ageText).width + 96 * u;
        ctx.save();
        ctx.shadowColor = "rgba(0,0,0,0.3)";
        ctx.shadowBlur = 16 * u;
        ctx.shadowOffsetY = 5 * u;
        const bgGrad = ctx.createLinearGradient(0, cursor, 0, cursor + 84 * u);
        bgGrad.addColorStop(0, "#ffe9a8");
        bgGrad.addColorStop(0.5, "#f6c453");
        bgGrad.addColorStop(1, "#c9971c");
        ctx.fillStyle = bgGrad;
        ctx.beginPath();
        ctx.roundRect(w / 2 - tw / 2, cursor, tw, 84 * u, 42 * u);
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.shadowOffsetY = 0;
        ctx.strokeStyle = "#8a5a12";
        ctx.lineWidth = 3 * u;
        ctx.beginPath();
        ctx.roundRect(w / 2 - tw / 2, cursor, tw, 84 * u, 42 * u);
        ctx.stroke();
        ctx.restore();
        ctx.fillStyle = "#3a2703";
        ctx.fillText(ageText, w / 2, cursor + 44 * u);
        cursor += 118 * u;
    }
    if (msgLines.length) {
        ctx.font = `${letter ? 600 : subWeight} ${mSize}px ${letter ? `'Caveat', ${subStack}` : subStack}`;
        ctx.save();
        ctx.shadowColor = t.dark ? "rgba(0,0,0,0.6)" : "rgba(255,255,255,0.7)";
        ctx.shadowBlur = 6 * u;
        ctx.shadowOffsetY = 2 * u;
        const mg = ctx.createLinearGradient(0, cursor, 0, cursor + msgLines.length * mSize * 1.42);
        if (o.textColor) {
            mg.addColorStop(0, shade(o.textColor, 30));
            mg.addColorStop(1, shade(o.textColor, -30));
        }
        else if (t.dark) {
            mg.addColorStop(0, "#fff8e6");
            mg.addColorStop(1, "#f3dfae");
        }
        else {
            mg.addColorStop(0, "#40263a");
            mg.addColorStop(1, "#6d214f");
        }
        ctx.fillStyle = mg;
        msgLines.forEach((line, i) => ctx.fillText(line, w / 2, cursor + mSize * 0.71 + i * mSize * 1.42));
        ctx.restore();
        cursor += msgLines.length * mSize * 1.42 + 18 * u;
    }
    if (fromText) {
        // Reserved signature line: always below message, inside panel.
        ctx.font = `400 ${fromSize}px 'Galada', 'Parisienne', 'Dancing Script', ${SCRIPT_FALLBACK}`;
        premiumText(ctx, fromText, w / 2, cursor + 26 * u + fromSize * 0.55, fromSize, textTexture(ctx, o.textColor, t, "greeting", cursor + 26 * u + fromSize * 0.55, fromSize), u, t.dark);
    }
    if (o.stickers?.length) {
        const spots = [
            [0.11, 0.10, -0.25], [0.89, 0.10, 0.25], [0.10, 0.88, 0.2],
            [0.90, 0.88, -0.2], [0.13, 0.5, -0.15], [0.87, 0.5, 0.15],
        ];
        o.stickers.slice(0, 6).forEach((emoji, i) => {
            const [fx, fy, rot] = spots[i];
            ctx.save();
            ctx.translate(w * fx, h * fy);
            ctx.rotate(rot);
            ctx.font = `${104 * u}px 'Noto Color Emoji', sans-serif`;
            ctx.shadowColor = "rgba(0,0,0,0.3)";
            ctx.shadowBlur = 14 * u;
            ctx.shadowOffsetY = 6 * u;
            ctx.fillText(emoji, 0, 0);
            ctx.restore();
        });
    }
    if (o.sparklePhase !== undefined) {
        const rand = rng(t.seed + 99);
        for (let i = 0; i < 46; i++) {
            const x = rand() * w, y = rand() * h, base = (7 + rand() * 15) * u;
            const tw = 0.35 + 0.65 * Math.abs(Math.sin((o.sparklePhase + rand()) * Math.PI * 2));
            ctx.save();
            ctx.globalAlpha = tw;
            star(ctx, x, y, base * tw, i % 3 ? "#ffd54f" : "#ffffff");
            ctx.restore();
        }
    }
}
function ordinalSuffix(n) {
    const s = ["th", "st", "nd", "rd"], v = n % 100;
    return s[(v - 20) % 10] || s[v] || s[0];
}


/** Client-side animated GIF encoder (GIF89a, LZW, no dependencies).
 *  Colour: median-cut 256-colour palette built from the actual frames +
 *  Floyd–Steinberg dithering. (The old fixed 3-3-2 cube — 8 red / 8 green /
 *  4 blue levels, no dithering — posterised photos into a pink wash.) */




function lzwEncode(indices, minCodeSize) {
    const out = [];
    let cur = 0, curBits = 0;
    const emit = (code, size) => {
        cur |= code << curBits;
        curBits += size;
        while (curBits >= 8) {
            out.push(cur & 0xff);
            cur >>= 8;
            curBits -= 8;
        }
    };
    const clearCode = 1 << minCodeSize;
    const eoiCode = clearCode + 1;
    let dict = new Map();
    let nextCode = eoiCode + 1;
    let codeSize = minCodeSize + 1;
    const reset = () => { dict = new Map(); nextCode = eoiCode + 1; codeSize = minCodeSize + 1; };
    emit(clearCode, codeSize);
    let prefix = indices[0];
    for (let i = 1; i < indices.length; i++) {
        const k = indices[i];
        const key = (prefix << 8) | k;
        const existing = dict.get(key);
        if (existing !== undefined) {
            prefix = existing;
            continue;
        }
        emit(prefix, codeSize);
        if (nextCode < 4096) {
            dict.set(key, nextCode++);
            if (nextCode - 1 >= (1 << codeSize) && codeSize < 12)
                codeSize++;
        }
        else {
            emit(clearCode, codeSize);
            reset();
        }
        prefix = k;
    }
    emit(prefix, codeSize);
    emit(eoiCode, codeSize);
    if (curBits > 0)
        out.push(cur & 0xff);
    return out;
}
/** Median-cut quantisation: split the colour box with the widest channel
 *  range at its median until 256 boxes; palette = box averages. */
function medianCutPalette(frames, maxColours = 256) {
    const totalPx = frames.reduce((n, f) => n + f.width * f.height, 0);
    const step = Math.max(1, Math.floor(totalPx / 60000));
    const samples = [];
    let seen = 0;
    for (const f of frames) {
        const d = f.data;
        for (let i = 0; i < d.length; i += 4) {
            if (seen++ % step === 0)
                samples.push([d[i], d[i + 1], d[i + 2]]);
        }
    }
    if (!samples.length)
        samples.push([0, 0, 0]);
    const measure = (px) => {
        let range = -1, ch = 0;
        for (let c = 0; c < 3; c++) {
            let lo = 255, hi = 0;
            for (const p of px) {
                if (p[c] < lo)
                    lo = p[c];
                if (p[c] > hi)
                    hi = p[c];
            }
            if (hi - lo > range) {
                range = hi - lo;
                ch = c;
            }
        }
        return { px, range, ch };
    };
    const boxes = [measure(samples)];
    while (boxes.length < maxColours) {
        let bi = -1, best = 0;
        boxes.forEach((b, i) => { if (b.px.length > 1 && b.range > best) {
            best = b.range;
            bi = i;
        } });
        if (bi < 0)
            break;
        const box = boxes.splice(bi, 1)[0];
        box.px.sort((a, b) => a[box.ch] - b[box.ch]);
        const mid = box.px.length >> 1;
        boxes.push(measure(box.px.slice(0, mid)), measure(box.px.slice(mid)));
    }
    const palette = boxes.map((b) => {
        const s = [0, 0, 0];
        for (const p of b.px) {
            s[0] += p[0];
            s[1] += p[1];
            s[2] += p[2];
        }
        const n = Math.max(1, b.px.length);
        return [Math.round(s[0] / n), Math.round(s[1] / n), Math.round(s[2] / n)];
    });
    while (palette.length < maxColours)
        palette.push([0, 0, 0]);
    return palette;
}
/** Map a frame to palette indices with Floyd–Steinberg error diffusion.
 *  Nearest-colour results are cached on a 5-bit/channel grid for speed. */
function ditherFrame(frame, palette) {
    const { width: w, height: h, data: d } = frame;
    const indices = new Uint8Array(w * h);
    const cache = new Int16Array(32768).fill(-1);
    const nearest = (r, g, b) => {
        const key = ((r >> 3) << 10) | ((g >> 3) << 5) | (b >> 3);
        const hit = cache[key];
        if (hit >= 0)
            return hit;
        let bestI = 0, bestD = Infinity;
        for (let i = 0; i < palette.length; i++) {
            const p = palette[i];
            // redmean-weighted distance — closer to perceived colour
            const rm = (r + p[0]) / 2, dr = r - p[0], dg = g - p[1], db = b - p[2];
            const dist = (2 + rm / 256) * dr * dr + 4 * dg * dg + (2 + (255 - rm) / 256) * db * db;
            if (dist < bestD) {
                bestD = dist;
                bestI = i;
            }
        }
        cache[key] = bestI;
        return bestI;
    };
    // Two rows of float error (r,g,b per pixel), serpentine scan.
    let errCur = new Float32Array((w + 2) * 3);
    let errNext = new Float32Array((w + 2) * 3);
    for (let y = 0; y < h; y++) {
        const ltr = y % 2 === 0;
        const dir = ltr ? 1 : -1;
        for (let xi = 0; xi < w; xi++) {
            const x = ltr ? xi : w - 1 - xi;
            const src = (y * w + x) * 4;
            const ei = (x + 1) * 3;
            const r = Math.max(0, Math.min(255, d[src] + errCur[ei]));
            const g = Math.max(0, Math.min(255, d[src + 1] + errCur[ei + 1]));
            const b = Math.max(0, Math.min(255, d[src + 2] + errCur[ei + 2]));
            const idx = nearest(Math.round(r), Math.round(g), Math.round(b));
            indices[y * w + x] = idx;
            const p = palette[idx];
            const er = r - p[0], eg = g - p[1], eb = b - p[2];
            const spread = (row, xx, f) => {
                const j = (xx + 1) * 3;
                row[j] += er * f;
                row[j + 1] += eg * f;
                row[j + 2] += eb * f;
            };
            spread(errCur, x + dir, 7 / 16);
            spread(errNext, x - dir, 3 / 16);
            spread(errNext, x, 5 / 16);
            spread(errNext, x + dir, 1 / 16);
        }
        const tmp = errCur;
        errCur = errNext;
        errNext = tmp;
        errNext.fill(0);
    }
    return indices;
}
function encodeGif(frames, delayMs = 90) {
    const { width: w, height: h } = frames[0];
    const palette = medianCutPalette(frames);
    const bytes = [];
    const push = (...b) => bytes.push(...b);
    const pushStr = (s) => { for (const c of s)
        bytes.push(c.charCodeAt(0)); };
    pushStr("GIF89a");
    push(w & 0xff, w >> 8, h & 0xff, h >> 8, 0xf7, 0, 0); // 256-colour global palette
    for (const [r, g, b] of palette)
        push(r, g, b);
    // NETSCAPE2.0 looping extension
    push(0x21, 0xff, 11);
    pushStr("NETSCAPE2.0");
    push(3, 1, 0, 0, 0);
    const delay = Math.max(2, Math.round(delayMs / 10));
    for (const frame of frames) {
        push(0x21, 0xf9, 4, 0, delay & 0xff, delay >> 8, 0, 0); // graphic control
        push(0x2c, 0, 0, 0, 0, w & 0xff, w >> 8, h & 0xff, h >> 8, 0); // image descriptor
        const compressed = lzwEncode(ditherFrame(frame, palette), 8);
        push(8);
        for (let i = 0; i < compressed.length; i += 255) {
            const chunk = compressed.slice(i, i + 255);
            push(chunk.length, ...chunk);
        }
        push(0);
    }
    push(0x3b);
    return new Blob([new Uint8Array(bytes)], { type: "image/gif" });
}

/* ---- Vanilla app: category grid, gallery (Load More 24), editor. EN/BN. ---- */
var BW = window.BW || {};
var ASSET = (BW.assetBase || "").replace(/\/$/, "");
var IMG = (BW.imgBase || BW.assetBase || "").replace(/\/$/, "");
var lang = BW.lang || localStorage.getItem("bw-lang") || "en";
var STR = {
  en: { name: "1. Write the name", namePh: "e.g. Ayesha", from: "From — your name (optional)", age: "Age (optional)",
    format: "Size", message: "Message", messagePh: "Write your wishes...", presets: "Ready-made wishes (tap one)",
    font: "Font style", colour: "Text colour", photo: "Photo", optional: "(optional)", showFrame: "Show photo frame",
    choosePhoto: "Choose photo", changePhoto: "Change photo", zoom: "Zoom", moveX: "Move left/right", moveY: "Move up/down",
    photoNote: "Your photo stays in your browser — it is never uploaded.",
    stickers: "Stickers (optional)", ownBg: "Your own background photo (optional)",
    chooseBg: "Choose background photo", changeBg: "Change background", useDesignBg: "Use design background",
    dlJpg: "Download JPG", dlPng: "Download PNG", copyWishes: "Copy Wishes", copyLink: "Copy Link", share: "Share Card",
    loadMore: "Load More Designs", designs: "designs", makeCard: "Make this card",
    live: "Live preview — download size", downloaded: "Downloaded", failed: "Download failed, please try again.",
    copied: "✓ Copied!", shared: "Shared!", shareNo: "Sharing is not supported here — download the card instead.",
    yourName: "Your Name", yourPhoto: "Your Photo", ageBadge: function (n) { return n + " Birthday"; },
    allCats: "All Card Categories", searchPh: "Search designs...",
    dlGif: "Download GIF", secName: "1. Name & message", secStyle: "2. Style & size",
    secPhoto: "3. Photo", secExtra: "4. Stickers & background",
    secDownload: "5. Download your card", secShare: "6. Share with friends",
    downloadHint: "Free download — no watermark.", shareHint: "Send this card page to friends:",
    tapDesign: "Tap a design to make your card", featured: "Popular designs" },
  bn: { name: "১. নাম লিখুন", namePh: "যেমন: আয়েশা", from: "প্রেরক — আপনার নাম (ঐচ্ছিক)", age: "বয়স (ঐচ্ছিক)",
    format: "সাইজ", message: "বার্তা", messagePh: "আপনার শুভেচ্ছা লিখুন...", presets: "তৈরি শুভেচ্ছা (একটিতে ট্যাপ করুন)",
    font: "ফন্ট স্টাইল", colour: "লেখার রং", photo: "ছবি", optional: "(ঐচ্ছিক)", showFrame: "ছবির ফ্রেম দেখান",
    choosePhoto: "ছবি বেছে নিন", changePhoto: "ছবি বদলান", zoom: "জুম", moveX: "বামে/ডানে সরান", moveY: "উপরে/নিচে সরান",
    photoNote: "আপনার ছবি ব্রাউজারেই থাকে — কোথাও আপলোড হয় না।",
    stickers: "স্টিকার (ঐচ্ছিক)", ownBg: "নিজের ব্যাকগ্রাউন্ড ছবি (ঐচ্ছিক)",
    chooseBg: "ব্যাকগ্রাউন্ড ছবি বেছে নিন", changeBg: "ব্যাকগ্রাউন্ড বদলান", useDesignBg: "ডিজাইনের ব্যাকগ্রাউন্ড",
    dlJpg: "JPG ডাউনলোড", dlPng: "PNG ডাউনলোড", copyWishes: "শুভেচ্ছা কপি", copyLink: "লিংক কপি", share: "কার্ড শেয়ার",
    loadMore: "আরও ডিজাইন দেখুন", designs: "টি ডিজাইন", makeCard: "এই কার্ড বানান",
    live: "লাইভ প্রিভিউ — ডাউনলোড সাইজ", downloaded: "ডাউনলোড হয়েছে", failed: "ডাউনলোড ব্যর্থ, আবার চেষ্টা করুন।",
    copied: "✓ কপি হয়েছে!", shared: "শেয়ার হয়েছে!", shareNo: "এখানে শেয়ার সাপোর্ট করে না — কার্ড ডাউনলোড করুন।",
    yourName: "আপনার নাম", yourPhoto: "আপনার ছবি", ageBadge: function (n) { return n + "তম জন্মদিন"; },
    allCats: "সব কার্ডের ক্যাটাগরি", searchPh: "ডিজাইন খুঁজুন...",
    dlGif: "GIF ডাউনলোড", secName: "১. নাম ও বার্তা", secStyle: "২. স্টাইল ও সাইজ",
    secPhoto: "৩. ছবি", secExtra: "৪. স্টিকার ও ব্যাকগ্রাউন্ড",
    secDownload: "৫. কার্ড ডাউনলোড করুন", secShare: "৬. বন্ধুদের শেয়ার করুন",
    downloadHint: "ফ্রি ডাউনলোড — কোনো ওয়াটারমার্ক নেই।", shareHint: "বন্ধুদের এই কার্ডের পেজ পাঠান:",
    tapDesign: "কার্ড বানাতে একটি ডিজাইনে ট্যাপ করুন", featured: "জনপ্রিয় ডিজাইন" }
};
var S = STR[lang] || STR.en;
var FORMATS = [
  { id: "square", label: "Square 2160×2160", w: 2160, h: 2160 },
  { id: "story", label: "Story 2160×3840", w: 2160, h: 3840 },
  { id: "portrait", label: "Portrait 2160×2700", w: 2160, h: 2700 },
  { id: "whatsapp", label: "WhatsApp Status 1080×1920", w: 1080, h: 1920 }];
var STICKERS = ["❤️", "🎂", "🎈", "🌹", "✨", "🎉", "🌙", "⭐", "💖", "🎁", "🌸", "🕯️"];
function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
/* Adcash pop on editor action buttons (download/copy/share), once per
   session. Fired after the action starts; never blocks it. If aclib has
   not loaded yet the flag is left unset so a later click can still fire. */
function adPopOnce() {
  try { if (sessionStorage.getItem("bw-ad-pop")) return; } catch (e) {}
  if (!window.aclib || !aclib.runPop) return;
  try { sessionStorage.setItem("bw-ad-pop", "1"); } catch (e) {}
  setTimeout(function () {
    try { if (window.aclib && aclib.runPop) aclib.runPop({ zoneId: "12593834" }); } catch (e) {}
  }, 0);
}
function withAdPop(fn) {
  return function () { var r = fn.apply(this, arguments); adPopOnce(); return r; };
}
function asset(p) { return (/\.(jpg|jpeg|png|webp)$/i.test(p) ? IMG : ASSET) + "/" + p; }
/* Each design once: drop templates whose background already appeared. */
function dedupeBg(list) {
  var seen = {}, out = [];
  list.forEach(function (t) { if (!seen[t.bg]) { seen[t.bg] = 1; out.push(t); } });
  return out;
}
var GROUPS = { "love-letter": "love", "love-quotes": "love", "miss-you": "love",
  "thank-you": "thank-you-sorry", "sorry": "thank-you-sorry",
  "mothers-day": "parents-day", "fathers-day": "parents-day",
  "congratulations": "celebration", "wedding": "celebration",
  "get-well-soon": "celebration", "eid-mubarak": "eid-ramadan",
  "ramadan-mubarak": "eid-ramadan" };
function catHref(slug) {
  return slug.indexOf("birthday-") === 0 ? "/p/happy-birthday.html?c=" + slug
    : GROUPS[slug] ? "/p/" + GROUPS[slug] + ".html?c=" + slug
    : "/p/" + slug + ".html";
}
function thumbCard(t) {
  var a = el("a", "bw-thumb"); a.href = "/p/editor.html?t=" + encodeURIComponent(t.slug);
  a.title = t.title + " — " + S.makeCard;
  var img = el("img"); img.loading = "lazy"; img.decoding = "async";
  img.src = asset(t.bg); img.alt = t.title;
  a.appendChild(img);
  var cap = el("span", "bw-thumb-cap");
  cap.appendChild(el("span", "bw-thumb-title", t.title));
  cap.appendChild(el("span", "bw-thumb-cta", "✎ " + S.makeCard));
  a.appendChild(cap);
  return a;
}
var dataPromise = null;
function loadData() {
  if (!dataPromise) dataPromise = fetch(asset("data.json")).then(function (r) { return r.json(); });
  return dataPromise;
}
function catLabel(c) { return lang === "bn" ? c.labelBn : c.label; }

/* Language toggle buttons: [data-bw-lang="en|bn"] */
document.querySelectorAll("[data-bw-lang]").forEach(function (b) {
  if (b.getAttribute("data-bw-lang") === lang) b.classList.add("bw-lang-active");
  b.addEventListener("click", function () {
    localStorage.setItem("bw-lang", b.getAttribute("data-bw-lang")); location.reload();
  });
});

/* ---- Page fallback injection (blank-page fix) ---- */
var PAGE_CATS = {
  "happy-birthday": "happy-birthday,birthday-cake-with-name,birthday-wishes-with-photo,birthday-quotes,birthday-for-sister,birthday-for-wife,birthday-for-kids",
  "anniversary": "anniversary", "celebration": "congratulations,wedding,get-well-soon",
  "eid-ramadan": "eid-mubarak,ramadan-mubarak", "good-morning": "good-morning",
  "good-night": "good-night", "happy-new-year-2027": "happy-new-year-2027",
  "islamic-quotes": "islamic-quotes", "jummah-mubarak": "jummah-mubarak",
  "love": "love-letter,love-quotes,miss-you", "merry-christmas": "merry-christmas",
  "parents-day": "mothers-day,fathers-day", "thank-you-sorry": "thank-you,sorry",
  "valentines-day": "valentines-day" };
(function injectPageTool() {
  var m = location.pathname.match(/\/p\/([a-z0-9-]+)\.html$/i);
  if (!m) return;
  var slug = m[1].toLowerCase();
  var wrap = document.querySelector(".bw-wrap") || document.body;
  if (slug === "editor" && !document.getElementById("bw-editor")) {
    var ed = el("div"); ed.id = "bw-editor"; wrap.appendChild(ed);
  } else if (PAGE_CATS[slug] && !document.getElementById("bw-gallery")) {
    var box = el("section", "bw-page-tool");
    box.appendChild(el("p", "bw-gallery-hint", S.tapDesign + " · " +
      (lang === "bn" ? "Tap a design to make your card" : "কার্ড বানাতে ডিজাইনে ট্যাপ করুন")));
    var g = el("div"); g.id = "bw-gallery";
    g.setAttribute("data-categories", PAGE_CATS[slug]);
    box.appendChild(g); wrap.appendChild(box);
  }
})();

/* ---- Category grid ---- */
var catsEl = document.getElementById("bw-cats");
if (catsEl) loadData().then(function (d) {
  var usedBg = {};
  d.categories.forEach(function (c) {
    var inCat = dedupeBg(d.templates.filter(function (t) {
      return t.categories.indexOf(c.slug) >= 0; }));
    var first = inCat.find(function (t) { return !usedBg[t.bg]; }) || inCat[0];
    if (first) usedBg[first.bg] = 1;
    var a = el("a", "bw-cat-card"); a.href = catHref(c.slug);
    var img = el("img"); img.loading = "lazy"; img.decoding = "async";
    img.src = first ? asset(first.bg) : asset("logo.jpg"); img.alt = catLabel(c);
    a.appendChild(img);
    var body = el("div", "bw-cat-body");
    body.appendChild(el("strong", null, c.label));
    body.appendChild(el("span", "bw-cat-bn", c.labelBn));
    body.appendChild(el("span", "bw-cat-count", inCat.length + " " + S.designs + " →"));
    a.appendChild(body); catsEl.appendChild(a);
  });
});

/* ---- Homepage featured designs (small 2-col grid, each design once) ---- */
var featEl = document.getElementById("bw-featured");
if (featEl) loadData().then(function (d) {
  var picks = [], seen = {};
  ["happy-birthday", "birthday-cake-with-name", "merry-christmas",
   "happy-new-year-2027", "eid-mubarak", "good-morning", "love-quotes",
   "jummah-mubarak", "anniversary", "valentines-day", "good-night",
   "birthday-for-kids"].forEach(function (slug) {
    var t = d.templates.find(function (x) {
      return x.categories.indexOf(slug) >= 0 && !seen[x.bg]; });
    if (t) { seen[t.bg] = 1; picks.push(t); }
  });
  dedupeBg(d.templates).forEach(function (t) {
    if (picks.length < 12 && !seen[t.bg]) { seen[t.bg] = 1; picks.push(t); }
  });
  picks.slice(0, 12).forEach(function (t) { featEl.appendChild(thumbCard(t)); });
});

/* ---- Gallery (Load More 24) ---- */
var galEl = document.getElementById("bw-gallery");
if (galEl) loadData().then(function (d) {
  var slugs = (galEl.getAttribute("data-categories") ||
    galEl.getAttribute("data-category") || "happy-birthday").split(",");
  var list = [], shown = 0, grid = el("div", "bw-grid"),
    more = el("button", "bw-btn bw-btn-more", S.loadMore);
  function setList(slug) {
    list = dedupeBg(d.templates.filter(function (t) { return t.categories.indexOf(slug) >= 0; }));
    shown = 0; grid.innerHTML = ""; renderMore();
  }
  if (slugs.length > 1) {
    var chips = el("div", "bw-chips"); chips.style.marginBottom = "14px";
    slugs.forEach(function (slug, i) {
      var c = d.categories.find(function (x) { return x.slug === slug; });
      var b = el("button", "bw-chip" + (i === 0 ? " bw-chip-active" : ""),
        c ? catLabel(c) : slug);
      b.type = "button";
      b.addEventListener("click", function () {
        chips.querySelectorAll(".bw-chip").forEach(function (x) { x.classList.remove("bw-chip-active"); });
        b.classList.add("bw-chip-active"); setList(slug);
      });
      chips.appendChild(b);
    });
    galEl.appendChild(chips);
  }
  more.type = "button";
  function renderMore() {
    list.slice(shown, shown + 24).forEach(function (t) { grid.appendChild(thumbCard(t)); });
    shown = Math.min(shown + 24, list.length);
    more.style.display = shown >= list.length ? "none" : "";
  }
  more.addEventListener("click", renderMore);
  galEl.insertBefore(el("p", "bw-gallery-hint", S.tapDesign), galEl.firstChild);
  galEl.appendChild(grid); galEl.appendChild(more);
  var want = new URLSearchParams(location.search).get("c");
  var start = want && slugs.indexOf(want) >= 0 ? want : slugs[0];
  if (slugs.length > 1) galEl.querySelectorAll(".bw-chip").forEach(function (b, i) {
    b.classList.toggle("bw-chip-active", slugs[i] === start); });
  setList(start);
});


/* Editor fonts: load every EN+BN display family here (the Blogger page
   body's font link is not rendered). No fake italic on Bangla. */
function loadEditorFonts() {
  if (document.getElementById("bw-fonts")) return;
  var fams = ["Great+Vibes", "Playfair+Display:wght@700;800", "Parisienne",
    "Cinzel:wght@700", "Dancing+Script:wght@700", "Alex+Brush",
    "Cormorant+Garamond:wght@700", "Sacramento", "Marcellus", "Caveat:wght@700",
    "Poppins:wght@300;500;600;800", "Lora:wght@500;600", "Montserrat:wght@500;600",
    "Jost:wght@500;600", "Nunito:wght@600;700", "Raleway:wght@500;600",
    "Inter:wght@500;600", "Quicksand:wght@500;600;700", "Work+Sans:wght@400;500;600",
    "Galada", "Baloo+Da+2:wght@500;600;700;800", "Anek+Bangla:wght@500;600;700;800",
    "Noto+Serif+Bengali:wght@500;700;800;900", "Hind+Siliguri:wght@400;500;600;700",
    "Atma:wght@500;600;700", "Mina:wght@400;700", "Tiro+Bangla",
    "Noto+Sans+Bengali:wght@400;600;700"];
  var l = document.createElement("link");
  l.id = "bw-fonts"; l.rel = "stylesheet";
  l.href = "https://fonts.googleapis.com/css2?family=" + fams.join("&family=") + "&display=swap";
  (document.head || document.body).appendChild(l);
  if (document.fonts && document.fonts.load) {
    ["400 60px Galada", "800 60px 'Baloo Da 2'", "800 60px 'Anek Bangla'",
     "900 60px 'Noto Serif Bengali'", "700 60px Atma", "700 60px 'Hind Siliguri'"]
      .forEach(function (f) { document.fonts.load(f, "শুভ জন্মদিন").catch(function () {}); });
  }
}

/* ---- Editor ---- */
var edEl = document.getElementById("bw-editor");
if (edEl) { loadEditorFonts(); loadData().then(function (d) { initEditor(d); }); }

function initEditor(d) {
  var params = new URLSearchParams(location.search);
  var slug = edEl.getAttribute("data-template") || params.get("t");
  var t = d.templates.find(function (x) { return x.slug === slug; }) || d.templates[0];
  var cat = d.categories.find(function (c) { return c.slug === (t.occasion || t.categories[0]); }) || d.categories[0];
  var greeting = lang === "bn" ? cat.greetingBn : cat.greeting;
  var presets = lang === "bn" ? cat.presetsBn : cat.presets;
  var fontList = lang === "bn" ? FONTS_BN : FONTS;
  var state = { name: "", fromName: "", age: "", message: "", font: fontList[0], textColor: "",
    format: FORMATS[0], photo: null, usePhoto: t.photo, zoom: 1, posX: 0, posY: 0,
    photoShape: "round", stickers: [], bgImg: null, customBg: null };

  edEl.innerHTML = "";
  var wrap = el("div", "bw-editor");
  var prev = el("div", "bw-preview");
  var canvas = el("canvas", "bw-canvas"); canvas.setAttribute("role", "img");
  canvas.setAttribute("aria-label", t.title);
  var hint = el("p", "bw-hint");
  prev.appendChild(canvas); prev.appendChild(hint);
  var form = el("form", "bw-controls"); form.addEventListener("submit", function (e) { e.preventDefault(); });
  wrap.appendChild(prev); wrap.appendChild(form); edEl.appendChild(wrap);

  var curSec = form;
  function section(title) {
    var sec = el("section", "bw-sec-card");
    sec.appendChild(el("h3", "bw-sec-title", title));
    form.appendChild(sec); curSec = sec; return sec;
  }
  function field(labelText, input) {
    var l = el("label", "bw-field"); l.appendChild(el("span", null, labelText));
    l.appendChild(input); curSec.appendChild(l); return input;
  }
  section(S.secName);
  function textInput(ph, max, on) {
    var i = el("input"); i.type = "text"; i.placeholder = ph; i.maxLength = max; i.autocomplete = "off";
    i.addEventListener("input", function () { on(i.value); draw(); }); return i;
  }
  field(S.name, textInput(S.namePh, 40, function (v) { state.name = v; }));
  field(S.from, textInput(S.namePh, 40, function (v) { state.fromName = v; }));
  var row = el("div", "bw-row"); curSec.appendChild(row);
  if (!t.occasion) {
    var ageL = el("label", "bw-field"); ageL.appendChild(el("span", null, S.age));
    var ageI = el("input"); ageI.inputMode = "numeric"; ageI.placeholder = "25";
    ageI.addEventListener("input", function () {
      ageI.value = ageI.value.replace(/[^\d]/g, "").slice(0, 3); state.age = ageI.value; draw();
    });
    ageL.appendChild(ageI); row.appendChild(ageL);
  }
  var fmtL = el("label", "bw-field"); fmtL.appendChild(el("span", null, S.format));
  var fmtS = el("select");
  FORMATS.forEach(function (f) { var o = el("option", null, f.label); o.value = f.id; fmtS.appendChild(o); });
  fmtS.addEventListener("change", function () {
    state.format = FORMATS.find(function (f) { return f.id === fmtS.value; }); draw();
  });
  fmtL.appendChild(fmtS); row.appendChild(fmtL);

  var msg = el("textarea"); msg.rows = cat.letter ? 6 : 3;
  msg.maxLength = cat.letter ? 600 : 220; msg.placeholder = S.messagePh;
  msg.addEventListener("input", function () { state.message = msg.value; draw(); });
  field(S.message, msg);

  function chipGroup(labelText, items, isActive, onPick, styleFn, sampleFn) {
    var fs = el("fieldset", "bw-field"); fs.appendChild(el("legend", null, labelText));
    var cr = el("div", "bw-chips"); fs.appendChild(cr); curSec.appendChild(fs);
    items.forEach(function (item) {
      var b = el("button", "bw-chip" + (isActive(item) ? " bw-chip-active" : ""),
        sampleFn ? null : item.label);
      b.type = "button"; if (styleFn) styleFn(b, item);
      if (sampleFn) sampleFn(b, item);
      b.addEventListener("click", function () {
        onPick(item);
        cr.querySelectorAll(".bw-chip").forEach(function (x) { x.classList.remove("bw-chip-active"); });
        b.classList.add("bw-chip-active"); draw();
      });
      cr.appendChild(b);
    });
    return cr;
  }
  chipGroup(S.presets, presets.map(function (p) { return { label: p, value: p }; }),
    function () { return false; },
    function (item) { state.message = item.value; msg.value = item.value; });
  section(S.secStyle);
  var fontChips = chipGroup(S.font, fontList, function (f) { return f === state.font; },
    function (f) { state.font = f; },
    function (b, f) { b.classList.add("bw-font-chip"); b.style.fontStyle = "normal"; },
    function (b, f) {
      var sample = el("span", "bw-font-sample", lang === "bn" ? "শুভ জন্মদিন" : "Happy Birthday");
      sample.style.fontFamily = f.stack; sample.style.fontWeight = f.weight;
      sample.style.fontStyle = "normal";
      b.appendChild(sample);
      b.appendChild(el("span", "bw-font-label", f.label));
    });
  fontChips.classList.add("bw-font-grid");
  chipGroup(S.colour, TEXT_COLORS.map(function (c) { return { label: "", value: c }; }),
    function (c) { return c.value === state.textColor; },
    function (c) { state.textColor = c.value; },
    function (b, c) {
      b.classList.add("bw-swatch");
      b.style.background = c.value || ("linear-gradient(135deg," + t.palette.accent + "," + t.palette.accent2 + ")");
      b.title = c.value || "Auto";
    });

  /* Photo */
  section(S.secPhoto);
  var photoFs = el("fieldset", "bw-field");
  photoFs.appendChild(el("legend", null, S.photo + (t.photo ? "" : " " + S.optional)));
  var checkL = el("label", "bw-check");
  var check = el("input"); check.type = "checkbox"; check.checked = state.usePhoto;
  checkL.appendChild(check); checkL.appendChild(document.createTextNode(" " + S.showFrame));
  photoFs.appendChild(checkL);
  var photoBody = el("div"); photoFs.appendChild(photoBody); curSec.appendChild(photoFs);
  var shapes = [["round", "⭕ Round"], ["square", "⬛ Square"], ["rounded", "▢ Rounded"], ["heart", "💖 Heart"], ["arch", "🏛️ Arch"]];
  var shapeRow = el("div", "bw-chips");
  shapes.forEach(function (sh) {
    var b = el("button", "bw-chip" + (sh[0] === state.photoShape ? " bw-chip-active" : ""), sh[1]);
    b.type = "button";
    b.addEventListener("click", function () {
      state.photoShape = sh[0];
      shapeRow.querySelectorAll(".bw-chip").forEach(function (x) { x.classList.remove("bw-chip-active"); });
      b.classList.add("bw-chip-active"); draw();
    });
    shapeRow.appendChild(b);
  });
  photoBody.appendChild(shapeRow);
  var photoFile = el("input"); photoFile.type = "file"; photoFile.accept = "image/*"; photoFile.style.display = "none";
  var photoBtn = el("button", "bw-btn bw-btn-outline", S.choosePhoto); photoBtn.type = "button";
  photoBtn.addEventListener("click", function () { photoFile.click(); });
  photoBody.appendChild(photoFile); photoBody.appendChild(photoBtn);
  var sliders = el("div"); sliders.style.display = "none"; photoBody.appendChild(sliders);
  [["zoom", 1, 3, 0.01, 1], ["moveX", -100, 100, 1, 0], ["moveY", -100, 100, 1, 0]].forEach(function (cfg) {
    var l = el("label", "bw-slider", S[cfg[0]]);
    var r = el("input"); r.type = "range"; r.min = cfg[1]; r.max = cfg[2]; r.step = cfg[3]; r.value = cfg[4];
    var key = cfg[0] === "zoom" ? "zoom" : cfg[0] === "moveX" ? "posX" : "posY";
    r.addEventListener("input", function () { state[key] = +r.value; draw(); });
    l.appendChild(r); sliders.appendChild(l);
  });
  photoBody.appendChild(el("p", "bw-hint", S.photoNote));
  function syncPhoto() { photoBody.style.display = state.usePhoto ? "" : "none"; }
  check.addEventListener("change", function () { state.usePhoto = check.checked; syncPhoto(); draw(); });
  syncPhoto();
  function loadFile(file, cb) {
    if (!file) return;
    var img = new Image();
    img.onload = function () { cb(img); draw(); };
    img.onerror = function () { setStatus(S.failed); };
    img.src = URL.createObjectURL(file);
  }
  photoFile.addEventListener("change", function () {
    loadFile(photoFile.files[0], function (img) {
      state.photo = img; state.usePhoto = true; check.checked = true;
      state.zoom = 1; state.posX = 0; state.posY = 0;
      photoBtn.textContent = S.changePhoto; sliders.style.display = ""; syncPhoto();
    });
  });

  section(S.secExtra);
  chipGroup(S.stickers, STICKERS.map(function (s) { return { label: s, value: s }; }),
    function () { return false; },
    function (item) {
      var i = state.stickers.indexOf(item.value);
      if (i >= 0) state.stickers.splice(i, 1);
      else state.stickers = state.stickers.concat([item.value]).slice(0, 6);
    });

  /* Own background */
  var bgFs = el("fieldset", "bw-field"); bgFs.appendChild(el("legend", null, S.ownBg));
  var bgFile = el("input"); bgFile.type = "file"; bgFile.accept = "image/*"; bgFile.style.display = "none";
  var bgBtn = el("button", "bw-btn bw-btn-outline", S.chooseBg); bgBtn.type = "button";
  var bgReset = el("button", "bw-btn bw-btn-outline", S.useDesignBg); bgReset.type = "button";
  bgReset.style.display = "none";
  bgBtn.addEventListener("click", function () { bgFile.click(); });
  bgReset.addEventListener("click", function () {
    state.customBg = null; bgBtn.textContent = S.chooseBg; bgReset.style.display = "none"; draw();
  });
  bgFile.addEventListener("change", function () {
    loadFile(bgFile.files[0], function (img) {
      state.customBg = img; bgBtn.textContent = S.changeBg; bgReset.style.display = "";
    });
  });
  bgFs.appendChild(bgFile); bgFs.appendChild(bgBtn); bgFs.appendChild(bgReset);
  bgFs.appendChild(el("p", "bw-hint", S.photoNote)); curSec.appendChild(bgFs);

  var status = el("p", "bw-status"); status.setAttribute("role", "status");
  function setStatus(m) { status.textContent = m; }

  function options() {
    return { name: state.name, age: state.age, message: state.message, font: state.font,
      textColor: state.textColor, photo: state.photo, photoZoom: state.zoom,
      photoX: state.posX, photoY: state.posY, showPhotoFrame: state.usePhoto,
      greeting: greeting, yourName: S.yourName, yourPhoto: S.yourPhoto,
      ageLabel: state.age.trim() ? S.ageBadge(state.age.trim()) : "",
      bgImage: state.customBg || state.bgImg, fromName: state.fromName,
      stickers: state.stickers, letterMode: cat.letter, photoShape: state.photoShape };
  }
  function draw() {
    var f = state.format, scale = 1080 / f.w;
    canvas.width = Math.round(f.w * scale); canvas.height = Math.round(f.h * scale);
    hint.textContent = S.live + " " + f.w + "×" + f.h;
    var ctx = canvas.getContext("2d"); if (!ctx) return;
    drawCard(ctx, canvas.width, canvas.height, t, options());
    if (document.fonts && document.fonts.ready)
      document.fonts.ready.then(function () {
        var c2 = canvas.getContext("2d");
        if (c2) drawCard(c2, canvas.width, canvas.height, t, options());
      }).catch(function () {});
  }
  var bg = new Image(); bg.crossOrigin = "anonymous";
  bg.onload = function () { state.bgImg = bg; draw(); };
  bg.onerror = function () { state.bgImg = null; draw(); };
  bg.src = asset(t.bg);
  draw();

  function fileName(ext) {
    var n = (state.name.trim() || "card").toLowerCase()
      .replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "") || "card";
    return (t.occasion || "happy-birthday") + "-" + n + "-" + t.family + "." + ext;
  }
  function saveBlob(blob, name) {
    var url = URL.createObjectURL(blob), a = el("a");
    a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
  }
  function renderBlob(type) {
    return Promise.resolve(document.fonts ? document.fonts.ready : null).then(function () {
      var f = state.format, off = el("canvas"); off.width = f.w; off.height = f.h;
      drawCard(off.getContext("2d"), off.width, off.height, t, options());
      return new Promise(function (res, rej) {
        off.toBlob(function (b) { b ? res(b) : rej(new Error("export")); },
          type, type === "image/jpeg" ? 0.96 : undefined);
      });
    });
  }
  function download(type) {
    renderBlob(type).then(function (blob) {
      saveBlob(blob, fileName(type === "image/png" ? "png" : "jpg"));
      setStatus(S.downloaded + " " + state.format.w + "×" + state.format.h +
        " " + (type === "image/png" ? "PNG" : "JPG"));
    }).catch(function () { setStatus(S.failed); });
  }
  function downloadGif() {
    Promise.resolve(document.fonts ? document.fonts.ready : null).then(function () {
      var f = state.format, gw = 540, gh = Math.round(540 * f.h / f.w), frames = [];
      for (var i = 0; i < 12; i++) {
        var off = el("canvas"); off.width = gw; off.height = gh;
        var ctx = off.getContext("2d"), o = options(); o.sparklePhase = i / 12;
        drawCard(ctx, gw, gh, t, o);
        frames.push(ctx.getImageData(0, 0, gw, gh));
      }
      saveBlob(encodeGif(frames, 90), fileName("gif"));
      setStatus(S.downloaded + " " + gw + "×" + gh + " GIF");
    }).catch(function () { setStatus(S.failed); });
  }
  function copyText(text) {
    function done() { setStatus(S.copied); }
    if (navigator.clipboard && navigator.clipboard.writeText)
      navigator.clipboard.writeText(text).then(done).catch(function () { fallback(); });
    else fallback();
    function fallback() {
      var ta = el("textarea"); ta.value = text;
      ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); done(); } catch (e) { setStatus(S.shareNo); }
      ta.remove();
    }
  }
  function wishesText() {
    return greeting + (state.name.trim() ? " " + state.name.trim() : "") + "!" +
      (state.message.trim() ? "\n" + state.message.trim() : "") +
      (state.fromName.trim() ? "\n— " + state.fromName.trim() : "");
  }
  function share() {
    renderBlob("image/jpeg").then(function (blob) {
      var file = new File([blob], fileName("jpg"), { type: "image/jpeg" });
      if (navigator.canShare && navigator.canShare({ files: [file] }) && navigator.share)
        return navigator.share({ files: [file], title: greeting, text: wishesText() })
          .then(function () { setStatus(S.shared); });
      setStatus(S.shareNo);
    }).catch(function (e) { if (e.name !== "AbortError") setStatus(S.shareNo); });
  }
  function btnRow(buttons, cls) {
    var r = el("div", "bw-btn-row" + (cls ? " " + cls : ""));
    buttons.forEach(function (b) { r.appendChild(b); });
    curSec.appendChild(r); return r;
  }
  var ICONS = {
    download: "M12 3v10.6l3.6-3.6L17 11.4l-5 5-5-5 1.4-1.4L12 13.6V3h0zm-7 15h14v3H5v-3z",
    copy: "M16 1H4a2 2 0 0 0-2 2v14h2V3h12V1zm3 4H8a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2zm0 16H8V7h11v14z",
    share: "M18 16.1c-.8 0-1.5.3-2 .8L8.9 12.7a3.3 3.3 0 0 0 0-1.4l7-4.1c.6.5 1.3.8 2.1.8a3.5 3.5 0 1 0-3.5-3.5c0 .3 0 .5.1.8L8 9.4a3.5 3.5 0 1 0 0 5.2l7.1 4.2c-.1.2-.1.5-.1.7a3.5 3.5 0 1 0 3-3.4z",
    facebook: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z",
    whatsapp: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.034 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.435-4.437 9.889-9.885 9.889m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413",
    x: "M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z",
    pinterest: "M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026L12.017 0z" };
  function icon(name) {
    return '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="' + ICONS[name] + '"/></svg>';
  }
  function actionBtn(label, cls, fn, iconName) {
    var b = el("button", "bw-btn " + cls); b.type = "button";
    b.innerHTML = iconName ? icon(iconName) : "";
    b.appendChild(el("span", null, label));
    b.addEventListener("click", fn); return b;
  }
  section(S.secDownload);
  curSec.appendChild(el("p", "bw-hint", S.downloadHint));
  btnRow([actionBtn(S.dlJpg, "bw-btn-magenta bw-btn-big", withAdPop(function () { download("image/jpeg"); }), "download"),
          actionBtn(S.dlPng, "bw-btn-violet bw-btn-big", withAdPop(function () { download("image/png"); }), "download"),
          actionBtn(S.dlGif, "bw-btn-gold bw-btn-big", withAdPop(downloadGif), "download")], "bw-dl-row");
  section(S.secShare);
  curSec.appendChild(el("p", "bw-hint", S.shareHint));
  btnRow([actionBtn(S.copyWishes, "bw-btn-outline", withAdPop(function () { copyText(wishesText()); }), "copy"),
          actionBtn(S.copyLink, "bw-btn-outline", withAdPop(function () { copyText(location.href); }), "copy"),
          actionBtn(S.share, "bw-btn-outline", withAdPop(share), "share")], "bw-share-row");
  var pageUrl = encodeURIComponent(location.href);
  var shareText = encodeURIComponent(greeting + "! " + location.href);
  var social = el("div", "bw-share-grid");
  [["WhatsApp", "whatsapp", "bw-share-wa", "https://wa.me/?text=" + shareText],
   ["Facebook", "facebook", "bw-share-fb", "https://www.facebook.com/sharer/sharer.php?u=" + pageUrl],
   ["X", "x", "bw-share-x", "https://twitter.com/intent/tweet?text=" + shareText],
   ["Pinterest", "pinterest", "bw-share-pin", "https://pinterest.com/pin/create/button/?url=" + pageUrl +
     "&description=" + encodeURIComponent(t.title)]].forEach(function (s) {
    var a = el("a", "bw-btn bw-share-btn " + s[2]);
    a.innerHTML = icon(s[1]);
    a.appendChild(el("span", null, s[0]));
    a.href = s[3]; a.target = "_blank"; a.rel = "noopener noreferrer";
    a.setAttribute("aria-label", "Share on " + s[0]);
    a.addEventListener("click", function () { adPopOnce(); });
    social.appendChild(a);
  });
  curSec.appendChild(social);
  curSec.appendChild(status);
}

})();