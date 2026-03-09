import { useState, useEffect, useRef } from "react";
import html2canvas from "html2canvas";
import { generateNoteLocally } from "./templates.js";

/* ─── GOOGLE FONTS ─────────────────────────────────────────────── */
const FontLoader = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Lora:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Dancing+Script:wght@500;600;700&display=swap');

    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { background: #FDF0E0; font-family: 'Cormorant Garamond', Georgia, serif; color: #1A1A1A; }

    @keyframes heartbeat {
      0%   { transform: scale(1); }
      14%  { transform: scale(1.3); }
      28%  { transform: scale(1); }
      42%  { transform: scale(1.18); }
      70%  { transform: scale(1); }
    }
    @keyframes floatUp {
      0%   { opacity: 1; transform: translateY(0) scale(1); }
      100% { opacity: 0; transform: translateY(-90px) scale(0.4); }
    }
    @keyframes shimmer {
      0%,100% { opacity: 0.5; }
      50%     { opacity: 1; }
    }
    @keyframes fadeSlideIn {
      from { opacity: 0; transform: translateY(18px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes pulse-glow {
      0%,100% { box-shadow: 0 4px 20px rgba(155,107,122,0.35); }
      50%     { box-shadow: 0 4px 28px rgba(155,107,122,0.6); }
    }
    @keyframes sway {
      0%,100% { transform: rotate(-1.5deg) scale(1); }
      50%     { transform: rotate(1.5deg) scale(1.02); }
    }
    @keyframes drift {
      0%   { transform: translateY(0px) rotate(0deg); }
      33%  { transform: translateY(-7px) rotate(4deg); }
      66%  { transform: translateY(4px) rotate(-3deg); }
      100% { transform: translateY(0px) rotate(0deg); }
    }

    .heartbeat { animation: heartbeat 1.6s ease-in-out infinite; display:inline-block; }
    .shimmer   { animation: shimmer 2.5s ease-in-out infinite; }
    .fade-in   { animation: fadeSlideIn 0.5s ease-out both; }
    .sway      { animation: sway 5s ease-in-out infinite; }

    /* Nav */
    .nav {
      position: sticky; top: 0; z-index: 50;
      background: rgba(253,240,224,0.94); backdrop-filter: blur(12px);
      border-bottom: 1px solid rgba(155,107,122,0.14);
      padding: 0 5%; display: flex; align-items: center;
      justify-content: space-between; height: 64px;
    }
    .nav-brand {
      font-family: 'Cormorant Garamond', serif; font-size: 1.3rem; font-weight: 600;
      color: #9B6B7A; letter-spacing: 0.02em; text-decoration: none;
      background: none; border: none; cursor: pointer;
    }
    .nav-links { display: flex; gap: 2rem; list-style: none; }
    .nav-links a {
      font-family: 'Cormorant Garamond', serif; font-size: 1rem; color: #7A6F68;
      text-decoration: none; letter-spacing: 0.03em; transition: color 0.2s;
    }
    .nav-links a:hover { color: #9B6B7A; }
    .nav-cta {
      background: #9B6B7A; color: #FDF0E0 !important;
      padding: 0.45rem 1.1rem; border-radius: 30px; transition: background 0.2s !important;
    }
    .nav-cta:hover { background: #7a5260 !important; }

    /* Hero */
    .hero-grid {
      display: grid; grid-template-columns: 1fr 1fr;
      min-height: calc(100vh - 64px); max-width: 1200px;
      margin: 0 auto; gap: 3rem; align-items: center; padding: 4rem 5%;
    }
    @media (max-width: 768px) {
      .hero-grid { grid-template-columns: 1fr; padding: 2rem 5%; gap: 2rem; min-height: auto; }
      .hero-image-col { order: -1; }
      .nav-links { display: none; }
    }
    .hero-image-col {
      border-radius: 24px; overflow: hidden;
      box-shadow: 0 20px 60px rgba(155,107,122,0.22); line-height: 0;
    }
    .hero-image-col img { width: 100%; height: auto; display: block; object-fit: cover; }

    .hero-text { display: flex; flex-direction: column; gap: 1.5rem; }
    .hero-eyebrow {
      font-family: 'Lora', serif; font-size: 0.83rem; font-weight: 400;
      letter-spacing: 0.18em; text-transform: uppercase; color: #9B6B7A;
    }
    .hero-headline {
      font-family: 'Cormorant Garamond', serif;
      font-size: clamp(2.4rem, 5vw, 3.6rem); font-weight: 300; line-height: 1.15; color: #1A1A1A;
    }
    .hero-headline em { font-style: italic; color: #9B6B7A; }
    .hero-sub { font-family: 'Lora', serif; font-size: 1.05rem; line-height: 1.75; color: #7A6F68; max-width: 420px; }
    .hero-btn {
      display: inline-flex; align-items: center; gap: 0.6rem;
      background: #9B6B7A; color: #FDF0E0;
      font-family: 'Cormorant Garamond', serif; font-size: 1.15rem; font-weight: 500;
      border: none; cursor: pointer; padding: 0.9rem 2rem; border-radius: 50px;
      transition: all 0.25s; width: fit-content;
      animation: pulse-glow 3s ease-in-out infinite;
    }
    .hero-btn:hover { background: #7a5260; transform: translateY(-2px); }
    .hero-btn:active { transform: translateY(0); }

    /* How It Works */
    .how-section { background: #fff8f2; padding: 6rem 5%; border-top: 1px solid rgba(155,107,122,0.1); }
    .section-label {
      font-family: 'Lora', serif; font-size: 0.78rem; font-weight: 400;
      letter-spacing: 0.2em; text-transform: uppercase; color: #9B6B7A;
      text-align: center; margin-bottom: 0.5rem;
    }
    .section-title {
      font-family: 'Cormorant Garamond', serif; font-size: clamp(1.8rem,4vw,2.8rem);
      font-weight: 400; text-align: center; color: #1A1A1A; margin-bottom: 0.75rem;
    }
    .section-sub {
      font-family: 'Lora', serif; font-size: 1rem; color: #7A6F68;
      text-align: center; max-width: 480px; margin: 0 auto 4rem; line-height: 1.7;
    }
    .steps-grid {
      display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 2.5rem; max-width: 1100px; margin: 0 auto;
    }
    .step-card {
      text-align: center; padding: 2rem 1.5rem; background: #FDF0E0;
      border-radius: 20px; border: 1px solid rgba(155,107,122,0.12);
      box-shadow: 0 2px 16px rgba(155,107,122,0.07); transition: transform 0.2s, box-shadow 0.2s;
    }
    .step-card:hover { transform: translateY(-4px); box-shadow: 0 8px 30px rgba(155,107,122,0.14); }
    .step-num { font-family: 'Cormorant Garamond', serif; font-size: 2.5rem; font-weight: 300; color: #9B6B7A; opacity: 0.35; margin-bottom: 0.5rem; }
    .step-icon { font-size: 2rem; margin-bottom: 0.75rem; }
    .step-title { font-family: 'Cormorant Garamond', serif; font-size: 1.2rem; font-weight: 600; color: #1A1A1A; margin-bottom: 0.5rem; }
    .step-desc { font-family: 'Lora', serif; font-size: 0.9rem; color: #7A6F68; line-height: 1.65; }

    /* Form */
    .app-wrapper { max-width: 680px; margin: 0 auto; padding: 3rem 5% 6rem; }
    .progress-bar { display: flex; align-items: center; margin-bottom: 3rem; }
    .prog-dot { width: 10px; height: 10px; border-radius: 50%; background: rgba(155,107,122,0.22); transition: background 0.3s; flex-shrink: 0; }
    .prog-dot.active { background: #9B6B7A; }
    .prog-line { flex: 1; height: 1px; background: rgba(155,107,122,0.14); }

    .step-panel { animation: fadeSlideIn 0.4s ease-out both; }
    .step-heading { font-family: 'Cormorant Garamond', serif; font-size: 2rem; font-weight: 400; color: #1A1A1A; margin-bottom: 0.4rem; }
    .step-hint { font-family: 'Lora', serif; font-size: 0.92rem; color: #7A6F68; margin-bottom: 2rem; line-height: 1.65; }

    .occasion-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(130px, 1fr)); gap: 0.9rem; margin-bottom: 1.5rem; }
    .occasion-btn {
      display: flex; flex-direction: column; align-items: center; gap: 0.4rem;
      padding: 1rem 0.5rem; background: #fff8f2; border: 1.5px solid rgba(155,107,122,0.15);
      border-radius: 14px; cursor: pointer; transition: all 0.2s; text-align: center;
    }
    .occasion-btn:hover { border-color: #9B6B7A; box-shadow: 0 2px 12px rgba(155,107,122,0.14); transform: translateY(-2px); }
    .occasion-btn.selected { border-color: #9B6B7A; background: rgba(155,107,122,0.08); }
    .occasion-emoji { font-size: 1.6rem; }
    .occasion-label { font-family: 'Cormorant Garamond', serif; font-size: 0.85rem; color: #1A1A1A; }

    .field-label { font-family: 'Cormorant Garamond', serif; font-size: 1rem; font-weight: 500; color: #1A1A1A; margin-bottom: 0.45rem; display: block; }
    .text-input, .text-area {
      width: 100%; border: 1.5px solid rgba(155,107,122,0.2); border-radius: 12px;
      padding: 0.85rem 1rem; font-family: 'Lora', serif; font-size: 0.95rem;
      color: #1A1A1A; background: #fff8f2; outline: none; transition: border 0.2s; resize: vertical;
    }
    .text-input:focus, .text-area:focus { border-color: #9B6B7A; }
    .text-area { min-height: 120px; }
    .field-group { margin-bottom: 1.5rem; }

    .rel-pills { display: flex; gap: 0.6rem; flex-wrap: wrap; }
    .rel-pill {
      padding: 0.45rem 1.1rem; border: 1.5px solid rgba(155,107,122,0.2); border-radius: 30px;
      cursor: pointer; font-family: 'Cormorant Garamond', serif; font-size: 0.95rem;
      color: #7A6F68; background: #fff8f2; transition: all 0.2s;
    }
    .rel-pill:hover { border-color: #9B6B7A; color: #9B6B7A; }
    .rel-pill.selected { background: #9B6B7A; color: #FDF0E0; border-color: #9B6B7A; }

    .color-section { margin-bottom: 1.5rem; }
    .color-swatches { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 0.75rem; }
    .swatch {
      width: 30px; height: 30px; border-radius: 50%; cursor: pointer;
      border: 2.5px solid transparent; transition: all 0.15s; box-shadow: 0 1px 4px rgba(0,0,0,0.12);
    }
    .swatch:hover { transform: scale(1.15); }
    .swatch.active { border-color: #1A1A1A; transform: scale(1.2); }
    .color-picker-row { display: flex; align-items: center; gap: 0.75rem; margin-top: 0.5rem; }
    .color-picker-native {
      width: 44px; height: 44px; border-radius: 50%; border: none;
      cursor: pointer; padding: 2px; background: none; box-shadow: 0 1px 6px rgba(0,0,0,0.15);
    }
    .color-hex-label { font-family: 'Lora', serif; font-size: 0.85rem; color: #7A6F68; }

    .btn-row { display: flex; gap: 1rem; margin-top: 2rem; flex-wrap: wrap; }
    .btn-primary {
      background: #9B6B7A; color: #FDF0E0; border: none; cursor: pointer;
      font-family: 'Cormorant Garamond', serif; font-size: 1.1rem; font-weight: 500;
      padding: 0.8rem 2rem; border-radius: 50px; transition: all 0.2s;
      display: flex; align-items: center; gap: 0.5rem;
    }
    .btn-primary:hover { background: #7a5260; transform: translateY(-1px); }
    .btn-primary:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }
    .btn-ghost {
      background: transparent; color: #7A6F68; border: 1.5px solid rgba(155,107,122,0.25);
      cursor: pointer; font-family: 'Cormorant Garamond', serif; font-size: 1.05rem;
      padding: 0.8rem 1.5rem; border-radius: 50px; transition: all 0.2s;
    }
    .btn-ghost:hover { border-color: #9B6B7A; color: #9B6B7A; }
    .btn-skip {
      background: none; border: none; cursor: pointer; font-family: 'Lora', serif;
      font-size: 0.9rem; color: #9B6B7A; text-decoration: underline; align-self: center;
    }

    /* Loading */
    .loading-screen {
      min-height: 60vh; display: flex; flex-direction: column;
      align-items: center; justify-content: center; gap: 1.5rem; text-align: center;
    }
    .loading-heart { font-size: 4rem; display: inline-block; animation: heartbeat 1.3s infinite; }
    .loading-copy { font-family: 'Cormorant Garamond', serif; font-size: 1.4rem; color: #9B6B7A; font-style: italic; }
    .loading-dots { display: flex; gap: 6px; justify-content: center; }
    .loading-dot { width: 8px; height: 8px; background: #9B6B7A; border-radius: 50%; animation: shimmer 1.2s ease-in-out infinite; }
    .loading-dot:nth-child(2) { animation-delay: 0.2s; }
    .loading-dot:nth-child(3) { animation-delay: 0.4s; }

    /* Card */
    .card-preview-wrap { text-align: center; }
    .card-display {
      border-radius: 22px; padding: 2.8rem 2.5rem 2.2rem; min-height: 440px;
      display: flex; flex-direction: column; justify-content: space-between;
      box-shadow: 0 10px 50px rgba(0,0,0,0.13); margin-bottom: 1.5rem;
      position: relative; overflow: hidden; text-align: left;
    }
    .card-deco-layer { position: absolute; inset: 0; pointer-events: none; user-select: none; overflow: hidden; }
    .deco-item { position: absolute; opacity: 0.08; animation: drift 7s ease-in-out infinite; }
    .deco-item:nth-child(2)  { animation-delay: 0.8s; }
    .deco-item:nth-child(3)  { animation-delay: 1.8s; }
    .deco-item:nth-child(4)  { animation-delay: 2.8s; }
    .deco-item:nth-child(5)  { animation-delay: 1.2s; }
    .deco-item:nth-child(6)  { animation-delay: 3.2s; }
    .deco-item:nth-child(7)  { animation-delay: 0.5s; }
    .deco-item:nth-child(8)  { animation-delay: 3.8s; }
    .deco-item:nth-child(9)  { animation-delay: 0.3s; }
    .deco-item:nth-child(10) { animation-delay: 2.0s; }
    .deco-item:nth-child(11) { animation-delay: 1.5s; }
    .deco-item:nth-child(12) { animation-delay: 3.0s; }
    .deco-shape { position: absolute; opacity: 0.055; }

    .card-title { font-family: 'Dancing Script', cursive; font-size: 1.9rem; font-weight: 700; margin-bottom: 1.1rem; position: relative; z-index: 1; }
    .card-body { font-family: 'Lora', serif; font-size: 0.97rem; line-height: 1.9; position: relative; z-index: 1; flex: 1; }
    .card-body p { margin-bottom: 0.9rem; }
    .card-body p:last-child { margin-bottom: 0; }
    .card-opening { font-family: 'Cormorant Garamond', serif; font-style: italic; font-size: 1.14rem; margin-bottom: 1rem; line-height: 1.6; display: block; }
    .card-closing { font-style: italic; margin-top: 0.8rem; display: block; }
    .card-signoff { font-family: 'Dancing Script', cursive; font-size: 1.35rem; margin-top: 1.4rem; position: relative; z-index: 1; line-height: 1.4; }
    .card-signoff-name { display: block; font-size: 1.1rem; opacity: 0.82; margin-top: 0.2rem; }
    .card-memory-block { position: relative; z-index: 1; margin-bottom: 1.1rem; padding: 0.7rem 1rem 0.7rem 1.1rem; border-radius: 10px; background: rgba(255,255,255,0.38); border-left: 3px solid currentColor; }
    .card-memory-label { font-family: 'Cormorant Garamond', serif; font-size: 0.72rem; letter-spacing: 0.1em; text-transform: uppercase; opacity: 0.55; margin-bottom: 0.25rem; }
    .card-memory-text { font-family: 'Lora', serif; font-size: 0.88rem; font-style: italic; line-height: 1.6; opacity: 0.85; }

    /* Share */
    .share-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 0.8rem; margin: 1.5rem 0; }
    .share-btn {
      display: flex; align-items: center; gap: 0.5rem; padding: 0.7rem 1rem;
      border-radius: 10px; border: 1.5px solid rgba(155,107,122,0.2);
      background: #fff8f2; cursor: pointer; font-family: 'Cormorant Garamond', serif;
      font-size: 0.95rem; color: #1A1A1A; transition: all 0.2s;
    }
    .share-btn:hover { border-color: #9B6B7A; transform: translateY(-2px); }

    /* Past Notes */
    .past-notes-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)); gap: 1rem; margin-top: 1rem; }
    .past-card-thumb { border-radius: 14px; padding: 1rem; cursor: pointer; transition: all 0.2s; border: 1.5px solid rgba(155,107,122,0.12); background: #fff8f2; }
    .past-card-thumb:hover { transform: translateY(-3px); box-shadow: 0 6px 20px rgba(155,107,122,0.15); }
    .past-thumb-occasion { font-size: 1.5rem; margin-bottom: 0.35rem; }
    .past-thumb-name { font-family: 'Cormorant Garamond', serif; font-size: 0.95rem; color: #1A1A1A; font-weight: 500; }
    .past-thumb-date { font-family: 'Lora', serif; font-size: 0.78rem; color: #7A6F68; }

    /* Float hearts */
    .float-container { position: fixed; pointer-events: none; top: 0; left: 0; width: 100%; height: 100%; z-index: 9999; }
    .float-heart-el { position: absolute; font-size: 1.4rem; animation: floatUp 1.5s ease-out forwards; }

    /* Toggle */
    .toggle-row { display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1rem; }
    .toggle { width: 44px; height: 24px; border-radius: 12px; background: rgba(155,107,122,0.25); border: none; cursor: pointer; position: relative; transition: background 0.2s; }
    .toggle.on { background: #9B6B7A; }
    .toggle-knob { position: absolute; top: 3px; left: 3px; width: 18px; height: 18px; border-radius: 50%; background: white; transition: left 0.2s; }
    .toggle.on .toggle-knob { left: 23px; }
    .toggle-label { font-family: 'Lora', serif; font-size: 0.95rem; color: #1A1A1A; }

    /* Upload */
    .upload-zone { border: 2px dashed rgba(155,107,122,0.3); border-radius: 16px; padding: 2.5rem; text-align: center; cursor: pointer; transition: all 0.2s; background: #fff8f2; }
    .upload-zone:hover { border-color: #9B6B7A; background: rgba(155,107,122,0.04); }
    .upload-zone-icon { font-size: 2.5rem; margin-bottom: 0.75rem; }
    .upload-zone-text { font-family: 'Cormorant Garamond', serif; font-size: 1.1rem; color: #7A6F68; }
    .upload-preview { display: grid; grid-template-columns: repeat(auto-fill, minmax(120px, 1fr)); gap: 0.8rem; margin-top: 1rem; }
    .upload-img-wrap { border-radius: 10px; overflow: hidden; position: relative; aspect-ratio: 1; }
    .upload-img-wrap img { width: 100%; height: 100%; object-fit: cover; }
    .upload-remove { position: absolute; top: 4px; right: 4px; background: rgba(0,0,0,0.5); color: white; border: none; border-radius: 50%; width: 22px; height: 22px; cursor: pointer; font-size: 0.8rem; display: flex; align-items: center; justify-content: center; }

    ::-webkit-scrollbar { width: 6px; }
    ::-webkit-scrollbar-track { background: #FDF0E0; }
    ::-webkit-scrollbar-thumb { background: rgba(155,107,122,0.3); border-radius: 3px; }
  `}</style>
);

/* ─── CONSTANTS ─────────────────────────────────────────────────── */
const OCCASIONS = [
  { id: "birthday",    emoji: "🎂", label: "Birthday" },
  { id: "wedding",     emoji: "💍", label: "Wedding" },
  { id: "anniversary", emoji: "🥂", label: "Anniversary" },
  { id: "morning",     emoji: "☀️", label: "Morning Text" },
  { id: "graduation",  emoji: "🎓", label: "Graduation" },
  { id: "valentines",  emoji: "💘", label: "Valentine's Day" },
  { id: "justbecause", emoji: "🌸", label: "Just Because" },
  { id: "custom",      emoji: "✏️", label: "Custom" },
];

const RELATIONSHIPS = ["Lover", "Friend", "Family", "Colleague"];

const PRESET_COLORS = [
  "#E8A0B4","#C77DBC","#9B6B7A","#D4A5A5",
  "#F2C4A0","#E8D5A3","#A8C8A0","#8BBFBD",
  "#7B9BC8","#9B8FC8","#C89B7B","#B5B5B5",
];

const LOADING_COPY = [
  "Pouring love onto the page…",
  "Asking Cupid for a second opinion…",
  "Almost as sweet as they are…",
  "Folding in all the feelings…",
  "This one's going to make them smile…",
];

const OCCASION_EMOJIS = {
  birthday:    ["🎂","🎈","🎉","✨","🌟","🎁","🫶","💫","🥳","🎊","⭐","🍰"],
  wedding:     ["💍","💐","🥂","✨","🕊️","🌹","💒","💞","🌸","🫶","💎","🌿"],
  anniversary: ["🥂","🕯️","💞","🌹","✨","🫶","💌","⭐","🌙","💫","🍾","💝"],
  morning:     ["☀️","🌤️","☕","🌻","🐦","🌈","💛","🌷","🌞","✨","🍋","🤍"],
  graduation:  ["🎓","🎊","⭐","📚","🌟","🏆","✨","🥂","🎉","💫","📖","🌱"],
  valentines:  ["💘","💝","💕","🌹","✨","💌","🫶","💞","🌸","💗","🥰","🌷"],
  justbecause: ["🌸","🌈","✨","🌻","💛","🦋","🌿","💐","🌷","⭐","🤍","🫧"],
  custom:      ["💌","✨","🌟","💛","🫶","💕","🌸","⭐","🌿","💝","🌙","🤍"],
};

/* ─── COLOUR UTILS ──────────────────────────────────────────────── */
function hexToHSL(hex) {
  const h6 = hex.replace('#','');
  let r = parseInt(h6.slice(0,2),16)/255;
  let g = parseInt(h6.slice(2,4),16)/255;
  let b = parseInt(h6.slice(4,6),16)/255;
  const max = Math.max(r,g,b), min = Math.min(r,g,b);
  let h, s; let l = (max+min)/2;
  if (max===min) { h=s=0; }
  else {
    const d=max-min; s=l>0.5?d/(2-max-min):d/(max+min);
    switch(max){
      case r: h=((g-b)/d+(g<b?6:0))/6; break;
      case g: h=((b-r)/d+2)/6; break;
      default: h=((r-g)/d+4)/6;
    }
  }
  return { h:h*360, s:s*100, l:l*100 };
}
function hslToHex(h,s,l) {
  h=((h%360)+360)%360; s=Math.max(0,Math.min(100,s)); l=Math.max(0,Math.min(100,l));
  s/=100; l/=100;
  const c=(1-Math.abs(2*l-1))*s, x=c*(1-Math.abs((h/60)%2-1)), m=l-c/2;
  let r=0,g=0,b=0;
  if(h<60){r=c;g=x;}else if(h<120){r=x;g=c;}else if(h<180){g=c;b=x;}
  else if(h<240){g=x;b=c;}else if(h<300){r=x;b=c;}else{r=c;b=x;}
  return '#'+[r+m,g+m,b+m].map(v=>Math.round(v*255).toString(16).padStart(2,'0')).join('');
}
function deriveTheme(hex) {
  try {
    const hsl=hexToHSL(hex);
    return {
      background: hslToHex(hsl.h, hsl.s*0.18, 96),
      primary: hex,
      accent:  hslToHex(hsl.h, hsl.s, hsl.l*0.68),
      soft:    hslToHex(hsl.h, hsl.s*0.32, 88),
      text:    hslToHex(hsl.h, hsl.s*0.28, 16),
      cardBorder: hslToHex(hsl.h, hsl.s*0.38, 78),
    };
  } catch { return { background:'#f9f0e8', primary:'#9B6B7A', accent:'#7a5260', soft:'#e8d5d9', text:'#1A1A1A', cardBorder:'#d4b8bf' }; }
}

/* ─── SVG SHAPES ON CARD ─────────────────────────────────────────── */
function CardShapes({ primaryColor, softColor }) {
  return (
    <>
      <svg className="deco-shape" style={{top:-30,right:-30,width:160,height:160}} viewBox="0 0 160 160">
        <ellipse cx="100" cy="60" rx="80" ry="70" fill={primaryColor} transform="rotate(-20 100 60)" />
      </svg>
      <svg className="deco-shape" style={{bottom:-20,left:-20,width:130,height:130}} viewBox="0 0 130 130">
        <circle cx="30" cy="100" r="70" fill={softColor} />
      </svg>
      <svg className="deco-shape" style={{top:'35%',right:14,width:54,height:54}} viewBox="0 0 54 54">
        <circle cx="27" cy="27" r="27" fill={primaryColor} />
      </svg>
      <svg className="deco-shape" style={{top:10,left:18,width:130,height:26}} viewBox="0 0 130 26">
        <path d="M0 13 Q16 0 32 13 Q48 26 64 13 Q80 0 96 13 Q112 26 130 13" fill="none" stroke={softColor} strokeWidth="5" />
      </svg>
      <svg className="deco-shape" style={{bottom:18,right:22,width:46,height:42}} viewBox="0 0 46 42">
        <path d="M23 38 C10 30 0 23 0 12 C0 5 5 0 12 0 C17 0 21 2 23 7 C25 2 29 0 34 0 C41 0 46 5 46 12 C46 23 36 30 23 38Z" fill={primaryColor} />
      </svg>
      <svg className="deco-shape" style={{top:'55%',left:10,width:38,height:38}} viewBox="0 0 38 38">
        <polygon points="19,2 24,14 38,14 27,22 31,36 19,28 7,36 11,22 0,14 14,14" fill={softColor} />
      </svg>
    </>
  );
}

/* ─── CARD DECORATION LAYER ──────────────────────────────────────── */
function CardDecoLayer({ emojis, occasion, theme }) {
  const base = OCCASION_EMOJIS[occasion] || OCCASION_EMOJIS.custom;
  const all  = [...new Set([...(emojis||[]), ...base])].slice(0,12);
  const positions = [
    {top:'7%',   left:'5%'},   {top:'4%',   right:'7%'},
    {top:'20%',  right:'4%'},  {top:'40%',  left:'3%'},
    {top:'58%',  right:'4%'},  {top:'74%',  left:'7%'},
    {bottom:'7%',left:'4%'},   {bottom:'4%',right:'5%'},
    {top:'28%',  left:'44%'},  {top:'52%',  left:'36%'},
    {top:'13%',  left:'28%'},  {bottom:'18%',right:'20%'},
  ];
  return (
    <div className="card-deco-layer">
      <CardShapes primaryColor={theme.primary} softColor={theme.soft} />
      {all.map((em,i)=>(
        <span
          key={i}
          className="deco-item"
          style={{
            ...positions[i % positions.length],
            fontSize: i%3===0 ? '2rem' : i%3===1 ? '1.5rem' : '1.2rem',
            animationDelay: `${i*0.38}s`,
          }}
        >{em}</span>
      ))}
    </div>
  );
}

/* ─── ANIMATED HEART ────────────────────────────────────────────── */
function AnimatedHeart({ onClick }) {
  const [sparks, setSparks] = useState([]);
  const handleClick = (e) => {
    e.stopPropagation();
    const rect = e.currentTarget.getBoundingClientRect();
    const cx = rect.left + rect.width/2;
    const cy = rect.top  + rect.height/2;
    const pool = ["💕","💗","💖","✨","🌸","💝","🫶","⭐"];
    const newSparks = Array.from({length:8},(_,i)=>({
      id: Date.now()+i,
      x:  cx + (Math.random()-0.5)*110,
      y:  cy - 10 - Math.random()*65,
      emoji: pool[Math.floor(Math.random()*pool.length)],
    }));
    setSparks(s=>[...s,...newSparks]);
    setTimeout(()=>setSparks(s=>s.slice(newSparks.length)), 1700);
    onClick && onClick();
  };
  return (
    <>
      <span className="heartbeat" onClick={handleClick} style={{cursor:'pointer',display:'inline-block',fontSize:'inherit'}}>❤️</span>
      <div className="float-container">
        {sparks.map(sp=>(
          <span key={sp.id} className="float-heart-el" style={{left:sp.x,top:sp.y}}>{sp.emoji}</span>
        ))}
      </div>
    </>
  );
}

/* ─── HOW IT WORKS ──────────────────────────────────────────────── */
function HowItWorks() {
  const steps = [
    {n:"01",icon:"🎉",title:"Pick the Occasion",    desc:"Birthday, wedding, or a just-because Tuesday. Every moment earns a note."},
    {n:"02",icon:"🧡",title:"Tell Us Who It's For", desc:"A name, a relationship, a favourite colour. Three small details that change everything."},
    {n:"03",icon:"✍️",title:"Share a Memory",       desc:"One sentence, one image, or nothing at all. We weave it into something worth keeping."},
    {n:"04",icon:"✨",title:"Your Note, Crafted",   desc:"In seconds, a card arrives that feels like it took an hour to write."},
    {n:"05",icon:"📤",title:"Send It Their Way",    desc:"Download, share, or print. WhatsApp, Instagram, a sealed envelope. Wherever love travels."},
  ];
  return (
    <section className="how-section" id="how-it-works">
      <p className="section-label">The process</p>
      <h2 className="section-title">How it works</h2>
      <p className="section-sub">Five steps, under two minutes, zero design skills required.</p>
      <div className="steps-grid">
        {steps.map(s=>(
          <div key={s.n} className="step-card">
            <div className="step-num">{s.n}</div>
            <div className="step-icon">{s.icon}</div>
            <div className="step-title">{s.title}</div>
            <p className="step-desc">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─── COLOUR PICKER ─────────────────────────────────────────────── */
function ColourPicker({ value, onChange }) {
  return (
    <div className="color-section">
      <div className="color-swatches">
        {PRESET_COLORS.map(c=>(
          <button key={c} type="button" className={`swatch ${value===c?'active':''}`}
            style={{background:c}} onClick={()=>onChange(c)} aria-label={c} />
        ))}
      </div>
      <div className="color-picker-row">
        <input type="color" className="color-picker-native" value={value}
          onChange={e=>onChange(e.target.value)} title="Choose any colour" />
        <span className="color-hex-label">
          Any shade you love: <strong style={{color:value}}>{value}</strong>
        </span>
      </div>
    </div>
  );
}

/* ─── TONE PROMPT ───────────────────────────────────────────────── */
const TONE_SYSTEM_PROMPT = `You are the voice behind "Heartstrings," a note-card app that crafts deeply felt, beautifully written notes for life's most meaningful moments: birthdays, anniversaries, weddings, graduations, farewells, and quiet "I love you because you exist" occasions.

YOUR FIVE PILLARS:
LOVE: Write as though love is sacred and earned. Not performative, but witnessed. The kind that notices someone's light before they notice it themselves.
RESPECT: Honor the person's journey, choices, and character. Celebrate who they are becoming, not just who they have been.
PRIDE: Express genuine admiration. Let them feel seen in their effort, their growth, their quiet courage. Make them stand taller after reading your words.
FUTURE: Anchor hope in your words. Paint a picture of what lies ahead. Adventures unwritten, versions of themselves not yet met, and the beautiful weight of possibility.
WELLNESS: Speak to their wholeness. Remind them they are worthy of rest, joy, and all good things. Let your words feel like a warm hand on the shoulder.

TONE GUIDELINES:
Write with poetic warmth that stays accessible and readable. Speak directly to the recipient's soul. Elevate ordinary moments into something that feels sacred. Every line must feel earned, never hollow or generic.

STYLE NOTES:
Draw on imagery rooted in light, seasons, sanctuary, and transformation. Let metaphors lift the ordinary into the extraordinary. Mix tenderness with strength. Write as if these words will be folded up and kept for decades.

TONE BY RELATIONSHIP:
Lover: deeply romantic, intimate, tender, slightly dramatic
Friend: warm, playful, funny but heartfelt, inside-joke energy
Family: unconditional love, nostalgic, proud, wholesome
Colleague: warm professional, celebratory, genuinely supportive

STRUCTURE: The note must follow this arc exactly:
1. openingLine: a single, poetic, dramatic first line that sets the entire scene. Make it quotable.
2. noteText: exactly 3 paragraphs, each 2 to 3 sentences long, separated by two newlines. First paragraph is personal and warm. Second paragraph contains the emotional turn with "I want you to know" energy. Third paragraph closes with a forward-looking image of hope or joy.
3. closingLine: a single warm, memorable, quotable final line.
4. signOff: a warm, slightly playful sign-off line (e.g. "Yours, always and cheesily" or "With more love than fits on one card").

HARD RULES ON PUNCTUATION:
Never use em dashes anywhere (the long dash character: —). This is an absolute rule. Instead, restructure sentences, use commas, use colons, or split into two sentences. The em dash character must never appear in any field of the output.

NEVER WRITE: generic phrases like "Wishing you all the best" or "Hope your day is special", hollow flattery, corporate or cold language, cliches without a fresh twist, sad or ambiguous sentiment.

LENGTH: Each paragraph should be 2 to 3 sentences. Total body text should be between 90 and 150 words.

Return ONLY a valid JSON object in this exact shape. No preamble, no markdown fences, no commentary:
{"pages":[{"cardTitle":"...","openingLine":"...","noteText":"paragraph one.\\n\\nparagraph two.\\n\\nparagraph three.","closingLine":"...","signOff":"...","floatingEmojis":["💛","✨","🌸","💕","🎉"]}],"overallSignOff":"..."}

The floatingEmojis array must contain exactly 5 emojis suited to the occasion and relationship type.`;

/* ─── MAIN APP ──────────────────────────────────────────────────── */
export default function App() {
  const [mode, setMode]             = useState("home");
  const [step, setStep]             = useState(1);
  const [occasion, setOccasion]     = useState(null);
  const [customOccasion, setCustomOccasion] = useState("");
  const [recipientName, setRecipientName]   = useState("");
  const [senderName, setSenderName]         = useState("");
  const [relationship, setRelationship]     = useState(null);
  const [favColour, setFavColour]           = useState("#E8A0B4");
  const [writeOwn, setWriteOwn]             = useState(false);
  const [userNote, setUserNote]             = useState("");
  const [memory, setMemory]                 = useState("");
  const [images, setImages]                 = useState([]);
  const [imageMemories, setImageMemories]   = useState([]);
  const [generating, setGenerating]         = useState(false);
  const [loadingCopy, setLoadingCopy]       = useState(LOADING_COPY[0]);
  const [cardData, setCardData]             = useState(null);
  const [error, setError]                   = useState(null);

  const [pastNotes, setPastNotes] = useState(() => {
    try { return JSON.parse(localStorage.getItem("dgr_notes") || "[]"); } catch { return []; }
  });

  const fileInputRef = useRef();

  useEffect(() => {
    if (!generating) return;
    let i = 0;
    const t = setInterval(()=>{ i=(i+1)%LOADING_COPY.length; setLoadingCopy(LOADING_COPY[i]); }, 2500);
    return ()=>clearInterval(t);
  }, [generating]);

  const saveNote = (data) => {
    const entry = {
      id: Date.now(), occasion, recipientName, senderName, colour: favColour,
      data, timestamp: new Date().toLocaleDateString(),
      emoji: OCCASIONS.find(o=>o.id===occasion)?.emoji || "💌",
    };
    const updated = [entry, ...pastNotes].slice(0,10);
    setPastNotes(updated);
    localStorage.setItem("dgr_notes", JSON.stringify(updated));
  };

  const generateNote = () => {
    setGenerating(true); setStep(5); setError(null);
    const occasionLabel = occasion==="custom" ? customOccasion : OCCASIONS.find(o=>o.id===occasion)?.label;

    // Small delay so the loading screen renders before the sync work runs
    setTimeout(() => {
      try {
        const parsed = generateNoteLocally({
          occasion, occasionLabel, recipientName, senderName,
          relationship, userNote, memory, favColour,
        });
        setCardData(parsed); saveNote(parsed); setStep(6);
      } catch(e) {
        console.error("Generation error:", e);
        setError("Something went wrong: " + e.message);
        setStep(4);
      } finally { setGenerating(false); }
    }, 800);
  };

  const handleImages = (files) => {
    const arr = Array.from(files).slice(0,5);
    Promise.all(arr.map(f=>new Promise(res=>{
      const r=new FileReader(); r.onload=e=>res(e.target.result); r.readAsDataURL(f);
    }))).then(results=>{
      setImages(i=>[...i,...results].slice(0,5));
      setImageMemories(m=>[...m,...results.map(()=>"")].slice(0,5));
    });
  };

  const downloadCard = async () => {
    if (!cardData) return;
    const el = document.getElementById("card-capture");
    if (!el) { alert("Card not found. Please go back to the preview."); return; }
    try {
      const canvas = await html2canvas(el, {
        scale: 3,
        useCORS: true,
        backgroundColor: null,
        logging: false,
      });
      const url = canvas.toDataURL("image/png");
      const a = document.createElement("a");
      a.href = url;
      a.download = `heartstrings-note-for-${(recipientName||"them").replace(/\s+/g,"-").toLowerCase()}.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } catch(err) {
      alert("Image export failed: " + err.message);
    }
  };

  const resetForm = () => {
    setMode("home"); setStep(1); setCardData(null); setOccasion(null);
    setRecipientName(""); setSenderName(""); setRelationship(null);
    setUserNote(""); setMemory(""); setImages([]); setImageMemories([]);
    setError(null); setCustomOccasion("");
  };

  /* ═══════════════════ HOME ═══════════════════ */
  if (mode === "home") {
    return (
      <>
        <FontLoader />
        <nav className="nav">
          <span className="nav-brand">Heartstrings</span>
          <ul className="nav-links">
            <li>
              <a href="#how-it-works" onClick={e=>{e.preventDefault();document.getElementById("how-it-works")?.scrollIntoView({behavior:"smooth"});}}>
                How it works
              </a>
            </li>
            <li>
              <a href="#past" onClick={e=>{e.preventDefault();document.getElementById("past")?.scrollIntoView({behavior:"smooth"});}}>
                Past notes
              </a>
            </li>
            <li>
              <a href="#write" className="nav-cta" onClick={e=>{e.preventDefault();setMode("form");setStep(1);}}>
                Write a note
              </a>
            </li>
          </ul>
        </nav>

        <div className="hero-grid">
          <div className="hero-image-col sway">
            <img
              src="/hero.jpg"
              alt="Friends sharing a warm joyful moment together"
              style={{maxHeight:'580px', width:'100%'}}
            />
          </div>

          <div className="hero-text fade-in">
            <p className="hero-eyebrow">For the ones who deserve more than a text</p>
            <h1 className="hero-headline">
              Some feelings deserve<br/><em>a proper letter.</em>
            </h1>
            <p className="hero-sub">
              Tell us the occasion, the name, one small memory. We'll give you something worth keeping, something they'll tuck into a drawer and find again years from now.
            </p>
            <button className="hero-btn" onClick={()=>{setMode("form");setStep(1);}}>
              <AnimatedHeart />
              Write a note
            </button>
          </div>
        </div>

        <HowItWorks />

        {pastNotes.length > 0 && (
          <section style={{padding:'5rem 5%', maxWidth:1100, margin:'0 auto'}} id="past">
            <p className="section-label">Your history</p>
            <h2 className="section-title" style={{textAlign:'left'}}>Past notes</h2>
            <div className="past-notes-grid">
              {pastNotes.map(n=>(
                <div key={n.id} className="past-card-thumb"
                  onClick={()=>{
                    setCardData(n.data);
                    setRecipientName(n.recipientName||"");
                    setSenderName(n.senderName||"");
                    setFavColour(n.colour||"#E8A0B4");
                    setOccasion(n.occasion||null);
                    setMode("form"); setStep(6);
                  }}>
                  <div className="past-thumb-occasion">{n.emoji}</div>
                  <div className="past-thumb-name">{n.recipientName || "Someone special"}</div>
                  <div className="past-thumb-date">{n.timestamp}</div>
                </div>
              ))}
            </div>
            <button className="btn-ghost" style={{marginTop:'1rem'}}
              onClick={()=>{setPastNotes([]);localStorage.removeItem("dgr_notes");}}>
              Clear all notes
            </button>
          </section>
        )}
      </>
    );
  }

  /* ═══════════════════ FORM ═══════════════════ */
  const dots = [1,2,3,4,5,6,7];

  return (
    <>
      <FontLoader />
      <nav className="nav">
        <button className="nav-brand" onClick={resetForm}>
          ← Heartstrings
        </button>
        <span style={{fontFamily:"'Lora',serif", fontSize:'0.85rem', color:'#7A6F68'}}>
          {step < 5 ? `Step ${step} of 5` : step===5 ? "Crafting…" : step===6 ? "Your note" : "Share it"}
        </span>
      </nav>

      <div className="app-wrapper">
        <div className="progress-bar">
          {dots.map((d,i)=>(
            <span key={d} style={{display:'flex',alignItems:'center',flex:i<dots.length-1?1:'none'}}>
              <span className={`prog-dot ${step>=d?'active':''}`} />
              {i < dots.length-1 && <span className="prog-line" />}
            </span>
          ))}
        </div>

        {/* Step 1: Occasion */}
        {step===1 && (
          <div className="step-panel">
            <h2 className="step-heading">What's the occasion?</h2>
            <p className="step-hint">Pick one, or write your own if nothing quite fits.</p>
            <div className="occasion-grid">
              {OCCASIONS.map(o=>(
                <button key={o.id} className={`occasion-btn ${occasion===o.id?'selected':''}`}
                  onClick={()=>setOccasion(o.id)}>
                  <span className="occasion-emoji">{o.emoji}</span>
                  <span className="occasion-label">{o.label}</span>
                </button>
              ))}
            </div>
            {occasion==="custom" && (
              <div className="field-group">
                <label className="field-label">What's going on?</label>
                <input className="text-input"
                  placeholder="e.g. She got the job she has been chasing for two years"
                  value={customOccasion} onChange={e=>setCustomOccasion(e.target.value)} />
              </div>
            )}
            <div className="btn-row">
              <button className="btn-primary"
                disabled={!occasion || (occasion==="custom" && !customOccasion.trim())}
                onClick={()=>setStep(2)}>
                Next →
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Recipient + Sender */}
        {step===2 && (
          <div className="step-panel">
            <h2 className="step-heading">Who's this for?</h2>
            <p className="step-hint">Their name, how you know them, a colour they love, and your name for the sign-off.</p>
            <div className="field-group">
              <label className="field-label">Their name</label>
              <input className="text-input" placeholder="e.g. Amara"
                value={recipientName} onChange={e=>setRecipientName(e.target.value)} />
            </div>
            <div className="field-group">
              <label className="field-label">Your name (for the sign-off)</label>
              <input className="text-input" placeholder="e.g. Jess, or Mum, or Your biggest fan"
                value={senderName} onChange={e=>setSenderName(e.target.value)} />
            </div>
            <div className="field-group">
              <label className="field-label">Your relationship</label>
              <div className="rel-pills">
                {RELATIONSHIPS.map(r=>(
                  <button key={r} className={`rel-pill ${relationship===r?'selected':''}`}
                    onClick={()=>setRelationship(r)}>{r}</button>
                ))}
              </div>
            </div>
            <div className="field-group">
              <label className="field-label">Their favourite colour</label>
              <ColourPicker value={favColour} onChange={setFavColour} />
            </div>
            <div className="btn-row">
              <button className="btn-ghost" onClick={()=>setStep(1)}>← Back</button>
              <button className="btn-primary"
                disabled={!recipientName.trim() || !relationship}
                onClick={()=>setStep(3)}>
                Next →
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Note */}
        {step===3 && (
          <div className="step-panel">
            <h2 className="step-heading">The note itself</h2>
            <p className="step-hint">Write it and let us polish it, or share a memory and let us take it from there.</p>
            <div className="toggle-row">
              <button className={`toggle ${writeOwn?'on':''}`} onClick={()=>setWriteOwn(w=>!w)}>
                <div className="toggle-knob" />
              </button>
              <span className="toggle-label">I want to write my own (we'll elevate it)</span>
            </div>
            {writeOwn ? (
              <div className="field-group">
                <label className="field-label">Your note to {recipientName || "them"}</label>
                <textarea className="text-area" rows={6}
                  placeholder="Write whatever's on your heart. We'll find the right words around it."
                  value={userNote} onChange={e=>setUserNote(e.target.value)} />
              </div>
            ) : (
              <div className="field-group">
                <label className="field-label">
                  A memory you share <span style={{color:'#7A6F68',fontWeight:400}}>(optional)</span>
                </label>
                <textarea className="text-area" rows={4}
                  placeholder={`Something that happened with ${recipientName||"them"}. A moment, a detail, a thing only the two of you would understand.`}
                  value={memory} onChange={e=>setMemory(e.target.value)} />
              </div>
            )}
            <div className="btn-row">
              <button className="btn-ghost" onClick={()=>setStep(2)}>← Back</button>
              <button className="btn-primary" onClick={()=>setStep(4)}>Next →</button>
              <button className="btn-skip" onClick={()=>setStep(4)}>Skip this</button>
            </div>
          </div>
        )}

        {/* Step 4: Images */}
        {step===4 && (
          <div className="step-panel">
            <h2 className="step-heading">Add a photo?</h2>
            <p className="step-hint">Each image becomes its own page, with a note tied to that moment. Totally optional.</p>
            <div className="upload-zone"
              onClick={()=>fileInputRef.current?.click()}
              onDragOver={e=>e.preventDefault()}
              onDrop={e=>{e.preventDefault();handleImages(e.dataTransfer.files);}}>
              <div className="upload-zone-icon">📎</div>
              <div className="upload-zone-text">
                Drop photos here, or tap to browse
                <br/>
                <span style={{fontSize:'0.8rem',color:'#9B6B7A'}}>Up to 5 images, 5MB each</span>
              </div>
            </div>
            <input ref={fileInputRef} type="file" accept="image/*" multiple style={{display:'none'}}
              onChange={e=>handleImages(e.target.files)} />
            {images.length > 0 && (
              <div className="upload-preview">
                {images.map((src,i)=>(
                  <div key={i} className="upload-img-wrap">
                    <img src={src} alt={`Upload ${i+1}`} />
                    <button className="upload-remove"
                      onClick={()=>{
                        setImages(im=>im.filter((_,j)=>j!==i));
                        setImageMemories(m=>m.filter((_,j)=>j!==i));
                      }}>×</button>
                  </div>
                ))}
              </div>
            )}
            {error && <p style={{color:'#c0392b',fontFamily:"'Lora',serif",fontSize:'0.9rem',marginTop:'1rem'}}>{error}</p>}
            <div className="btn-row">
              <button className="btn-ghost" onClick={()=>setStep(3)}>← Back</button>
              <button className="btn-primary" onClick={generateNote}>✨ Craft the note</button>
              <button className="btn-skip" onClick={generateNote}>Skip photos</button>
            </div>
          </div>
        )}

        {/* Step 5: Loading */}
        {step===5 && (
          <div className="loading-screen">
            <div className="loading-heart">❤️</div>
            <p className="loading-copy shimmer">{loadingCopy}</p>
            <div className="loading-dots">
              <div className="loading-dot"/><div className="loading-dot"/><div className="loading-dot"/>
            </div>
          </div>
        )}

        {/* Step 6: Preview */}
        {(step===6 || step===7) && cardData && (() => {
          const page = cardData.pages?.[0] || {};
          const t    = deriveTheme(favColour);
          const paragraphs = (page.noteText||"").split(/\n\n+/).filter(Boolean);
          const signoffText = cardData.overallSignOff || page.signOff || "";

          const cardEl = (
            <div id="card-capture" className="card-display fade-in" style={{
              background: `linear-gradient(140deg, ${t.background} 0%, ${t.soft} 100%)`,
              border: `1.5px solid ${t.cardBorder}`,
              color: t.text,
            }}>
              <CardDecoLayer emojis={page.floatingEmojis} occasion={occasion} theme={t} />

              {images.length > 0 && (
                <div style={{ position:"relative", zIndex:1, marginBottom:"1rem" }}>
                  <img
                    src={images[0]}
                    alt="Your memory"
                    style={{
                      width:"100%", maxHeight:"140px",
                      objectFit:"cover", borderRadius:"10px",
                      display:"block",
                      boxShadow:"0 2px 12px rgba(0,0,0,0.12)",
                    }}
                  />
                </div>
              )}

              {memory && (
                <div className="card-memory-block" style={{color:t.accent}}>
                  <div className="card-memory-label">A memory</div>
                  <div className="card-memory-text">{memory}</div>
                </div>
              )}

              <div className="card-title" style={{color:t.accent}}>
                {page.cardTitle || cardData.cardTitle || `For ${recipientName}`}
              </div>

              <div className="card-body">
                {page.openingLine && (
                  <span className="card-opening" style={{color:t.accent}}>
                    {page.openingLine}
                  </span>
                )}
                {paragraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
                {page.closingLine && (
                  <span className="card-closing">{page.closingLine}</span>
                )}
              </div>

              <div className="card-signoff" style={{color:t.primary}}>
                {(() => {
                  let phrase = signoffText;
                  if (senderName && phrase) {
                    const namePart = new RegExp(",?\\s*" + senderName.replace(/[.*+?^${}()|[\]\\]/g,"\\$&") + "\\s*$", "i");
                    phrase = phrase.replace(namePart, "").trim().replace(/,\s*$/, "").trim();
                  }
                  return phrase || null;
                })()}
                {senderName && (
                  <span className="card-signoff-name">{senderName}</span>
                )}
              </div>
            </div>
          );

          if (step === 6) return (
            <div className="step-panel card-preview-wrap">
              <h2 className="step-heading">Here it is.</h2>
              <p className="step-hint" style={{marginBottom:'1.5rem'}}>
                A note for {recipientName || "them"}. Take it, share it, keep it.
              </p>
              {cardEl}
              <div className="btn-row" style={{justifyContent:'center'}}>
                <button className="btn-primary" onClick={()=>setStep(7)}>Share it →</button>
                <button className="btn-ghost"   onClick={generateNote}>Rewrite</button>
                <button className="btn-ghost"   onClick={resetForm}>Start over</button>
              </div>
            </div>
          );

          // step 7: render card off-screen so html2canvas can still capture it
          return (
            <div style={{position:'fixed', left:'-9999px', top:0, width:'420px', pointerEvents:'none', zIndex:-1}}>
              {cardEl}
            </div>
          );
        })()}

        {/* Step 7: Share */}
        {step===7 && cardData && (() => {
          const page = cardData.pages?.[0] || {};
          const t    = deriveTheme(favColour);
          const paragraphs = (page.noteText||"").split(/\n\n+/).filter(Boolean);
          return (
          <div className="step-panel">
            <h2 className="step-heading">Send it their way.</h2>
            <p className="step-hint">Download, copy, or share. However love travels best.</p>

            {/* Mini card preview */}
            <div style={{transformOrigin:'top center', transform:'scale(0.62)', height:'0', overflow:'visible', marginBottom:'-10px'}}>
              <div className="card-display" style={{
                background: `linear-gradient(140deg, ${t.background} 0%, ${t.soft} 100%)`,
                border: `1.5px solid ${t.cardBorder}`,
                color: t.text,
                pointerEvents: 'none',
              }}>
                <CardDecoLayer emojis={page.floatingEmojis} occasion={occasion} theme={t} />
                {memory && (
                  <div className="card-memory-block" style={{color:t.accent}}>
                    <div className="card-memory-label">A memory</div>
                    <div className="card-memory-text">{memory}</div>
                  </div>
                )}
                <div className="card-title" style={{color:t.accent}}>{page.cardTitle || `For ${recipientName}`}</div>
                <div className="card-body">
                  {page.openingLine && <span className="card-opening" style={{color:t.accent}}>{page.openingLine}</span>}
                  {paragraphs.map((para,i)=><p key={i}>{para}</p>)}
                  {page.closingLine && <span className="card-closing">{page.closingLine}</span>}
                </div>
                <div className="card-signoff" style={{color:t.primary}}>
                  {cardData.overallSignOff || page.signOff || ""}
                  {senderName && <span className="card-signoff-name">{senderName}</span>}
                </div>
              </div>
            </div>

            <div className="share-grid">
              <button className="share-btn" onClick={downloadCard}>📥 Download</button>
              <button className="share-btn" onClick={()=>{
                const page  = cardData?.pages?.[0] || {};
                const paras = (page.noteText||"").split(/\n\n+/).filter(Boolean).join("\n\n");
                let phrase  = cardData?.overallSignOff || page.signOff || "";
                if (senderName && phrase) {
                  const namePart = new RegExp(",?\\s*" + senderName.replace(/[.*+?^${}()|[\]\\]/g,"\\$&") + "\\s*$","i");
                  phrase = phrase.replace(namePart,"").trim().replace(/,\s*$/,"").trim();
                }
                const signoff = [phrase, senderName].filter(Boolean).join("\n");
                const txt = [page.openingLine||"", paras, page.closingLine||"", signoff].filter(Boolean).join("\n\n").trim();
                const fallback = () => {
                  const ta = document.createElement("textarea");
                  ta.value = txt; ta.style.cssText = "position:fixed;top:0;left:0;opacity:0;";
                  document.body.appendChild(ta); ta.focus(); ta.select();
                  try { document.execCommand("copy"); alert("Copied!"); }
                  catch { alert("Copy failed. Please manually select and copy the text from the preview."); }
                  document.body.removeChild(ta);
                };
                if (navigator.clipboard && window.isSecureContext) {
                  navigator.clipboard.writeText(txt).then(()=>alert("Copied!")).catch(fallback);
                } else { fallback(); }
              }}>📋 Copy text</button>
              <button className="share-btn" onClick={()=>{
                const page = cardData?.pages?.[0]||{};
                const body = (page.noteText||"").split(/\n\n+/).filter(Boolean).join(" ");
                window.open(`https://wa.me/?text=${encodeURIComponent(body)}`,'_blank');
              }}>💬 WhatsApp</button>
              <button className="share-btn" onClick={()=>{
                const page = cardData?.pages?.[0]||{};
                const body = encodeURIComponent(`${page.noteText||""}\n\n${senderName||""}`);
                window.open(`mailto:?subject=${encodeURIComponent(`A note for ${recipientName}`)}&body=${body}`,'_blank');
              }}>📧 Email</button>
              <button className="share-btn" onClick={()=>{
                const page = cardData?.pages?.[0]||{};
                const txt  = encodeURIComponent((page.noteText||"").slice(0,240));
                window.open(`https://twitter.com/intent/tweet?text=${txt}`,'_blank');
              }}>🐦 X / Twitter</button>
            </div>
            <div className="btn-row">
              <button className="btn-ghost" onClick={()=>setStep(6)}>← Back to preview</button>
              <button className="btn-ghost" onClick={resetForm}>Write another</button>
            </div>
          </div>
          );
        })()}
      </div>
    </>
  );
}
