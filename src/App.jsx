import { useState, useEffect, useRef, useCallback } from "react";

// ─── DESIGN SYSTEM ────────────────────────────────────────────────────────────

const style = `

@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {

--bg: #05070f;

--bg1: #080c18;

--bg2: #0d1225;

--bg3: #111827;

--border: rgba(255,255,255,0.06);

--border-glow: rgba(99,179,237,0.25);

--text: #e8edf5;

--text2: #8892a4;

--text3: #4f5a6e;

--accent: #63b3ed;

--accent2: #4ade80;

--accent3: #f59e0b;

--accent4: #a78bfa;

--danger: #f87171;

--glow: 0 0 20px rgba(99,179,237,0.15);

--glow-strong: 0 0 40px rgba(99,179,237,0.25);

--font: 'Syne', sans-serif;

--mono: 'JetBrains Mono', monospace;

--radius: 12px;

--sidebar: 220px;

}

html, body, #root { height: 100%; background: var(--bg); }

::-webkit-scrollbar { width: 4px; }

::-webkit-scrollbar-track { background: transparent; }

::-webkit-scrollbar-thumb { background: var(--bg3); border-radius: 2px; }

.platform {

display: flex;

min-height: 100vh;

font-family: var(--font);

background: var(--bg);

color: var(--text);

position: relative;

overflow: hidden;

}

.bg-grid {

position: fixed; inset: 0; pointer-events: none; z-index: 0;

background-image:

linear-gradient(rgba(99,179,237,0.02) 1px, transparent 1px),

linear-gradient(90deg, rgba(99,179,237,0.02) 1px, transparent 1px);

background-size: 40px 40px;

}

.bg-orb {

position: fixed; border-radius: 50%; pointer-events: none; z-index: 0; filter: blur(80px);

}

.bg-orb-1 { width: 500px; height: 500px; background: radial-gradient(circle, rgba(99,179,237,0.06) 0%, transparent 70%); top: -100px; right: -100px; }

.bg-orb-2 { width: 400px; height: 400px; background: radial-gradient(circle, rgba(74,222,128,0.04) 0%, transparent 70%); bottom: 0; left: 100px; }

/* ─── SIDEBAR ─── */

.sidebar {

width: var(--sidebar);

min-height: 100vh;

background: linear-gradient(180deg, var(--bg1) 0%, var(--bg) 100%);

border-right: 1px solid var(--border);

display: flex;

flex-direction: column;

padding: 20px 12px;

position: fixed; top: 0; left: 0; z-index: 100;

gap: 6px;

}

.logo {

padding: 8px 10px 20px;

font-size: 11px;

font-weight: 700;

letter-spacing: 0.18em;

color: var(--accent);

font-family: var(--mono);

}

.logo span { color: var(--text3); }

.nav-section-label {

font-size: 9px; letter-spacing: 0.2em; color: var(--text3);

font-family: var(--mono); padding: 12px 10px 4px; text-transform: uppercase;

}

.nav-item {

display: flex; align-items: center; gap: 10px;

padding: 9px 10px; border-radius: 8px;

font-size: 13px; font-weight: 500; color: var(--text2);

cursor: pointer; transition: all 0.15s;

position: relative; border: 1px solid transparent;

user-select: none;

}

.nav-item:hover { color: var(--text); background: var(--bg2); }

.nav-item.active {

color: var(--text); background: linear-gradient(135deg, rgba(99,179,237,0.1), rgba(99,179,237,0.05));

border-color: var(--border-glow);

box-shadow: 0 0 0 1px rgba(99,179,237,0.1) inset;

}

.nav-item.active::before {

content: ''; position: absolute; left: -1px; top: 20%; bottom: 20%;

width: 2px; background: var(--accent); border-radius: 0 2px 2px 0;

}

.nav-icon { width: 16px; height: 16px; flex-shrink: 0; opacity: 0.7; }

.nav-item.active .nav-icon { opacity: 1; }

.sidebar-bottom { margin-top: auto; padding: 12px 10px; }

.user-badge {

display: flex; align-items: center; gap: 10px;

padding: 10px; border-radius: 10px;

background: var(--bg2); border: 1px solid var(--border);

cursor: pointer;

}

.user-avatar {

width: 32px; height: 32px; border-radius: 50%;

background: linear-gradient(135deg, var(--accent), var(--accent4));

display: flex; align-items: center; justify-content: center;

font-size: 12px; font-weight: 700; color: var(--bg);

flex-shrink: 0;

}

.user-info { flex: 1; min-width: 0; }

.user-name { font-size: 12px; font-weight: 600; color: var(--text); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

.user-plan { font-size: 10px; color: var(--accent2); font-family: var(--mono); }

/* ─── MAIN ─── */

.main {

margin-left: var(--sidebar);

flex: 1; min-height: 100vh;

display: flex; flex-direction: column;

position: relative; z-index: 1;

}

.topbar {

padding: 16px 28px; display: flex; align-items: center; justify-content: space-between;

border-bottom: 1px solid var(--border);

background: rgba(5,7,15,0.8); backdrop-filter: blur(12px);

position: sticky; top: 0; z-index: 50;

}

.page-title { font-size: 18px; font-weight: 700; letter-spacing: -0.01em; }

.page-sub { font-size: 12px; color: var(--text3); margin-top: 1px; font-family: var(--mono); }

.topbar-actions { display: flex; align-items: center; gap: 10px; }

.status-dot {

width: 8px; height: 8px; border-radius: 50%; background: var(--accent2);

box-shadow: 0 0 6px var(--accent2); animation: pulse 2s infinite;

}

@keyframes pulse { 0%,100% { opacity:1; } 50% { opacity:0.5; } }

.topbar-btn {

padding: 6px 14px; border-radius: 8px; font-size: 12px; font-weight: 600;

cursor: pointer; transition: all 0.15s; border: 1px solid var(--border);

background: var(--bg2); color: var(--text2); font-family: var(--font);

}

.topbar-btn:hover { color: var(--text); border-color: var(--border-glow); }

.topbar-btn.primary {

background: linear-gradient(135deg, rgba(99,179,237,0.2), rgba(167,139,250,0.15));

border-color: rgba(99,179,237,0.3); color: var(--accent);

}

.topbar-btn.primary:hover { box-shadow: var(--glow); }

.content { padding: 24px 28px; flex: 1; }

/* ─── CARDS ─── */

.card {

background: linear-gradient(135deg, rgba(13,18,37,0.9), rgba(8,12,24,0.95));

border: 1px solid var(--border);

border-radius: var(--radius);

padding: 20px;

}

.card:hover { border-color: rgba(255,255,255,0.09); }

.card-glow { box-shadow: var(--glow); border-color: var(--border-glow); }

.card-title { font-size: 13px; font-weight: 600; color: var(--text2); letter-spacing: 0.05em; margin-bottom: 4px; }

.card-value { font-size: 28px; font-weight: 800; letter-spacing: -0.02em; color: var(--text); }

.card-sub { font-size: 11px; color: var(--text3); margin-top: 4px; font-family: var(--mono); }

.card-trend { font-size: 11px; margin-top: 4px; }

.trend-up { color: var(--accent2); }

.trend-down { color: var(--danger); }

/* ─── KPI GRID ─── */

.kpi-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; margin-bottom: 20px; }

@media(max-width:1000px) { .kpi-grid { grid-template-columns: repeat(2, 1fr); } }

/* ─── SECTIONS ─── */

.section-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 18px; }

.section-title { font-size: 15px; font-weight: 700; }

.section-sub { font-size: 12px; color: var(--text3); margin-top: 2px; }

.grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }

@media(max-width:900px) { .grid-2 { grid-template-columns: 1fr; } }

/* ─── BADGE ─── */

.badge {

display: inline-flex; align-items: center; gap: 4px;

padding: 2px 8px; border-radius: 20px; font-size: 10px; font-weight: 600;

font-family: var(--mono); letter-spacing: 0.05em; border: 1px solid;

}

.badge-blue { color: var(--accent); border-color: rgba(99,179,237,0.3); background: rgba(99,179,237,0.08); }

.badge-green { color: var(--accent2); border-color: rgba(74,222,128,0.3); background: rgba(74,222,128,0.08); }

.badge-amber { color: var(--accent3); border-color: rgba(245,158,11,0.3); background: rgba(245,158,11,0.08); }

.badge-purple { color: var(--accent4); border-color: rgba(167,139,250,0.3); background: rgba(167,139,250,0.08); }

.badge-red { color: var(--danger); border-color: rgba(248,113,113,0.3); background: rgba(248,113,113,0.08); }

/* ─── BUTTONS ─── */

.btn {

display: inline-flex; align-items: center; gap: 8px;

padding: 9px 18px; border-radius: 9px; font-size: 13px; font-weight: 600;

cursor: pointer; transition: all 0.15s; border: 1px solid var(--border);

background: var(--bg2); color: var(--text2); font-family: var(--font);

white-space: nowrap;

}

.btn:hover { color: var(--text); border-color: rgba(255,255,255,0.12); }

.btn:disabled { opacity: 0.4; cursor: not-allowed; }

.btn-primary {

background: linear-gradient(135deg, rgba(99,179,237,0.15), rgba(99,179,237,0.08));

border-color: rgba(99,179,237,0.35); color: var(--accent);

}

.btn-primary:hover { box-shadow: var(--glow); border-color: rgba(99,179,237,0.6); background: rgba(99,179,237,0.18); }

.btn-success {

background: linear-gradient(135deg, rgba(74,222,128,0.15), rgba(74,222,128,0.08));

border-color: rgba(74,222,128,0.35); color: var(--accent2);

}

.btn-success:hover { box-shadow: 0 0 20px rgba(74,222,128,0.15); }

.btn-danger {

background: rgba(248,113,113,0.08); border-color: rgba(248,113,113,0.3); color: var(--danger);

}

.btn-sm { padding: 5px 12px; font-size: 11px; border-radius: 7px; }

/* ─── INPUTS ─── */

.input-label { font-size: 11px; font-weight: 600; color: var(--text2); letter-spacing: 0.08em; margin-bottom: 6px; display: block; font-family: var(--mono); }

.input {

width: 100%; padding: 10px 14px; border-radius: 9px;

background: rgba(8,12,24,0.8); border: 1px solid var(--border);

color: var(--text); font-size: 13px; font-family: var(--font);

outline: none; transition: all 0.15s;

}

.input:focus { border-color: var(--border-glow); box-shadow: 0 0 0 3px rgba(99,179,237,0.08); }

.input::placeholder { color: var(--text3); }

textarea.input { resize: vertical; min-height: 80px; line-height: 1.6; }

select.input { cursor: pointer; }

.form-group { margin-bottom: 16px; }

/* ─── TABLE ─── */

.table { width: 100%; border-collapse: collapse; font-size: 13px; }

.table th { font-size: 10px; letter-spacing: 0.1em; color: var(--text3); font-family: var(--mono); font-weight: 600; padding: 10px 12px; text-align: left; border-bottom: 1px solid var(--border); }

.table td { padding: 12px 12px; border-bottom: 1px solid rgba(255,255,255,0.03); color: var(--text2); vertical-align: middle; }

.table tr:hover td { background: rgba(255,255,255,0.02); }

.table tr:last-child td { border-bottom: none; }

/* ─── DIVIDER ─── */

.divider { height: 1px; background: var(--border); margin: 20px 0; }

/* ─── TAGS ─── */

.tags { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }

.tag {

padding: 3px 10px; border-radius: 20px; font-size: 11px;

background: rgba(99,179,237,0.08); border: 1px solid rgba(99,179,237,0.2);

color: var(--accent); font-family: var(--mono); cursor: pointer;

transition: all 0.15s;

}

.tag:hover { background: rgba(99,179,237,0.15); }

.tag.removable::after { content: ' ×'; opacity: 0.5; }

/* ─── PROGRESS BAR ─── */

.progress-bar { height: 4px; background: var(--bg3); border-radius: 2px; overflow: hidden; }

.progress-fill { height: 100%; border-radius: 2px; transition: width 0.5s ease; }

.progress-blue { background: linear-gradient(90deg, var(--accent), var(--accent4)); }

.progress-green { background: linear-gradient(90deg, var(--accent2), #22c55e); }

/* ─── UPLOAD ZONE ─── */

.upload-zone {

border: 2px dashed var(--border); border-radius: var(--radius);

padding: 40px; text-align: center; cursor: pointer;

transition: all 0.2s; position: relative;

}

.upload-zone:hover, .upload-zone.drag-over {

border-color: var(--border-glow); background: rgba(99,179,237,0.04);

box-shadow: var(--glow);

}

.upload-icon { font-size: 36px; margin-bottom: 12px; opacity: 0.5; }

.upload-text { font-size: 14px; color: var(--text2); }

.upload-sub { font-size: 11px; color: var(--text3); margin-top: 4px; font-family: var(--mono); }

/* ─── AI RESULT BOX ─── */

.ai-result {

background: linear-gradient(135deg, rgba(99,179,237,0.06), rgba(167,139,250,0.04));

border: 1px solid rgba(99,179,237,0.2); border-radius: var(--radius);

padding: 16px; position: relative; overflow: hidden;

}

.ai-result::before {

content: 'AI'; position: absolute; top: 12px; right: 12px;

font-size: 9px; font-family: var(--mono); font-weight: 700; letter-spacing: 0.1em;

color: var(--accent); opacity: 0.5;

}

.ai-result-text { font-size: 13px; color: var(--text); line-height: 1.7; }

/* ─── CALENDAR ─── */

.calendar-grid {

display: grid; grid-template-columns: repeat(7, 1fr); gap: 4px;

}

.cal-header { font-size: 10px; color: var(--text3); font-family: var(--mono); text-align: center; padding: 6px 0; letter-spacing: 0.1em; }

.cal-day {

aspect-ratio: 1; border-radius: 8px; display: flex; flex-direction: column;

align-items: center; justify-content: center;

font-size: 12px; color: var(--text2); cursor: pointer;

transition: all 0.15s; position: relative; gap: 2px;

border: 1px solid transparent;

}

.cal-day:hover { background: var(--bg2); color: var(--text); }

.cal-day.today { border-color: var(--border-glow); color: var(--accent); background: rgba(99,179,237,0.06); }

.cal-day.has-post::after {

content: ''; width: 4px; height: 4px; border-radius: 50%;

background: var(--accent2);

}

.cal-day.selected { background: rgba(99,179,237,0.12); border-color: var(--accent); color: var(--accent); }

.cal-day.empty { opacity: 0; pointer-events: none; }

.cal-day-num { font-weight: 600; line-height: 1; }

/* ─── CHART ─── */

.chart-bar-wrap { display: flex; align-items: flex-end; gap: 6px; height: 100px; padding: 8px 0 0; }

.chart-bar-col { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 4px; height: 100%; }

.chart-bar {

width: 100%; border-radius: 4px 4px 0 0;

background: linear-gradient(to top, rgba(99,179,237,0.4), rgba(99,179,237,0.15));

border: 1px solid rgba(99,179,237,0.25); border-bottom: none;

transition: all 0.3s; min-height: 4px;

}

.chart-bar:hover { background: linear-gradient(to top, rgba(99,179,237,0.7), rgba(99,179,237,0.3)); }

.chart-bar-label { font-size: 9px; color: var(--text3); font-family: var(--mono); }

/* ─── TABS ─── */

.tabs { display: flex; gap: 2px; background: var(--bg2); border-radius: 10px; padding: 3px; margin-bottom: 20px; }

.tab {

flex: 1; padding: 7px 12px; border-radius: 8px; font-size: 12px; font-weight: 600;

cursor: pointer; transition: all 0.15s; text-align: center; color: var(--text3);

}

.tab.active { background: var(--bg3); color: var(--text); box-shadow: 0 1px 3px rgba(0,0,0,0.3); }

/* ─── TOAST ─── */

.toast-wrap { position: fixed; bottom: 24px; right: 24px; z-index: 999; display: flex; flex-direction: column; gap: 8px; }

.toast {

padding: 12px 18px; border-radius: 10px; font-size: 13px; font-weight: 500;

border: 1px solid; max-width: 320px; animation: slideIn 0.3s ease;

display: flex; align-items: center; gap: 10px;

}

.toast-success { background: rgba(74,222,128,0.1); border-color: rgba(74,222,128,0.3); color: var(--accent2); }

.toast-error { background: rgba(248,113,113,0.1); border-color: rgba(248,113,113,0.3); color: var(--danger); }

.toast-info { background: rgba(99,179,237,0.1); border-color: rgba(99,179,237,0.3); color: var(--accent); }

@keyframes slideIn { from { transform: translateX(20px); opacity: 0; } to { transform: translateX(0); opacity: 1; } }

/* ─── LOADING ─── */

.spinner { width: 16px; height: 16px; border: 2px solid var(--border); border-top-color: var(--accent); border-radius: 50%; animation: spin 0.7s linear infinite; flex-shrink: 0; }

@keyframes spin { to { transform: rotate(360deg); } }

.skeleton { background: linear-gradient(90deg, var(--bg2), var(--bg3), var(--bg2)); background-size: 200% 100%; animation: shimmer 1.5s infinite; border-radius: 6px; }

@keyframes shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }

/* ─── FADE IN ─── */

.fade-in { animation: fadeIn 0.4s ease; }

@keyframes fadeIn { from { opacity:0; transform: translateY(8px); } to { opacity:1; transform: translateY(0); } }

/* ─── RESPONSIVE ─── */

@media(max-width: 768px) {

.sidebar { width: 56px; padding: 16px 8px; }

.logo, .nav-item span, .nav-section-label, .sidebar-bottom { display: none; }

.nav-item { justify-content: center; padding: 10px; }

.nav-icon { width: 18px; height: 18px; }

.main { margin-left: 56px; }

.topbar { padding: 12px 16px; }

.content { padding: 16px; }

.kpi-grid { grid-template-columns: repeat(2, 1fr); }

}

/* ─── PLATFORM COLORS ─── */

.plat-instagram { color: #e1306c; }

.plat-youtube { color: #ff0000; }

.plat-twitter { color: #1d9bf0; }

/* ─── TOGGLE ─── */

.toggle-wrap { display: flex; align-items: center; justify-content: space-between; padding: 12px 0; border-bottom: 1px solid var(--border); }

.toggle-info { flex: 1; }

.toggle-label { font-size: 13px; font-weight: 600; color: var(--text); }

.toggle-desc { font-size: 11px; color: var(--text3); margin-top: 2px; }

.toggle { width: 38px; height: 20px; background: var(--bg3); border-radius: 10px; cursor: pointer; position: relative; transition: all 0.2s; flex-shrink: 0; }

.toggle.on { background: rgba(99,179,237,0.3); }

.toggle::after { content: ''; width: 14px; height: 14px; background: var(--text3); border-radius: 50%; position: absolute; top: 3px; left: 3px; transition: all 0.2s; }

.toggle.on::after { left: 21px; background: var(--accent); }

/* ─── CONNECT CARD ─── */

.connect-card {

display: flex; align-items: center; gap: 14px; padding: 14px;

border-radius: var(--radius); border: 1px solid var(--border);

background: var(--bg2); cursor: pointer; transition: all 0.15s;

}

.connect-card:hover { border-color: var(--border-glow); }

.connect-card.connected { border-color: rgba(74,222,128,0.3); }

.connect-icon { width: 40px; height: 40px; border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 20px; flex-shrink: 0; }

.connect-name { font-size: 14px; font-weight: 600; color: var(--text); }

.connect-status { font-size: 11px; color: var(--text3); margin-top: 2px; font-family: var(--mono); }

/* ─── QUICK ACTIONS ─── */

.quick-actions { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-bottom: 20px; }

.quick-action {

display: flex; flex-direction: column; align-items: center; gap: 8px;

padding: 16px 12px; border-radius: var(--radius); border: 1px solid var(--border);

background: var(--bg2); cursor: pointer; transition: all 0.2s; text-align: center;

}

.quick-action:hover { border-color: var(--border-glow); transform: translateY(-2px); box-shadow: var(--glow); }

.quick-action-icon { font-size: 22px; }

.quick-action-label { font-size: 11px; font-weight: 600; color: var(--text2); letter-spacing: 0.05em; }

/* ─── ACTIVITY FEED ─── */

.activity-item { display: flex; gap: 12px; padding: 10px 0; border-bottom: 1px solid rgba(255,255,255,0.03); }

.activity-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; margin-top: 5px; }

.activity-content { flex: 1; }

.activity-text { font-size: 12px; color: var(--text2); line-height: 1.5; }

.activity-time { font-size: 10px; color: var(--text3); font-family: var(--mono); margin-top: 2px; }

/* ─── BEST TIME BOXES ─── */

.time-grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 3px; }

.time-cell {

aspect-ratio: 1; border-radius: 4px; cursor: pointer; transition: all 0.15s;

display: flex; align-items: center; justify-content: center; font-size: 8px; color: transparent;

}

.time-cell:hover { color: white; font-size: 9px; }

/* ─── NOTIFICATION BELL ─── */

.notif-btn { position: relative; cursor: pointer; padding: 6px; }

.notif-count { position: absolute; top: 2px; right: 2px; width: 14px; height: 14px; background: var(--danger); border-radius: 50%; font-size: 8px; font-family: var(--mono); color: white; display: flex; align-items: center; justify-content: center; font-weight: 700; }

`;

// ─── ICONS ────────────────────────────────────────────────────────────────────

const Icon = ({ name, size = 16, color = "currentColor" }) => {

const icons = {

dashboard: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>,

upload: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>,

schedule: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,

analytics: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>,

settings: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.1 4.9L17.7 3.5A2 2 0 0 0 16.3 3H7.7a2 2 0 0 0-1.4.6L4.9 4.9A2 2 0 0 0 4.3 6.3v11.4a2 2 0 0 0 .6 1.4l1.4 1.4a2 2 0 0 0 1.4.6h8.6a2 2 0 0 0 1.4-.6l1.4-1.4a2 2 0 0 0 .6-1.4V6.3a2 2 0 0 0-.6-1.4z"/></svg>,

ai: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a10 10 0 1 0 10 10"/><path d="M12 8v4l3 3"/><circle cx="19" cy="5" r="3"/></svg>,

copy: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>,

trash: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>,

check: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>,

bell: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>,

plus: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,

eye: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>,

heart: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>,

share: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>,

refresh: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>,

link: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>,

star: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,

video: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>,

clock: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,

zap: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,

trending: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>,

};

return icons[name] || null;

};

// ─── TOAST SYSTEM ──────────────────────────────────────────────────────────────

function useToast() {

const [toasts, setToasts] = useState([]);

const add = useCallback((msg, type = "info") => {

const id = Date.now();

setToasts(t => [...t, { id, msg, type }]);

setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 3500);

}, []);

return { toasts, toast: add };

}

const ToastContainer = ({ toasts }) => (

<div className="toast-wrap">

{toasts.map(t => (

<div key={t.id} className={`toast toast-${t.type}`}>

{t.type === "success" && <Icon name="check" size={14} />}

{t.type === "error" && "⚠"}

{t.type === "info" && <Icon name="zap" size={14} />}

{t.msg}

</div>

))}

</div>

);

// ─── AI CALL ──────────────────────────────────────────────────────────────────

async function callAI(prompt, systemPrompt = "") {

const apiKey = import.meta.env.VITE_GROQ_API_KEY;

if (!apiKey) throw new Error("VITE_GROQ_API_KEY is missing. Add it to your .env file and restart the dev server.");

const fullPrompt = systemPrompt ? systemPrompt + "\n\n" + prompt : prompt;

const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {

method: "POST",

headers: {

"Content-Type": "application/json",

"Authorization": "Bearer " + apiKey,

},

body: JSON.stringify({

model: "llama-3.1-8b-instant",

max_tokens: 1024,

temperature: 0.8,

messages: [

{ role: "user", content: fullPrompt }

],

}),

});

const data = await res.json();

if (!res.ok) {

throw new Error(data?.error?.message || "Groq API error: " + res.status);

}

return data.choices?.[0]?.message?.content || "";

}

// ─── DATA ─────────────────────────────────────────────────────────────────────

const MOCK_POSTS = [

{ id: 1, platform: "Instagram", title: "Behind the scenes: studio day", status: "published", views: 14200, likes: 980, comments: 87, shares: 42, date: "Feb 28", caption: "Ever wonder what a real creative day looks like? ✨ No filters, just process.", hashtags: ["#BTS", "#CreativeProcess", "#Studio", "#ContentCreator"] },

{ id: 2, platform: "YouTube", title: "3 editing tricks that changed everything", status: "published", views: 22800, likes: 1640, comments: 134, shares: 89, date: "Feb 25", caption: "These techniques saved me hours every week. Full tutorial — link in bio.", hashtags: ["#VideoEditing", "#Tutorial", "#ContentCreation", "#YouTube"] },

{ id: 3, platform: "Instagram", title: "Morning routine for creators", status: "scheduled", views: 0, likes: 0, comments: 0, shares: 0, date: "Mar 10", caption: "", hashtags: [] },

{ id: 4, platform: "Twitter", title: "Thread: 5 tips for viral content", status: "draft", views: 0, likes: 0, comments: 0, shares: 0, date: "—", caption: "", hashtags: [] },

];

const WEEKLY_DATA = [

{ day: "Mon", views: 3200, likes: 220 },

{ day: "Tue", views: 4800, likes: 380 },

{ day: "Wed", views: 2900, likes: 190 },

{ day: "Thu", days: "Thu", views: 6100, likes: 510 },

{ day: "Fri", views: 7400, likes: 680 },

{ day: "Sat", views: 5600, likes: 440 },

{ day: "Sun", views: 4200, likes: 310 },

];

const ACTIVITY = [

{ color: "#4ade80", text: "YouTube video hit 22K views — top performing content this week", time: "2h ago" },

{ color: "#63b3ed", text: "AI generated captions for 'Morning routine' post", time: "5h ago" },

{ color: "#f59e0b", text: "Scheduled post for March 10 at 6:00 PM", time: "Yesterday" },

{ color: "#a78bfa", text: "Instagram account connected successfully", time: "2 days ago" },

{ color: "#f87171", text: "Twitter API rate limit reached — retry scheduled", time: "3 days ago" },

];

// ─── PLATFORM BADGE ──────────────────────────────────────────────────────────

const PlatBadge = ({ platform }) => {

const map = { Instagram: "badge-purple", YouTube: "badge-red", Twitter: "badge-blue" };

return <span className={`badge ${map[platform] || "badge-blue"}`}>{platform}</span>;

};

const StatusBadge = ({ status }) => {

const map = { published: "badge-green", scheduled: "badge-amber", draft: "badge-blue", failed: "badge-red" };

return <span className={`badge ${map[status] || "badge-blue"}`}>{status}</span>;

};

// ─── DASHBOARD SECTION ───────────────────────────────────────────────────────

function DashboardSection({ setActiveSection }) {

const totals = MOCK_POSTS.reduce((a, p) => ({ views: a.views + p.views, likes: a.likes + p.likes, comments: a.comments + p.comments }), { views: 0, likes: 0, comments: 0 });

const maxViews = Math.max(...WEEKLY_DATA.map(d => d.views));

return (

<div className="fade-in">

{/* Quick Actions */}

<div className="quick-actions">

<div className="quick-action" onClick={() => setActiveSection("upload")}>

<div className="quick-action-icon">📤</div>

<div className="quick-action-label">Upload Video</div>

</div>

<div className="quick-action" onClick={() => setActiveSection("schedule")}>

<div className="quick-action-icon">📅</div>

<div className="quick-action-label">Schedule Post</div>

</div>

<div className="quick-action" onClick={() => setActiveSection("analytics")}>

<div className="quick-action-icon">📊</div>

<div className="quick-action-label">View Analytics</div>

</div>

</div>

{/* KPI Grid */}

<div className="kpi-grid">

{[

{ label: "Total Views", value: totals.views.toLocaleString(), sub: "All platforms", trend: "+18% vs last week", up: true, accent: "#63b3ed" },

{ label: "Total Likes", value: totals.likes.toLocaleString(), sub: "All platforms", trend: "+24% vs last week", up: true, accent: "#a78bfa" },

{ label: "Comments", value: totals.comments.toLocaleString(), sub: "All platforms", trend: "+11% vs last week", up: true, accent: "#4ade80" },

{ label: "Avg. Engagement", value: "6.8%", sub: "Like + comment rate", trend: "-0.3% vs last week", up: false, accent: "#f59e0b" },

].map((k, i) => (

<div className="card" key={i} style={{ borderColor: `${k.accent}20` }}>

<div className="card-title">{k.label}</div>

<div className="card-value" style={{ color: k.accent }}>{k.value}</div>

<div className="card-sub">{k.sub}</div>

<div className={`card-trend ${k.up ? "trend-up" : "trend-down"}`}>{k.trend}</div>

</div>

))}

</div>

<div className="grid-2">

{/* Weekly Chart */}

<div className="card">

<div className="section-header">

<div>

<div className="section-title">Weekly Views</div>

<div className="section-sub">Last 7 days across all platforms</div>

</div>

</div>

<div className="chart-bar-wrap">

{WEEKLY_DATA.map((d, i) => (

<div className="chart-bar-col" key={i}>

<div style={{ flex: 1, display: "flex", alignItems: "flex-end", width: "100%" }}>

<div className="chart-bar" style={{ height: `${(d.views / maxViews) * 100}%` }} title={`${d.views.toLocaleString()} views`} />

</div>

<div className="chart-bar-label">{d.day}</div>

</div>

))}

</div>

</div>

{/* Activity Feed */}

<div className="card">

<div className="section-title" style={{ marginBottom: 14 }}>Recent Activity</div>

{ACTIVITY.map((a, i) => (

<div className="activity-item" key={i}>

<div className="activity-dot" style={{ background: a.color }} />

<div className="activity-content">

<div className="activity-text">{a.text}</div>

<div className="activity-time">{a.time}</div>

</div>

</div>

))}

</div>

</div>

{/* Recent Posts */}

<div className="card" style={{ marginTop: 16 }}>

<div className="section-title" style={{ marginBottom: 14 }}>Recent Posts</div>

<table className="table">

<thead>

<tr>

<th>Platform</th><th>Title</th><th>Status</th><th>Views</th><th>Likes</th><th>Date</th>

</tr>

</thead>

<tbody>

{MOCK_POSTS.map(p => (

<tr key={p.id}>

<td><PlatBadge platform={p.platform} /></td>

<td style={{ color: "var(--text)", fontWeight: 500 }}>{p.title}</td>

<td><StatusBadge status={p.status} /></td>

<td><span style={{ fontFamily: "var(--mono)", fontSize: 12 }}>{p.views > 0 ? p.views.toLocaleString() : "—"}</span></td>

<td><span style={{ fontFamily: "var(--mono)", fontSize: 12 }}>{p.likes > 0 ? p.likes.toLocaleString() : "—"}</span></td>

<td><span style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--text3)" }}>{p.date}</span></td>

</tr>

))}

</tbody>

</table>

</div>

</div>

);

}

// ─── UPLOAD SECTION ──────────────────────────────────────────────────────────

function UploadSection({ toast }) {

const [file, setFile] = useState(null);

const [description, setDescription] = useState("");

const [platform, setPlatform] = useState("Instagram");

const [tone, setTone] = useState("Engaging & casual");

const [caption, setCaption] = useState("");

const [hashtags, setHashtags] = useState([]);

const [loading, setLoading] = useState(false);

const [drag, setDrag] = useState(false);

const [copied, setCopied] = useState(false);

const [step, setStep] = useState(1); // 1=upload, 2=generate, 3=result

const fileRef = useRef();

const handleDrop = (e) => {

e.preventDefault(); setDrag(false);

const f = e.dataTransfer.files?.[0];

if (f && f.type.startsWith("video/")) { setFile(f); setStep(2); }

else toast("Please drop a video file", "error");

};

const handleFileSelect = (e) => {

const f = e.target.files?.[0];

if (f) { setFile(f); setStep(2); }

};

const generateAI = async () => {

if (!description.trim()) { toast("Add a description first", "error"); return; }

setLoading(true);

setCaption("");

setHashtags([]);

try {

const prompt = "Generate social media content for a " + platform + " post.\n\nVideo description: \"" + description + "\"\nTone: " + tone + "\nPlatform: " + platform + "\n\nRespond in EXACTLY this format:\nCAPTION:\n[Write a compelling caption here with emojis, 2-4 sentences]\n\nHASHTAGS:\n[List 12-18 hashtags starting with #, space-separated]";

const result = await callAI(

prompt,

"You are an expert " + platform + " content strategist. Always respond strictly in the requested CAPTION/HASHTAGS format."

);

// Flexible parsing

const captionMatch = result.match(/CAPTION:\s*\n([\s\S]*?)(?=\n\s*HASHTAGS:)/i);

const hashtagMatch = result.match(/HASHTAGS:\s*\n([\s\S]*?)$/i);

const parsedCaption = captionMatch ? captionMatch[1].trim() : "";

const parsedTags = hashtagMatch

? hashtagMatch[1].trim().split(/[\s,\n]+/).filter(t => t.startsWith("#"))

: [];

if (parsedCaption) {

setCaption(parsedCaption);

setHashtags(parsedTags);

setStep(3);

toast("AI content generated!", "success");

} else if (result.trim()) {

// Fallback: AI responded but format was different — show raw result

setCaption(result.trim());

setStep(3);

toast("Content generated!", "success");

} else {

toast("AI returned empty content. Please try again.", "error");

}

} catch (err) {

const msg = err instanceof Error ? err.message : String(err);

toast("Error: " + msg, "error");

console.error("AI generation error:", err);

}

setLoading(false);

};

const copy = (text) => {

navigator.clipboard.writeText(text).then(() => { setCopied(true); toast("Copied to clipboard!", "success"); setTimeout(() => setCopied(false), 2000); });

};

const reset = () => { setFile(null); setCaption(""); setHashtags([]); setDescription(""); setStep(1); };

return (

<div className="fade-in">

{/* Step indicator */}

<div style={{ display: "flex", gap: 8, marginBottom: 24, alignItems: "center" }}>

{["Upload Video", "Describe", "AI Generate"].map((s, i) => (

<div key={i} style={{ display: "flex", alignItems: "center", gap: 8 }}>

<div style={{ display: "flex", alignItems: "center", gap: 6 }}>

<div style={{

width: 24, height: 24, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",

background: step > i + 1 ? "var(--accent2)" : step === i + 1 ? "var(--accent)" : "var(--bg3)",

fontSize: 11, fontWeight: 700, fontFamily: "var(--mono)",

color: step >= i + 1 ? "var(--bg)" : "var(--text3)",

}}>

{step > i + 1 ? "✓" : i + 1}

</div>

<span style={{ fontSize: 12, color: step === i + 1 ? "var(--text)" : "var(--text3)", fontWeight: step === i + 1 ? 600 : 400 }}>{s}</span>

</div>

{i < 2 && <div style={{ width: 24, height: 1, background: step > i + 1 ? "var(--accent2)" : "var(--border)" }} />}

</div>

))}

</div>

<div className="grid-2" style={{ gap: 20 }}>

{/* Left: Upload + Form */}

<div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

{!file ? (

<div

className={`upload-zone ${drag ? "drag-over" : ""}`}

onDragOver={e => { e.preventDefault(); setDrag(true); }}

onDragLeave={() => setDrag(false)}

onDrop={handleDrop}

onClick={() => fileRef.current?.click()}

>

<input ref={fileRef} type="file" accept="video/*" style={{ display: "none" }} onChange={handleFileSelect} />

<div className="upload-icon">🎬</div>

<div className="upload-text">Drop your video here</div>

<div className="upload-sub">MP4, MOV, WebM · Max 500MB</div>

<button className="btn btn-primary" style={{ marginTop: 16 }} onClick={e => { e.stopPropagation(); fileRef.current?.click(); }}>

<Icon name="upload" size={13} /> Browse Files

</button>

</div>

) : (

<div className="card" style={{ borderColor: "rgba(74,222,128,0.3)" }}>

<div style={{ display: "flex", alignItems: "center", gap: 12 }}>

<div style={{ width: 48, height: 48, borderRadius: 10, background: "rgba(74,222,128,0.1)", border: "1px solid rgba(74,222,128,0.3)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>🎬</div>

<div style={{ flex: 1, minWidth: 0 }}>

<div style={{ fontSize: 13, fontWeight: 600, color: "var(--text)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{file.name}</div>

<div style={{ fontSize: 11, color: "var(--text3)", fontFamily: "var(--mono)", marginTop: 2 }}>{(file.size / 1024 / 1024).toFixed(1)} MB</div>

</div>

<button className="btn btn-sm" onClick={reset} style={{ color: "var(--danger)", borderColor: "rgba(248,113,113,0.3)" }}>Remove</button>

</div>

</div>

)}

{/* Platform & Tone */}

<div className="card">

<div className="form-group">

<label className="input-label">Platform</label>

<select className="input" value={platform} onChange={e => setPlatform(e.target.value)} style={{ appearance: "none" }}>

{["Instagram", "YouTube", "Twitter"].map(p => <option key={p}>{p}</option>)}

</select>

</div>

<div className="form-group">

<label className="input-label">Tone / Style</label>

<select className="input" value={tone} onChange={e => setTone(e.target.value)} style={{ appearance: "none" }}>

{["Engaging & casual", "Professional & informative", "Funny & relatable", "Inspirational & motivating", "Trendy & Gen-Z", "Educational & clear"].map(t => <option key={t}>{t}</option>)}

</select>

</div>

<div className="form-group" style={{ marginBottom: 0 }}>

<label className="input-label">Video Description</label>

<textarea

className="input"

placeholder="Briefly describe what your video is about, its main message, and target audience..."

value={description}

onChange={e => setDescription(e.target.value)}

rows={4}

/>

</div>

</div>

<button className="btn btn-primary" onClick={generateAI} disabled={loading || !description.trim()} style={{ justifyContent: "center" }}>

{loading ? <><div className="spinner" /> Generating...</> : <><Icon name="ai" size={14} /> Generate AI Content</>}

</button>

</div>

{/* Right: Results */}

<div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

{step < 3 && !caption ? (

<div className="card" style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: 300, gap: 12, opacity: 0.5 }}>

<div style={{ fontSize: 40 }}>✨</div>

<div style={{ fontSize: 14, color: "var(--text2)" }}>AI results will appear here</div>

<div style={{ fontSize: 12, color: "var(--text3)", textAlign: "center" }}>Upload a video and add a description, then click Generate</div>

</div>

) : (

<>

{caption && (

<div className="card">

<div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>

<div style={{ display: "flex", alignItems: "center", gap: 8 }}>

<span className="badge badge-blue">CAPTION</span>

</div>

<button className="btn btn-sm" onClick={() => copy(caption)}>

<Icon name="copy" size={11} /> {copied ? "Copied!" : "Copy"}

</button>

</div>

<div className="ai-result">

<div className="ai-result-text">{caption}</div>

</div>

<textarea className="input" value={caption} onChange={e => setCaption(e.target.value)} rows={4} style={{ marginTop: 10 }} />

</div>

)}

{hashtags.length > 0 && (

<div className="card">

<div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>

<span className="badge badge-purple">HASHTAGS</span>

<button className="btn btn-sm" onClick={() => copy(hashtags.join(" "))}>

<Icon name="copy" size={11} /> Copy All

</button>

</div>

<div className="tags">

{hashtags.map((t, i) => (

<div key={i} className="tag removable" onClick={() => setHashtags(h => h.filter((_, j) => j !== i))}>{t}</div>

))}

</div>

<button className="btn btn-sm" onClick={generateAI} style={{ marginTop: 12, color: "var(--text3)" }} disabled={loading}>

<Icon name="refresh" size={11} /> Regenerate

</button>

</div>

)}

{caption && (

<div style={{ display: "flex", gap: 10 }}>

<button className="btn btn-success" style={{ flex: 1, justifyContent: "center" }} onClick={() => toast("Published to " + platform + "!", "success")}>

<Icon name="share" size={13} /> Publish to {platform}

</button>

<button className="btn" style={{ flex: 1, justifyContent: "center" }} onClick={() => toast("Added to schedule!", "success")}>

<Icon name="schedule" size={13} /> Schedule

</button>

</div>

)}

</>

)}

</div>

</div>

</div>

);

}

// ─── SCHEDULE SECTION ─────────────────────────────────────────────────────────

function ScheduleSection({ toast }) {

const now = new Date();

const [month, setMonth] = useState(now.getMonth());

const [year, setYear] = useState(now.getFullYear());

const [selected, setSelected] = useState(null);

const [items, setItems] = useState([

{ id: 1, title: "Morning routine for creators", platform: "Instagram", date: `${year}-${String(month + 1).padStart(2, "0")}-10`, time: "18:00", status: "scheduled" },

{ id: 2, title: "Q&A session highlights", platform: "YouTube", date: `${year}-${String(month + 1).padStart(2, "0")}-14`, time: "15:00", status: "scheduled" },

]);

const [form, setForm] = useState({ title: "", platform: "Instagram", day: "", fMonth: "", fYear: "", time: "18:00" });

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const firstDay = new Date(year, month, 1).getDay();

const daysInMonth = new Date(year, month + 1, 0).getDate();

const scheduledDates = new Set(items.map(i => i.date));

const addItem = () => {
const d = parseInt(form.day), m = parseInt(form.fMonth), y = parseInt(form.fYear);
if (!form.title) { toast("Post title is required", "error"); return; }
if (!form.day || !form.fMonth || !form.fYear || isNaN(d)||isNaN(m)||isNaN(y) || d<1||d>31||m<1||m>12||y<2020||y>2100) {
  toast("Enter a valid date (day / month / year)", "error"); return;
}
if (!form.time) { toast("Fill in time", "error"); return; }
const dateStr = `${y}-${String(m).padStart(2,"0")}-${String(d).padStart(2,"0")}`;
const newItem = { id: Date.now(), title: form.title, platform: form.platform, date: dateStr, time: form.time, status: "scheduled" };
setItems(prev => [...prev, newItem]);
setMonth(m - 1);
setYear(y);
setSelected(dateStr);
setForm({ title: "", platform: "Instagram", day: "", fMonth: "", fYear: "", time: "18:00" });
toast("Post scheduled!", "success");
};

const removeItem = (id) => { setItems(prev => prev.filter(i => i.id !== id)); toast("Post removed", "info"); };

const selectedItems = selected ? items.filter(i => i.date === selected) : [];

const prevMonth = () => { if (month === 0) { setMonth(11); setYear(y => y - 1); } else setMonth(m => m - 1); };

const nextMonth = () => { if (month === 11) { setMonth(0); setYear(y => y + 1); } else setMonth(m => m + 1); };

const fmt = (d) => `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;

return (

<div className="fade-in">

<div className="grid-2" style={{ gap: 20, alignItems: "start" }}>

{/* Calendar */}

<div>

<div className="card" style={{ marginBottom: 16 }}>

<div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>

<button className="btn btn-sm" onClick={prevMonth}>←</button>

<div style={{ fontWeight: 700, fontSize: 14 }}>{MONTHS[month]} {year}</div>

<button className="btn btn-sm" onClick={nextMonth}>→</button>

</div>

<div className="calendar-grid" style={{ marginBottom: 4 }}>

{DAYS.map(d => <div key={d} className="cal-header">{d}</div>)}

</div>

<div className="calendar-grid">

{Array.from({ length: firstDay }).map((_, i) => <div key={`e${i}`} className="cal-day empty" />)}

{Array.from({ length: daysInMonth }).map((_, i) => {

const d = i + 1;

const dateStr = fmt(d);

const isToday = d === now.getDate() && month === now.getMonth() && year === now.getFullYear();

const hasPost = scheduledDates.has(dateStr);

const isSel = selected === dateStr;

return (

<div

key={d}

className={`cal-day ${isToday ? "today" : ""} ${hasPost ? "has-post" : ""} ${isSel ? "selected" : ""}`}

onClick={() => {
const toggling = isSel;
setSelected(toggling ? null : dateStr);
if (!toggling) {
  setForm(f => ({ ...f, day: String(d), fMonth: String(month+1), fYear: String(year) }));
}
}}

>

<span className="cal-day-num">{d}</span>

{hasPost && <div style={{ width: 4, height: 4, borderRadius: "50%", background: "var(--accent2)" }} />}

</div>

);

})}

</div>

</div>

{/* Selected day posts */}

{selected && (

<div className="card fade-in">

<div style={{ fontSize: 12, color: "var(--text3)", fontFamily: "var(--mono)", marginBottom: 12 }}>

{selected} · {selectedItems.length} post{selectedItems.length !== 1 ? "s" : ""}

</div>

{selectedItems.length === 0 ? (

<div style={{ fontSize: 13, color: "var(--text3)", textAlign: "center", padding: 20 }}>No posts scheduled this day</div>

) : selectedItems.map(item => (

<div key={item.id} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", borderBottom: "1px solid var(--border)" }}>

<div style={{ flex: 1 }}>

<div style={{ fontSize: 13, fontWeight: 600, color: "var(--text)" }}>{item.title}</div>

<div style={{ display: "flex", gap: 6, marginTop: 4 }}>

<PlatBadge platform={item.platform} />

<span style={{ fontSize: 10, color: "var(--text3)", fontFamily: "var(--mono)" }}>{item.time}</span>

</div>

</div>

<button className="btn btn-sm btn-danger" onClick={() => removeItem(item.id)}><Icon name="trash" size={11} /></button>

</div>

))}

</div>

)}

</div>

{/* Sidebar: Schedule Form + List */}

<div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

<div className="card">

<div className="section-title" style={{ marginBottom: 16 }}>Schedule New Post</div>

<div className="form-group">

<label className="input-label">Post Title</label>

<input className="input" placeholder="What's this post about?" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} />

</div>

<div className="form-group">

<label className="input-label">Platform</label>

<select className="input" value={form.platform} onChange={e => setForm(f => ({ ...f, platform: e.target.value }))} style={{ appearance: "none" }}>

{["Instagram", "YouTube", "Twitter"].map(p => <option key={p}>{p}</option>)}

</select>

</div>

<div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1.4fr", gap: 8, marginBottom: 12 }}>

<div className="form-group" style={{ marginBottom: 0 }}>
<label className="input-label">Day</label>
<input className="input" placeholder="dd" maxLength={2} value={form.day}
  onChange={e => setForm(f => ({ ...f, day: e.target.value.replace(/\D/g,"").slice(0,2) }))} />
</div>

<div className="form-group" style={{ marginBottom: 0 }}>
<label className="input-label">Month</label>
<input className="input" placeholder="mm" maxLength={2} value={form.fMonth}
  onChange={e => setForm(f => ({ ...f, fMonth: e.target.value.replace(/\D/g,"").slice(0,2) }))} />
</div>

<div className="form-group" style={{ marginBottom: 0 }}>
<label className="input-label">Year</label>
<input className="input" placeholder="yyyy" maxLength={4} value={form.fYear}
  onChange={e => setForm(f => ({ ...f, fYear: e.target.value.replace(/\D/g,"").slice(0,4) }))} />
</div>

</div>

<div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 12 }}>

<div className="form-group" style={{ marginBottom: 0 }}>
<label className="input-label">Time</label>
<input className="input" type="time" value={form.time} onChange={e => setForm(f => ({ ...f, time: e.target.value }))} />
</div>

</div>

<button className="btn btn-primary" style={{ width: "100%", justifyContent: "center", marginTop: 16 }} onClick={addItem}>

<Icon name="plus" size={14} /> Add to Schedule

</button>

</div>

{/* Best Times */}

<div className="card">

<div className="section-title" style={{ marginBottom: 4 }}>Best Times to Post</div>

<div style={{ fontSize: 11, color: "var(--text3)", marginBottom: 14 }}>Based on your audience engagement patterns</div>

{[

{ platform: "Instagram", times: ["Tue 6–8 PM", "Fri 12–2 PM", "Sun 8–10 AM"], color: "#a78bfa" },

{ platform: "YouTube", times: ["Thu 2–4 PM", "Sat 10 AM–12 PM"], color: "#f87171" },

{ platform: "Twitter", times: ["Mon 8–10 AM", "Wed 12–2 PM", "Fri 9–11 AM"], color: "#1d9bf0" },

].map((p, i) => (

<div key={i} style={{ marginBottom: 14 }}>

<div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>

<div style={{ width: 8, height: 8, borderRadius: "50%", background: p.color }} />

<span style={{ fontSize: 11, fontWeight: 600, color: p.color, fontFamily: "var(--mono)" }}>{p.platform}</span>

</div>

<div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>

{p.times.map(t => (

<span key={t} style={{ fontSize: 10, padding: "2px 8px", borderRadius: 20, background: `${p.color}10`, border: `1px solid ${p.color}30`, color: p.color, fontFamily: "var(--mono)" }}>{t}</span>

))}

</div>

</div>

))}

</div>

{/* All Scheduled */}

<div className="card">

<div className="section-title" style={{ marginBottom: 14 }}>All Scheduled Posts</div>

{items.length === 0 ? (

<div style={{ fontSize: 13, color: "var(--text3)", textAlign: "center", padding: 20 }}>No scheduled posts yet</div>

) : items.map(item => (

<div key={item.id} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 0", borderBottom: "1px solid var(--border)" }}>

<div style={{ flex: 1, minWidth: 0 }}>

<div style={{ fontSize: 13, fontWeight: 600, color: "var(--text)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{item.title}</div>

<div style={{ display: "flex", gap: 6, marginTop: 4, alignItems: "center" }}>

<PlatBadge platform={item.platform} />

<span style={{ fontSize: 10, color: "var(--text3)", fontFamily: "var(--mono)" }}>{item.date} · {item.time}</span>

</div>

</div>

<button className="btn btn-sm btn-danger" onClick={() => removeItem(item.id)}><Icon name="trash" size={11} /></button>

</div>

))}

</div>

</div>

</div>

</div>

);

}

// ─── ANALYTICS SECTION ───────────────────────────────────────────────────────

function AnalyticsSection() {

const [tab, setTab] = useState("overview");

const [platform, setPlatform] = useState("All");

const totals = MOCK_POSTS.reduce((a, p) => ({ views: a.views + p.views, likes: a.likes + p.likes, comments: a.comments + p.comments, shares: a.shares + p.shares }), { views: 0, likes: 0, comments: 0, shares: 0 });

const maxViews = Math.max(...WEEKLY_DATA.map(d => d.views));

const posts = platform === "All" ? MOCK_POSTS : MOCK_POSTS.filter(p => p.platform === platform);

const published = posts.filter(p => p.status === "published");

return (

<div className="fade-in">

<div className="tabs">

{["overview", "posts", "best times"].map(t => (

<div key={t} className={`tab ${tab === t ? "active" : ""}`} onClick={() => setTab(t)}>

{t.charAt(0).toUpperCase() + t.slice(1)}

</div>

))}

</div>

{tab === "overview" && (

<>

<div className="kpi-grid">

{[

{ label: "Total Views", value: totals.views.toLocaleString(), icon: "👁", color: "#63b3ed", trend: "+18%" },

{ label: "Total Likes", value: totals.likes.toLocaleString(), icon: "❤️", color: "#a78bfa", trend: "+24%" },

{ label: "Comments", value: totals.comments.toLocaleString(), icon: "💬", color: "#4ade80", trend: "+11%" },

{ label: "Shares", value: totals.shares.toLocaleString(), icon: "🔁", color: "#f59e0b", trend: "+33%" },

].map((k, i) => (

<div className="card" key={i}>

<div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>

<div>

<div className="card-title">{k.label}</div>

<div className="card-value" style={{ color: k.color, fontSize: 24 }}>{k.value}</div>

</div>

<span style={{ fontSize: 22 }}>{k.icon}</span>

</div>

<div className="card-trend trend-up" style={{ marginTop: 6 }}>{k.trend} this week</div>

<div className="progress-bar" style={{ marginTop: 8 }}>

<div className="progress-fill progress-blue" style={{ width: `${Math.random() * 40 + 50}%` }} />

</div>

</div>

))}

</div>

<div className="grid-2">

<div className="card">

<div className="section-header">

<div>

<div className="section-title">Views Over Time</div>

<div style={{ fontSize: 11, color: "var(--text3)", fontFamily: "var(--mono)" }}>Last 7 days</div>

</div>

</div>

<div className="chart-bar-wrap" style={{ height: 120 }}>

{WEEKLY_DATA.map((d, i) => (

<div className="chart-bar-col" key={i}>

<div style={{ flex: 1, display: "flex", alignItems: "flex-end", width: "100%" }}>

<div className="chart-bar" style={{ height: `${(d.views / maxViews) * 100}%` }} title={`${d.views.toLocaleString()} views`} />

</div>

<div className="chart-bar-label">{d.day}</div>

</div>

))}

</div>

</div>

<div className="card">

<div className="section-title" style={{ marginBottom: 16 }}>Platform Breakdown</div>

{[

{ name: "Instagram", pct: 48, color: "#a78bfa", views: "17.2K" },

{ name: "YouTube", pct: 37, color: "#f87171", views: "22.8K" },

{ name: "Twitter", pct: 15, color: "#1d9bf0", views: "5.4K" },

].map((p, i) => (

<div key={i} style={{ marginBottom: 14 }}>

<div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>

<span style={{ fontSize: 12, fontWeight: 600, color: p.color }}>{p.name}</span>

<span style={{ fontSize: 11, color: "var(--text3)", fontFamily: "var(--mono)" }}>{p.views} · {p.pct}%</span>

</div>

<div className="progress-bar">

<div className="progress-fill" style={{ width: `${p.pct}%`, background: `linear-gradient(90deg, ${p.color}80, ${p.color}40)` }} />

</div>

</div>

))}

</div>

</div>

</>

)}

{tab === "posts" && (

<div className="card">

<div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>

<div className="section-title" style={{ flex: 1 }}>Post Performance</div>

<select className="input" style={{ width: "auto", fontSize: 12, padding: "6px 10px" }} value={platform} onChange={e => setPlatform(e.target.value)}>

{["All", "Instagram", "YouTube", "Twitter"].map(p => <option key={p}>{p}</option>)}

</select>

</div>

<table className="table">

<thead>

<tr><th>Platform</th><th>Title</th><th>Views</th><th>Likes</th><th>Comments</th><th>Eng. Rate</th><th>Status</th></tr>

</thead>

<tbody>

{posts.map(p => {

const engRate = p.views > 0 ? (((p.likes + p.comments) / p.views) * 100).toFixed(1) : "—";

return (

<tr key={p.id}>

<td><PlatBadge platform={p.platform} /></td>

<td style={{ color: "var(--text)", fontWeight: 500, maxWidth: 200 }}>{p.title}</td>

<td style={{ fontFamily: "var(--mono)", fontSize: 12 }}>{p.views > 0 ? p.views.toLocaleString() : "—"}</td>

<td style={{ fontFamily: "var(--mono)", fontSize: 12 }}>{p.likes > 0 ? p.likes.toLocaleString() : "—"}</td>

<td style={{ fontFamily: "var(--mono)", fontSize: 12 }}>{p.comments > 0 ? p.comments.toLocaleString() : "—"}</td>

<td><span style={{ fontFamily: "var(--mono)", fontSize: 12, color: parseFloat(engRate) > 5 ? "var(--accent2)" : "var(--text2)" }}>{engRate}{engRate !== "—" ? "%" : ""}</span></td>

<td><StatusBadge status={p.status} /></td>

</tr>

);

})}

</tbody>

</table>

{posts.length === 0 && <div style={{ textAlign: "center", color: "var(--text3)", padding: 40, fontSize: 13 }}>No posts found for this platform</div>}

</div>

)}

{tab === "best times" && (

<div className="grid-2">

<div className="card">

<div className="section-title" style={{ marginBottom: 4 }}>Optimal Posting Windows</div>

<div style={{ fontSize: 11, color: "var(--text3)", marginBottom: 20 }}>AI-analyzed from your top performing content</div>

{[

{ day: "Monday", slots: [{ time: "7–9 PM", score: 92 }], platform: "Twitter" },

{ day: "Tuesday", slots: [{ time: "6–8 PM", score: 96 }], platform: "Instagram" },

{ day: "Thursday", slots: [{ time: "2–4 PM", score: 88 }], platform: "YouTube" },

{ day: "Friday", slots: [{ time: "12–2 PM", score: 91 }, { time: "9–11 PM", score: 85 }], platform: "Instagram / Twitter" },

{ day: "Saturday", slots: [{ time: "10 AM–12 PM", score: 87 }], platform: "YouTube" },

{ day: "Sunday", slots: [{ time: "8–10 AM", score: 82 }], platform: "Instagram" },

].map((d, i) => (

<div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderBottom: "1px solid var(--border)" }}>

<div style={{ width: 60, fontSize: 12, fontWeight: 600, color: "var(--text2)" }}>{d.day}</div>

<div style={{ flex: 1 }}>

{d.slots.map((s, j) => (

<div key={j} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: j < d.slots.length - 1 ? 4 : 0 }}>

<span style={{ fontSize: 11, fontFamily: "var(--mono)", color: "var(--accent)" }}>{s.time}</span>

<div className="progress-bar" style={{ flex: 1 }}>

<div className="progress-fill progress-blue" style={{ width: `${s.score}%` }} />

</div>

<span style={{ fontSize: 10, fontFamily: "var(--mono)", color: "var(--accent2)", width: 30 }}>{s.score}%</span>

</div>

))}

</div>

<div style={{ fontSize: 10, color: "var(--text3)", width: 100, textAlign: "right", fontFamily: "var(--mono)" }}>{d.platform}</div>

</div>

))}

</div>

<div className="card">

<div className="section-title" style={{ marginBottom: 4 }}>Audience Activity Heatmap</div>

<div style={{ fontSize: 11, color: "var(--text3)", marginBottom: 16 }}>Hourly engagement by day of week</div>

<div style={{ display: "flex", gap: 4, marginBottom: 4 }}>

{["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (

<div key={i} style={{ flex: 1, fontSize: 9, color: "var(--text3)", textAlign: "center", fontFamily: "var(--mono)" }}>{d}</div>

))}

</div>

{Array.from({ length: 8 }).map((_, hour) => (

<div key={hour} style={{ display: "flex", gap: 4, marginBottom: 4, alignItems: "center" }}>

{Array.from({ length: 7 }).map((_, day) => {

const intensity = Math.random();

const isHot = intensity > 0.7;

const isMed = intensity > 0.4;

const color = isHot ? `rgba(99,179,237,${intensity})` : isMed ? `rgba(99,179,237,${intensity * 0.6})` : `rgba(99,179,237,${intensity * 0.2})`;

return (

<div key={day} style={{ flex: 1, aspectRatio: 1, borderRadius: 3, background: color, cursor: "pointer" }} title={`${Math.round(intensity * 100)}% activity`} />

);

})}

<div style={{ fontSize: 9, color: "var(--text3)", fontFamily: "var(--mono)", width: 30, paddingLeft: 4 }}>

{[6, 8, 10, 12, 14, 16, 18, 20][hour]}h

</div>

</div>

))}

<div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 12, justifyContent: "center" }}>

<span style={{ fontSize: 9, color: "var(--text3)" }}>Low</span>

{[0.1, 0.3, 0.5, 0.7, 0.9].map((v, i) => (

<div key={i} style={{ width: 14, height: 14, borderRadius: 3, background: `rgba(99,179,237,${v})` }} />

))}

<span style={{ fontSize: 9, color: "var(--text3)" }}>High</span>

</div>

</div>

</div>

)}

</div>

);

}

// ─── SETTINGS SECTION ────────────────────────────────────────────────────────

function SettingsSection({ toast, savedProfile, onSaveProfile }) {

const [connections, setConnections] = useState({ Instagram: true, YouTube: false, Twitter: false });

const [toggles, setToggles] = useState({ autoHashtags: true, bestTimeHints: true, weeklyDigest: false, autoPublish: false });

const [profile, setProfile] = useState({ ...savedProfile });

const [aiKey, setAiKey] = useState("");

const [saved, setSaved] = useState(false);

const handleSaveProfile = () => {
if (!profile.name.trim()) { toast("Display name cannot be empty", "error"); return; }
onSaveProfile({ ...profile });
setSaved(true);
setTimeout(() => setSaved(false), 2000);
toast("Profile updated successfully!", "success");
};

const toggle = (key) => setToggles(t => ({ ...t, [key]: !t[key] }));

const toggleConnection = (p) => {

setConnections(c => ({ ...c, [p]: !c[p] }));

toast(connections[p] ? `${p} disconnected` : `${p} connected!`, connections[p] ? "info" : "success");

};

const Toggle = ({ k, label, desc }) => (

<div className="toggle-wrap">

<div className="toggle-info">

<div className="toggle-label">{label}</div>

<div className="toggle-desc">{desc}</div>

</div>

<div className={`toggle ${toggles[k] ? "on" : ""}`} onClick={() => toggle(k)} />

</div>

);

return (

<div className="fade-in">

<div className="grid-2" style={{ gap: 20 }}>

<div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

{/* Profile */}

<div className="card">

<div className="section-title" style={{ marginBottom: 16 }}>Profile</div>

<div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 20 }}>

<div style={{ width: 60, height: 60, borderRadius: "50%", background: "linear-gradient(135deg, var(--accent), var(--accent4))", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, fontWeight: 700, color: "var(--bg)", flexShrink: 0 }}>

{profile.name.charAt(0)}

</div>

<div>

<div style={{ fontSize: 16, fontWeight: 700, color: "var(--text)" }}>{profile.name}</div>

<div style={{ fontSize: 12, color: "var(--accent)", fontFamily: "var(--mono)" }}>{profile.handle}</div>

</div>

</div>

<div className="form-group">

<label className="input-label">Display Name</label>

<input className="input" value={profile.name} onChange={e => setProfile(p => ({ ...p, name: e.target.value }))} />

</div>

<div className="form-group">

<label className="input-label">Handle</label>

<input className="input" value={profile.handle} onChange={e => setProfile(p => ({ ...p, handle: e.target.value }))} />

</div>

<div className="form-group" style={{ marginBottom: 0 }}>

<label className="input-label">Bio</label>

<textarea className="input" value={profile.bio} onChange={e => setProfile(p => ({ ...p, bio: e.target.value }))} rows={2} />

</div>

<button className="btn btn-primary" style={{ marginTop: 14, background: saved ? "linear-gradient(135deg,rgba(74,222,128,0.2),rgba(74,222,128,0.1))" : undefined, borderColor: saved ? "rgba(74,222,128,0.4)" : undefined, color: saved ? "var(--accent2)" : undefined }} onClick={handleSaveProfile}>
{saved ? <><Icon name="check" size={13} /> Saved!</> : <><Icon name="check" size={13} /> Save Profile</>}
</button>

</div>

{/* AI Config */}

<div className="card">

<div className="section-title" style={{ marginBottom: 4 }}>AI Configuration</div>

<div style={{ fontSize: 11, color: "var(--text3)", marginBottom: 16 }}>Configure your AI content generation preferences</div>

<div className="form-group">

<label className="input-label">Default Tone</label>

<select className="input" style={{ appearance: "none" }}>

{["Engaging & casual", "Professional & informative", "Funny & relatable", "Inspirational"].map(t => <option key={t}>{t}</option>)}

</select>

</div>

<div className="form-group">

<label className="input-label">Default Hashtag Count</label>

<select className="input" style={{ appearance: "none" }}>

{["5-8 (focused)", "10-15 (balanced)", "20-30 (maximum reach)"].map(t => <option key={t}>{t}</option>)}

</select>

</div>

<Toggle k="autoHashtags" label="Auto-generate hashtags" desc="Automatically suggest hashtags for every upload" />

<Toggle k="bestTimeHints" label="Best time suggestions" desc="Show optimal posting time recommendations" />

</div>

</div>

<div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

{/* Connected Platforms */}

<div className="card">

<div className="section-title" style={{ marginBottom: 4 }}>Connected Platforms</div>

<div style={{ fontSize: 11, color: "var(--text3)", marginBottom: 16 }}>Connect your social accounts to enable publishing</div>

<div style={{ display: "flex", flexDirection: "column", gap: 10 }}>

{[

{ name: "Instagram", icon: "📸", color: "#a78bfa", desc: "Reels, Stories, Posts" },

{ name: "YouTube", icon: "▶️", color: "#f87171", desc: "Shorts, Videos" },

{ name: "Twitter", icon: "🐦", color: "#1d9bf0", desc: "Tweets, Threads" },

].map(p => (

<div key={p.name} className={`connect-card ${connections[p.name] ? "connected" : ""}`} onClick={() => toggleConnection(p.name)}>

<div className="connect-icon" style={{ background: `${p.color}15`, border: `1px solid ${p.color}30` }}>{p.icon}</div>

<div style={{ flex: 1 }}>

<div className="connect-name" style={{ color: connections[p.name] ? p.color : "var(--text)" }}>{p.name}</div>

<div className="connect-status">{connections[p.name] ? "✓ Connected" : p.desc}</div>

</div>

<span className={`badge ${connections[p.name] ? "badge-green" : "badge-blue"}`}>{connections[p.name] ? "Connected" : "Connect"}</span>

</div>

))}

</div>

</div>

{/* Notifications */}

<div className="card">

<div className="section-title" style={{ marginBottom: 16 }}>Notifications</div>

<Toggle k="weeklyDigest" label="Weekly performance digest" desc="Get a summary of your content performance every Monday" />

<Toggle k="autoPublish" label="Auto-publish scheduled posts" desc="Automatically publish posts at their scheduled time" />

</div>

{/* Plan */}

<div className="card" style={{ background: "linear-gradient(135deg, rgba(99,179,237,0.08), rgba(167,139,250,0.06))", borderColor: "rgba(99,179,237,0.2)" }}>

<div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>

<div>

<div className="section-title">Free Plan</div>

<div style={{ fontSize: 11, color: "var(--text3)", marginTop: 4 }}>50 AI generations / month · 3 platforms</div>

</div>

<span className="badge badge-amber">FREE</span>

</div>

<div className="divider" />

<div style={{ display: "flex", flexDirection: "column", gap: 6 }}>

{["✓ AI caption generation", "✓ Hashtag suggestions", "✓ Content scheduling", "✓ Basic analytics", "⚡ Upgrade for unlimited AI", "⚡ Upgrade for YouTube auto-publish"].map((f, i) => (

<div key={i} style={{ fontSize: 12, color: f.startsWith("⚡") ? "var(--accent3)" : "var(--text2)" }}>{f}</div>

))}

</div>

<button className="btn btn-primary" style={{ marginTop: 16, width: "100%", justifyContent: "center" }} onClick={() => toast("Upgrade coming soon!", "info")}>

<Icon name="zap" size={13} /> Upgrade to Pro

</button>

</div>

</div>

</div>

</div>

);

}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────

export default function App() {

const [activeSection, setActiveSection] = useState("dashboard");

const { toasts, toast } = useToast();

const [notifs] = useState(3);

const [savedProfile, setSavedProfile] = useState({ name: "Alex Rivera", handle: "@alexrivera", bio: "Content creator & digital storyteller" });

const NAV = [

{ id: "dashboard", label: "Dashboard", icon: "dashboard" },

{ id: "upload", label: "Upload & AI", icon: "upload" },

{ id: "schedule", label: "Schedule", icon: "schedule" },

{ id: "analytics", label: "Analytics", icon: "analytics" },

{ id: "settings", label: "Settings", icon: "settings" },

];

const PAGE_INFO = {

dashboard: { title: "Dashboard", sub: "Your growth command center" },

upload: { title: "Upload & AI", sub: "Upload content and generate AI captions" },

schedule: { title: "Schedule", sub: "Plan and automate your posting calendar" },

analytics: { title: "Analytics", sub: "Track performance across all platforms" },

settings: { title: "Settings", sub: "Manage your account and integrations" },

};

const { title, sub } = PAGE_INFO[activeSection];

return (

<>

<style>{style}</style>

<div className="platform">

<div className="bg-grid" />

<div className="bg-orb bg-orb-1" />

<div className="bg-orb bg-orb-2" />

{/* Sidebar */}

<aside className="sidebar">

<div className="logo">GROW<span>.</span>AI</div>

<div className="nav-section-label">Main</div>

{NAV.map(n => (

<div key={n.id} className={`nav-item ${activeSection === n.id ? "active" : ""}`} onClick={() => setActiveSection(n.id)}>

<svg className="nav-icon" viewBox="0 0 16 16"><Icon name={n.icon} size={16} /></svg>

<span>{n.label}</span>

</div>

))}

<div className="sidebar-bottom">

<div className="user-badge">

<div className="user-avatar">{savedProfile.name.charAt(0).toUpperCase()}</div>

<div className="user-info">

<div className="user-name">{savedProfile.name}</div>

<div className="user-plan">FREE PLAN</div>

</div>

</div>

</div>

</aside>

{/* Main */}

<main className="main">

<div className="topbar">

<div>

<div className="page-title">{title}</div>

<div className="page-sub">{sub}</div>

</div>

<div className="topbar-actions">

<div style={{ display: "flex", alignItems: "center", gap: 6 }}>

<div className="status-dot" />

<span style={{ fontSize: 11, color: "var(--text3)", fontFamily: "var(--mono)" }}>3 platforms live</span>

</div>

<div className="notif-btn">

<Icon name="bell" size={18} color="var(--text2)" />

{notifs > 0 && <div className="notif-count">{notifs}</div>}

</div>

<button className="topbar-btn primary" onClick={() => setActiveSection("upload")}>

<Icon name="plus" size={13} /> New Post

</button>

</div>

</div>

<div className="content">

{activeSection === "dashboard" && <DashboardSection setActiveSection={setActiveSection} />}

{activeSection === "upload" && <UploadSection toast={toast} />}

{activeSection === "schedule" && <ScheduleSection toast={toast} />}

{activeSection === "analytics" && <AnalyticsSection />}

{activeSection === "settings" && <SettingsSection toast={toast} savedProfile={savedProfile} onSaveProfile={setSavedProfile} />}

</div>

</main>

<ToastContainer toasts={toasts} />

</div>

</>

);

}