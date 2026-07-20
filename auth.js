/* ===== Design-tokens ===== */
:root {
  --bg: #10141A;
  --surface: #1A2029;
  --surface-hover: #222A35;
  --border: #2A323D;
  --accent: #FFC300;
  --accent-ink: #10141A;
  --teal: #2FD4B0;
  --danger: #FF5A5F;
  --text: #EDEFF2;
  --text-muted: #8B93A1;
  --radius: 12px;
  --font-display: 'Poppins', sans-serif;
  --font-body: 'Inter', system-ui, sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
}

* { box-sizing: border-box; }

body {
  font-family: var(--font-body);
  background: var(--bg);
  color: var(--text);
  margin: 0;
  min-height: 100vh;
  -webkit-font-smoothing: antialiased;
}

.page {
  max-width: 640px;
  margin: 0 auto;
  padding: 0 20px 64px;
}

.center-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

/* ===== Topbar ===== */
.topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  max-width: 640px;
  margin: 0 auto;
  padding: 24px 20px 32px;
}

.brand {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 1.25rem;
  color: var(--text);
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 10px;
  letter-spacing: -0.01em;
}

.brand-mark {
  width: 14px;
  height: 14px;
  border-radius: 4px;
  background: var(--accent);
  display: inline-block;
  transform: rotate(45deg);
}

.topbar-nav {
  display: flex;
  align-items: center;
  gap: 14px;
}

.topbar-user {
  color: var(--text-muted);
  font-size: 0.9rem;
}

.inline-form { display: inline; }

/* ===== Cards ===== */
.card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 24px;
  margin-bottom: 18px;
}

.card-auth {
  width: 100%;
  max-width: 380px;
}

.eyebrow {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--accent);
  margin: 0 0 6px;
}

h1 {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 1.6rem;
  letter-spacing: -0.01em;
  margin: 0 0 20px;
}

h2 {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1.05rem;
  margin: 0 0 4px;
}

.section-title {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1rem;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.06em;
  margin: 32px 0 14px;
}

p { line-height: 1.5; color: var(--text-muted); margin: 0 0 8px; }

/* ===== Forms ===== */
form { display: flex; flex-direction: column; gap: 12px; }

label { font-size: 0.82rem; color: var(--text-muted); font-weight: 500; }

input[type="text"], input[type="email"], input[type="password"], input[type="number"] {
  background: var(--bg);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 12px 14px;
  font-size: 0.95rem;
  color: var(--text);
  font-family: var(--font-body);
  width: 100%;
}

input::placeholder { color: #5C6472; }

input:focus {
  outline: none;
  border-color: var(--accent);
  box-shadow: 0 0 0 3px rgba(255, 195, 0, 0.18);
}

button, .btn {
  font-family: var(--font-body);
  font-weight: 600;
  font-size: 0.9rem;
  border: none;
  border-radius: 8px;
  padding: 12px 18px;
  cursor: pointer;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  transition: background 0.15s ease, transform 0.1s ease;
}

button[type="submit"], .btn-primary {
  background: var(--accent);
  color: var(--accent-ink);
}
button[type="submit"]:hover, .btn-primary:hover { background: #FFD23F; }
button[type="submit"]:active { transform: scale(0.98); }

.btn-ghost {
  background: transparent;
  color: var(--text-muted);
  border: 1px solid var(--border);
}
.btn-ghost:hover { background: var(--surface-hover); color: var(--text); }

.btn-danger {
  background: transparent;
  color: var(--danger);
  border: 1px solid rgba(255, 90, 95, 0.35);
}
.btn-danger:hover { background: rgba(255, 90, 95, 0.12); }

.btn-sm { padding: 7px 12px; font-size: 0.8rem; }

.btn-row { display: flex; gap: 10px; flex-wrap: wrap; }

.link { color: var(--accent); text-decoration: none; font-weight: 500; }
.link:hover { text-decoration: underline; }

.muted-line { font-size: 0.88rem; color: var(--text-muted); margin-top: 4px; }

.feil {
  background: rgba(255, 90, 95, 0.1);
  border: 1px solid rgba(255, 90, 95, 0.3);
  color: #FF9498;
  padding: 10px 14px;
  border-radius: 8px;
  font-size: 0.88rem;
  margin-bottom: 4px;
}

/* ===== Vare-kort ===== */
.vare-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 22px;
  margin-bottom: 16px;
}

.vare-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
}

.vare-desc { margin-top: 6px; }

.pill {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 500;
  padding: 4px 10px;
  border-radius: 999px;
  white-space: nowrap;
  border: 1px solid var(--border);
  color: var(--text-muted);
}

.pill-teal { color: var(--teal); border-color: rgba(47, 212, 176, 0.35); background: rgba(47, 212, 176, 0.08); }
.pill-accent { color: var(--accent); border-color: rgba(255, 195, 0, 0.35); background: rgba(255, 195, 0, 0.08); }
.pill-off { opacity: 0.6; }

.vare-form {
  flex-direction: row;
  align-items: center;
  margin-top: 16px;
  gap: 10px;
}

.vare-form input[type="number"] { width: 90px; flex: none; }

.din-bestilling {
  margin-top: 12px;
  font-family: var(--font-mono);
  font-size: 0.85rem;
  color: var(--teal);
}

/* ===== Signatur: badge-tall (Untappd-stil stat-sirkel) ===== */
.stat-badge {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 76px;
  height: 76px;
  border-radius: 50%;
  background: radial-gradient(circle at 30% 30%, #FFD23F, var(--accent) 70%);
  color: var(--accent-ink);
  flex-shrink: 0;
}
.stat-badge .num {
  font-family: var(--font-mono);
  font-weight: 700;
  font-size: 1.3rem;
  line-height: 1;
}
.stat-badge .lbl {
  font-size: 0.55rem;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  margin-top: 2px;
}

/* ===== Admin: brukerrader ===== */
.user-row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid var(--border);
}
.user-row:last-child { border-bottom: none; }

.avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: var(--surface-hover);
  color: var(--text);
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 0.85rem;
  flex-shrink: 0;
  border: 1px solid var(--border);
}

.user-info { flex: 1; min-width: 0; }
.user-name { font-weight: 600; font-size: 0.9rem; }
.user-email { font-size: 0.8rem; color: var(--text-muted); }

.empty-note {
  color: var(--text-muted);
  font-size: 0.88rem;
  font-style: italic;
}

/* ===== Tabell (bestillinger) ===== */
table { width: 100%; border-collapse: collapse; margin-top: 12px; }
th {
  text-align: left;
  padding: 8px 10px;
  font-family: var(--font-mono);
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--text-muted);
  border-bottom: 1px solid var(--border);
}
td {
  text-align: left;
  padding: 10px;
  border-bottom: 1px solid var(--border);
  font-size: 0.88rem;
}
td.num, th.num { font-family: var(--font-mono); text-align: right; }

.back-link { display: inline-block; margin-bottom: 16px; }
