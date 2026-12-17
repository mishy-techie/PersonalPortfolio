/* =========================================================
   Mitchel portfolio: shared script
   Edit your details, skills, projects, games and services
   in the DATA section below. Every page picks them up.
   ========================================================= */
const EMAIL = "mishytechie@gmail.com";
const GITHUB = "https://github.com/mishy-techie";
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const PAGE = document.body.dataset.page;

/* ---------- LOGO: the M mark ---------- */
const MARK = `<svg class="mark" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><rect width="48" height="48" rx="13" fill="var(--ink)"/><path d="M13 35V15l11 13 11-13v20" fill="none" stroke="var(--bg)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="38" cy="10" r="4" fill="var(--accent)" stroke="var(--ink)" stroke-width="2.5"/></svg>`;
const LOGO = `<a class="logo" href="index.html" aria-label="Mitchel, home">${MARK}<span class="logo-text"><span class="logo-name">Mitchel</span><span class="logo-sub">IT Support &amp; Digital Builder</span></span></a>`;

/* ---------- DATA ---------- */
const NAV = [
  ["home", "index.html", "Home"], ["about", "about.html", "About"],
  ["skills", "skills.html", "Skills"], ["projects", "projects.html", "Projects"],
  ["games", "games.html", "Games"], ["services", "services.html", "Services"]
];

const svg = p => `<span class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg></span>`;
const ICONS = {
  it: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
  web: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01"/>',
  gfx: '<circle cx="7" cy="7" r="3.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1"/><path d="M3.5 20.5l4-7 4 7z"/><path d="M14 17h7"/>',
  ai: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>'
};

/* [icon, title, tagline, what you get, ideal for] */
const SV = [
  ["it", "IT support", "Fixes that stick, explained in plain language.",
    ["Slow computers, errors and crashes", "Wi-Fi and network problems", "Account, password and email issues", "Hardware diagnosis and repair", "Setup, updates and malware clean-up"],
    "Individuals and small teams who just want things working."],
  ["web", "Web design", "Fast, clear websites that work on every screen.",
    ["Mobile-first, responsive pages", "Clean HTML, CSS and JavaScript", "Hosting and publishing set up for you", "Accessible and easy to update"],
    "Small businesses, freelancers and personal brands."],
  ["gfx", "Graphic design", "A look people recognise at any size.",
    ["Logos and simple brand kits", "Social media and print graphics", "Posters, banners and templates", "Every file format you’ll need"],
    "New brands and anyone refreshing their image."],
  ["ai", "AI automation", "Hand the repetitive work to a script.",
    ["Python scripts for daily chores", "Workflows that connect your apps", "Prompts written for reliable results", "Checks built in so you can trust the output"],
    "Anyone repeating the same steps every week."]
];

/* [category, name, level 1-5, detail shown when tapped] */
const S = [
  ["IT support", "Troubleshooting", 5, "Finding the root cause, not just clearing the symptom."],
  ["IT support", "Windows", 4, "Setup, updates, user profiles and common error fixes."],
  ["IT support", "Networking basics", 3, "Wi-Fi, IP addresses, DNS and router checks."],
  ["IT support", "Accounts and email", 4, "Password resets, permissions and mailbox issues."],
  ["IT support", "Microsoft 365", 3, "Mailboxes, Teams, licences and sharing settings."],
  ["IT support", "Hardware repair", 3, "Diagnosing and swapping parts in laptops and desktops."],
  ["IT support", "Malware removal and security checks", 3, "Cleaning infected PCs and hardening them against a repeat."],
  ["IT support", "Backup and recovery", 3, "Protecting files and bringing back what was lost."],
  ["IT support", "Printers and peripherals", 3, "Drivers, queues and connection faults."],
  ["IT support", "Software installation and updates", 4, "Installing, patching and removing software safely."],
  ["IT support", "Remote support", 4, "Guiding people through fixes calmly, in plain language."],
  ["IT support", "Ticketing and documentation", 4, "Clear ticket notes and how-to guides so fixes can be repeated."],
  ["Web design", "HTML, CSS, JavaScript", 4, "Clean, responsive pages that load fast."],
  ["Web design", "Responsive layout", 4, "Pages that work on phones, tablets and desktops."],
  ["Web design", "Accessibility basics", 3, "Keyboard access, readable contrast and clear page structure."],
  ["Web design", "GitHub and hosting", 3, "Version control and publishing with GitHub Pages."],
  ["Web design", "UI and layout design", 3, "Spacing, type and colour choices that make pages easy to read."],
  ["Graphic design", "Logos and branding", 3, "Simple marks that work at any size."],
  ["Graphic design", "Social and print graphics", 3, "Posters, banners and post templates."],
  ["Graphic design", "Typography and colour", 3, "Pairing fonts and palettes with purpose."],
  ["AI automation", "Python", 3, "Scripts that clean data, rename files and automate daily tasks."],
  ["AI automation", "Workflow automation", 3, "Connecting apps so repeat tasks run themselves."],
  ["AI automation", "Prompt design", 4, "Writing clear instructions that give reliable results."],
  ["AI automation", "APIs and webhooks", 2, "Connecting tools so they send data to each other."],
  ["AI automation", "Data cleaning", 3, "Tidying messy spreadsheets and files so they’re ready to use."],
  ["Professional", "Clear communication", 5, "Explaining technical things so anyone can follow."],
  ["Professional", "Customer service", 4, "Staying patient and calm when people are stressed."],
  ["Professional", "Time management", 4, "Prioritising urgent faults and keeping jobs moving."],
  ["Learning", "Cybersecurity", 2, "Currently learning: threats, safe setup and how to protect users."]
];

/* [category, title, description, link] */
const P = [
  ["Web design", "This portfolio", "A multi-page site hosted on GitHub Pages, designed and built from scratch.", "https://mishy-techie.github.io/PersonalPortfolio/"],
  ["IT support", "PC Quick Fix Toolkit", "A free one-file Windows tool that fixes common PC problems and explains the results in plain English.", "https://mishy-techie.github.io/PCQuickfixToolkit/"],
  ["IT support", "IT support knowledge base", "Short how-to articles for the most common support requests.", "https://github.com/mishy-techie/ItSupportKnowledgeBase"],
  ["AI automation", "Automation scripts", "Python scripts that take care of repetitive everyday tasks.", "https://github.com/mishy-techie/AutomationScripts"]
];

/* [emoji, name, description, link] */
const G = [
  ["☃️", "Snowman Meltdown", "Hangman, but nobody gets hanged. Guess the word before Frosty melts.", "https://mishy-techie.github.io/hangman/"],
  ["🔨", "Mole Patrol", "Whack the moles and spare the bunnies. Build combos for bonus points.", "https://mishy-techie.github.io/Whack-a-Mole/"],
  ["🐻", "Quizzly Bear", "A trivia game with topics to pick from. Bear with me!", "https://mishy-techie.github.io/Quizzly-Bear/"],
  ["🔮", "Mirage", "A memory game where the board moves. Match the pairs before the cards swap places.", "https://mishy-techie.github.io/Mirage/"],
  ["💎", "Treasure number", "A number guessing game. Find the hidden treasure number.", "https://mishy-techie.github.io/treasure-number/"],
  ["✂️", "Rock paper scissors", "Pick your move and beat the computer.", "https://mishy-techie.github.io/rock-paper-scissors/"],
  ["⭕", "Tic-tac-toe", "The classic three-in-a-row game.", "https://mishy-techie.github.io/tic-tac-toe/"]
];

/* [name, link] */
const SOCIAL = [
  ["LinkedIn", "https://www.linkedin.com/in/mitchel-mugono"],
  ["GitHub", GITHUB],
  ["Pinterest", "https://www.pinterest.com/mishytechie/"]
];
const socialLinks = SOCIAL.map(x => `<a href="${x[1]}" target="_blank" rel="noopener">${x[0]}</a>`);

/* ---------- HEADER, FOOTER ---------- */
$("#site-header").innerHTML = `<div class="bar">${LOGO}
<nav id="nav" aria-label="Main">${NAV.map(n => `<a href="${n[1]}"${n[0] === PAGE ? ' aria-current="page"' : ""}>${n[2]}</a>`).join("")}<a class="nav-cta" href="services.html#contact">Work with me</a></nav>
<div class="bar-end"><button class="icon-btn" id="theme" type="button" aria-label="Switch light or dark theme">◐</button>
<button class="icon-btn" id="menu" type="button" aria-expanded="false" aria-controls="nav" aria-label="Menu"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button></div></div>`;

$("#site-footer").innerHTML = `<div class="wrap foot-grid">
<div>${LOGO}<p class="muted">IT support first. Websites, graphics and automations to match.</p></div>
<div><h4>Pages</h4><ul>${NAV.map(n => `<li><a href="${n[1]}">${n[2]}</a></li>`).join("")}</ul></div>
<div><h4>Get in touch</h4><ul><li><a href="mailto:${EMAIL}">${EMAIL}</a></li><li><a href="services.html#contact">Send a message</a></li></ul><h4 style="margin-top:1.2rem">Follow me</h4><ul>${SOCIAL.map(x => `<li><a href="${x[1]}" target="_blank" rel="noopener">${x[0]}</a></li>`).join("")}</ul></div>
</div>
<div class="wrap foot-base"><span>© ${new Date().getFullYear()} Mitchel</span><span>Built with Mishy Techie</span></div>`;

/* theme and mobile menu */
$("#theme").onclick = () => {
  const d = document.documentElement, dark = getComputedStyle(d).colorScheme === "dark";
  d.dataset.theme = dark ? "light" : "dark";
  try { localStorage.setItem("theme", d.dataset.theme); } catch (e) {}
};
const nav = $("#nav"), mb = $("#menu");
mb.onclick = () => { mb.setAttribute("aria-expanded", nav.classList.toggle("open")); };
nav.addEventListener("click", e => {
  if (e.target.closest("a")) { nav.classList.remove("open"); mb.setAttribute("aria-expanded", "false"); }
});

/* ---------- RENDERERS (each runs only if its container exists) ---------- */
const render = (sel, html) => { const n = $(sel); if (n) n.innerHTML = html; return n; };
const linkLabel = u => u.includes("github.com") ? "View on GitHub" : "View live site";

/* services: short version for home */
render("#sv-home", SV.map(s => `<div class="card svc">${svg(ICONS[s[0]])}<h3>${s[1]}</h3><p>${s[2]}</p><a href="services.html">See what’s included</a></div>`).join(""));

/* services: full version */
render("#sv-full", SV.map(s => `<div class="card">${svg(ICONS[s[0]])}<h3>${s[1]}</h3><p class="muted">${s[2]}</p><ul class="checks">${s[3].map(x => `<li>${x}</li>`).join("")}</ul><div class="ideal">Good for: ${s[4]}<br><a class="btn sm" href="#contact" data-topic="${s[1]}">Ask about ${s[1].toLowerCase()}</a></div></div>`).join(""));

/* projects */
const projectRow = p => `<article class="row"><span class="tag">${p[0]}</span><div><h3>${p[1]}</h3><p>${p[2]}</p></div><a class="btn ghost sm" href="${p[3]}" target="_blank" rel="noopener">${linkLabel(p[3])}</a></article>`;
render("#pr-list", P.map(projectRow).join(""));

/* games */
render("#gm-full", G.map(g => `<div class="card game"><div class="em" aria-hidden="true">${g[0]}</div><h3>${g[1]}</h3><p>${g[2]}</p><a class="btn" href="${g[3]}" target="_blank" rel="noopener">Play in new tab</a></div>`).join(""));
render("#gm-mini", G.slice(0, 4).map(g => `<a class="card game-mini" href="${g[3]}" target="_blank" rel="noopener"><span class="em" aria-hidden="true">${g[0]}</span>${g[1]}</a>`).join(""));

render("#c-social", socialLinks.join(", "));

/* skills snapshot for home: first four of each main area */
const cats = ["IT support", "Web design", "Graphic design", "AI automation", "Learning"];
render("#sk-snap", cats.map(c => `<div><h3>${c}</h3><ul>${S.filter(s => s[0] === c).slice(0, 4).map(s => `<li>${s[1]}</li>`).join("")}</ul></div>`).join(""));

/* skills page: filter and expandable cards */
const skGrid = $("#sk-g");
if (skGrid) {
  let current = "All";
  const draw = () => {
    skGrid.innerHTML = S.filter(s => current === "All" || s[0] === current).map(s =>
      `<button class="card skill" type="button" aria-expanded="false"><span class="tag">${s[0]}</span><h3>${s[1]}</h3><div class="lvl" role="img" aria-label="Level ${s[2]} of 5">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= s[2] ? "f" : ""}"></i>`).join("")}</div><p class="more">${s[3]}</p></button>`).join("");
  };
  skGrid.addEventListener("click", e => {
    const b = e.target.closest(".skill");
    if (b) b.setAttribute("aria-expanded", b.getAttribute("aria-expanded") === "false");
  });
  ["All", ...cats, "Professional"].forEach(l => {
    const b = document.createElement("button");
    b.className = "chip"; b.type = "button"; b.textContent = l;
    b.setAttribute("aria-pressed", l === current);
    b.onclick = () => {
      current = l; draw();
      $$("#sk-f .chip").forEach(c => c.setAttribute("aria-pressed", c === b));
    };
    $("#sk-f").append(b);
  });
  draw();
}

/* ---------- HELP DESK TICKET (home) ---------- */
const T = {
  "Slow computer": ["IT support", "Check Task Manager for heavy apps", "Look at startup programs and free disk space", "Run updates and a malware scan", "Upgrade RAM or SSD if it’s still slow"],
  "No Wi-Fi": ["IT support", "Check other devices on the same network", "Restart the router, then the device", "Forget and rejoin the network", "Test with a cable to rule out the adapter"],
  "Need a website": ["Web design", "Learn your goal and audience", "Sketch the pages on paper", "Build a mobile-first version", "Publish and test on real phones"],
  "Need a logo": ["Graphic design", "Ask about your brand and who it’s for", "Draw three rough directions", "Refine the one you choose", "Deliver every file format you’ll need"],
  "Repetitive task": ["AI automation", "Map the steps you repeat", "Find which steps a tool can do", "Build a small automation", "Add a check so you can trust it"]
};
const tkBtns = $("#tk-btns");
if (tkBtns) {
  let n = 1;
  Object.keys(T).forEach(k => {
    const b = document.createElement("button");
    b.className = "chip"; b.type = "button"; b.textContent = k;
    b.onclick = () => {
      n++;
      $("#tk-id").textContent = "Ticket #" + String(n).padStart(4, "0");
      const [cat, ...steps] = T[k];
      $("#tk-out").innerHTML = `<h3>${k}</h3><span class="tag">Routed to: ${cat}</span><ol>${steps.map(x => `<li>${x}</li>`).join("")}</ol>`;
      $$("#tk-btns .chip").forEach(c => c.setAttribute("aria-pressed", c === b));
    };
    tkBtns.append(b);
  });
}

/* ---------- CONTACT FORM (services page) ---------- */
const mail = $("#c-mail");
if (mail) { mail.textContent = EMAIL; mail.href = "mailto:" + EMAIL; }
$$("[data-topic]").forEach(a => a.addEventListener("click", () => { const s = $("#c-t"); if (s) s.value = a.dataset.topic; }));

const form = $("#cf");
if (form) {
  /* sends through FormSubmit, which forwards the message to EMAIL */
  form.onsubmit = async e => {
    e.preventDefault();
    const st = $("#c-st"), btn = $("#c-s");
    btn.disabled = true; st.style.color = "var(--muted)"; st.textContent = "Sending…";
    const d = Object.fromEntries(new FormData(form));
    d._subject = "Portfolio message from " + (d.name || "a visitor");
    d._replyto = d.email; d._template = "table";
    try {
      const r = await fetch("https://formsubmit.co/ajax/" + EMAIL, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(d)
      });
      const j = await r.json();
      if (!r.ok || j.success === "false" || j.success === false) throw new Error(j.message || "failed");
      form.reset(); st.style.color = "var(--ok)";
      st.textContent = "Message sent. Thank you, I’ll reply soon.";
    } catch (err) {
      st.style.color = "var(--warn)";
      st.textContent = "Message not sent. Check your connection, or email me directly using the link below.";
    }
    btn.disabled = false;
  };
}
