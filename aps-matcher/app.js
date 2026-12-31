const defaultSubjects = [
  { name: "English Home Language", mark: 65 },
  { name: "Afrikaans First Additional Language", mark: 62 },
  { name: "Mathematics", mark: 58 },
  { name: "Life Orientation", mark: 78 },
  { name: "Physical Sciences", mark: 60 },
  { name: "Information Technology", mark: 72 },
  { name: "Accounting", mark: 64 }
];

let saved = localStorage.getItem("nextstep_sa_subjects");
let userSubjects = saved ? JSON.parse(saved) : JSON.parse(JSON.stringify(defaultSubjects));
let currentFilter = "all";

const allSubjects = [
  "English Home Language", "English First Additional Language",
  "Afrikaans Home Language", "Afrikaans First Additional Language",
  "Sesotho Home Language", "Sesotho First Additional Language",
  "isiZulu Home Language", "isiZulu First Additional Language",
  "Setswana Home Language", "Setswana First Additional Language",
  "Mathematics", "Mathematical Literacy", "Life Orientation",
  "Physical Sciences", "Life Sciences", "Information Technology",
  "Computer Applications Technology (CAT)", "Accounting",
  "Business Studies", "Economics", "Geography", "History",
  "Engineering Graphics & Design (EGD)", "Tourism"
];

const courses = [
  { institution: "University of the Free State (UFS)", category: "university", name: "BSc Information Technology", minAps: 30, system: "standard", rules: [{ subject: "Mathematics", min: 60 }, { anyEnglish: true, min: 50 }] },
  { institution: "University of the Free State (UFS)", category: "university", name: "BSc Extended Programme (Sciences)", minAps: 24, system: "standard", rules: [{ subject: "Mathematics", min: 50 }, { anyEnglish: true, min: 50 }] },
  { institution: "University of the Free State (UFS)", category: "university", name: "LLB Bachelor of Laws", minAps: 33, system: "standard", rules: [{ anyEnglish: true, min: 60 }] },
  { institution: "University of Pretoria (UP)", category: "university", name: "BSc Computer Science", minAps: 35, system: "standard", rules: [{ subject: "Mathematics", min: 70 }, { anyEnglish: true, min: 60 }] },
  { institution: "University of Pretoria (UP)", category: "university", name: "BCom Business Management", minAps: 30, system: "standard", rules: [{ subject: "Mathematics", min: 50 }, { anyEnglish: true, min: 50 }] },
  { institution: "University of Johannesburg (UJ)", category: "university", name: "BCom Accounting", minAps: 28, system: "standard", rules: [{ subject: "Mathematics", min: 60 }, { anyEnglish: true, min: 50 }] },
  { institution: "University of Johannesburg (UJ)", category: "university", name: "Bachelor of Nursing", minAps: 30, system: "standard", rules: [{ subject: "Life Sciences", min: 60 }, { anyEnglish: true, min: 50 }] },
  { institution: "North-West University (NWU)", category: "university", name: "BCom Chartered Accountancy", minAps: 32, system: "standard", rules: [{ subject: "Mathematics", min: 60 }, { anyEnglish: true, min: 50 }] },
  { institution: "Wits University", category: "university", name: "BSc Computer Science", minAps: 42, system: "wits", rules: [{ subject: "Mathematics", min: 70 }, { anyEnglish: true, min: 60 }] },
  { institution: "University of Cape Town (UCT)", category: "university", name: "BSc Computer Science (FPS)", minAps: 470, system: "uct", rules: [{ subject: "Mathematics", min: 70 }, { subject: "Physical Sciences", min: 60 }, { anyEnglish: true, min: 60 }] },
  { institution: "Stellenbosch University (SU)", category: "university", name: "BCom Management Sciences", minAps: 32, system: "standard", rules: [{ subject: "Mathematics", min: 60 }, { anyEnglish: true, min: 50 }] },
  { institution: "Central University of Technology (CUT)", category: "university", name: "Diploma in Information Technology", minAps: 27, system: "standard", rules: [{ mathOrLit: { math: 50, lit: 70 } }, { anyEnglish: true, min: 50 }] },
  { institution: "Tshwane University of Technology (TUT)", category: "university", name: "Diploma in Software Development", minAps: 26, system: "standard", rules: [{ mathOrLit: { math: 50, lit: 70 } }, { anyEnglish: true, min: 50 }] },
  { institution: "Flavius Mareka TVET College", category: "tvet", name: "Report 191 Business Management N4", minAps: 14, system: "tvet", rules: [{ anyEnglish: true, min: 40 }] },
  { institution: "Motheo TVET College", category: "tvet", name: "Report 191 Electrical Engineering N1-N3", minAps: 15, system: "tvet", rules: [{ mathOrLit: { math: 40, lit: 50 } }] },
  { institution: "Goldfields TVET College", category: "tvet", name: "NC(V) IT & Computer Science", minAps: 14, system: "tvet", rules: [{ anyEnglish: true, min: 40 }] },
  { institution: "UNISA (Online / Distance)", category: "online", name: "BSc in Computing (Online)", minAps: 24, system: "standard", rules: [{ subject: "Mathematics", min: 50 }, { anyEnglish: true, min: 50 }] },
  { institution: "UNISA (Online / Distance)", category: "online", name: "Higher Certificate in Accounting Sciences", minAps: 15, system: "standard", rules: [{ anyEnglish: true, min: 40 }] },
  { institution: "IIE Varsity College Online", category: "online", name: "Bachelor of Computer & Info Sciences", minAps: 25, system: "standard", rules: [{ mathOrLit: { math: 50, lit: 70 } }, { anyEnglish: true, min: 50 }] },
  { institution: "MANCOSA (Online / Distance)", category: "online", name: "BCom Entrepreneurship / Digital Marketing", minAps: 22, system: "standard", rules: [{ anyEnglish: true, min: 40 }] }
];

const saveState = () => localStorage.setItem("nextstep_sa_subjects", JSON.stringify(userSubjects));
const getNscLevel = m => m >= 80 ? 7 : m >= 70 ? 6 : m >= 60 ? 5 : m >= 50 ? 4 : m >= 40 ? 3 : m >= 30 ? 2 : 1;
const getBadgeClass = l => l >= 5 ? "level-badge lvl-high" : l >= 3 ? "level-badge lvl-mid" : "level-badge lvl-low";

function getWitsPoints(name, m) {
  if (name === "Life Orientation") return m >= 80 ? 4 : m >= 70 ? 3 : m >= 60 ? 2 : m >= 50 ? 1 : 0;
  return m >= 90 ? 8 : m >= 80 ? 7 : m >= 70 ? 6 : m >= 60 ? 5 : m >= 50 ? 4 : m >= 40 ? 3 : 0;
}

function makeEl(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined) el.textContent = text;
  return el;
}

function renderInputs() {
  const container = document.getElementById("subjects-container");
  container.innerHTML = "";
  userSubjects.forEach((sub, idx) => {
    const row = makeEl("div", "subject-row");
    const select = makeEl("select");
    allSubjects.forEach(s => {
      const opt = makeEl("option", "", s);
      opt.value = s;
      if (s === sub.name) opt.selected = true;
      select.appendChild(opt);
    });
    select.onchange = e => { userSubjects[idx].name = e.target.value; saveState(); updateAll(); };

    const slider = makeEl("input");
    slider.type = "range"; slider.min = 0; slider.max = 100; slider.value = sub.mark;

    const num = makeEl("input");
    num.type = "number"; num.min = 0; num.max = 100; num.value = sub.mark;

    const initLvl = getNscLevel(sub.mark);
    const badge = makeEl("div", getBadgeClass(initLvl), "Lvl " + initLvl);

    const syncMark = val => {
      userSubjects[idx].mark = val;
      slider.value = num.value = val;
      const lvl = getNscLevel(val);
      badge.className = getBadgeClass(lvl);
      badge.textContent = "Lvl " + lvl;
      saveState();
      calculateAndMatch();
    };

    slider.oninput = e => syncMark(Number(e.target.value));
    num.oninput = e => syncMark(Math.min(100, Math.max(0, Number(e.target.value))));

    const del = makeEl("button", "remove-btn", userSubjects.length > 7 ? "✕" : "");
    del.onclick = () => { if (userSubjects.length > 7) { userSubjects.splice(idx, 1); saveState(); updateAll(); } };

    row.append(select, slider, num, badge, del);
    container.appendChild(row);
  });
}

function calculateAndMatch() {
  const nonLo = userSubjects.filter(s => s.name !== "Life Orientation");
  const top6 = nonLo.slice().sort((a, b) => b.mark - a.mark).slice(0, 6);

  const standardAps = top6.reduce((sum, s) => sum + getNscLevel(s.mark), 0);
  const uctFps = top6.reduce((sum, s) => sum + s.mark, 0);
  const witsAps = userSubjects.slice(0, 7).reduce((sum, s) => sum + getWitsPoints(s.name, s.mark), 0);

  document.getElementById("standard-aps").textContent = standardAps;
  document.getElementById("wits-aps").textContent = witsAps;
  document.getElementById("uct-fps").textContent = uctFps;

  const lvls = nonLo.map(s => getNscLevel(s.mark));
  const passType = lvls.filter(l => l >= 4).length >= 4 ? "Bachelor's Pass" :
                   lvls.filter(l => l >= 3).length >= 4 ? "Diploma Pass" :
                   lvls.filter(l => l >= 3).length >= 3 ? "Higher Cert." : "Needs Work";
  document.getElementById("pass-level").textContent = passType;

  const q = document.getElementById("search-input").value.toLowerCase();
  const cat = document.getElementById("type-filter").value;
  const res = document.getElementById("results-container");
  res.innerHTML = "";
  let unlockedCount = 0, visible = 0;
  const unlockedList = [];

  courses.forEach(c => {
    const activeAps = c.system === "wits" ? witsAps : c.system === "uct" ? uctFps : standardAps;
    const unit = c.system === "uct" ? "FPS" : "APS";
    const fails = [];

    if (activeAps < c.minAps) fails.push("Needs " + c.minAps + " " + unit + " (you have " + activeAps + ")");

    c.rules.forEach(r => {
      if (r.subject) {
        const f = userSubjects.find(s => s.name === r.subject);
        if (!f) fails.push("Requires " + r.subject);
        else if (f.mark < r.min) fails.push("Requires " + r.subject + " >= " + r.min + "% (" + f.mark + "%)");
      }
      if (r.anyEnglish) {
        const eng = userSubjects.find(s => s.name.includes("English"));
        if (!eng || eng.mark < r.min) fails.push("Requires English >= " + r.min + "%");
      }
      if (r.mathOrLit) {
        const m = userSubjects.find(s => s.name === "Mathematics");
        const l = userSubjects.find(s => s.name === "Mathematical Literacy");
if (!(m && m.mark >= r.mathOrLit.math) && !(l && l.mark >= r.mathOrLit.lit)) {
fails.push("Requires Maths >= " + r.mathOrLit.math + "% or Lit >= " + r.mathOrLit.lit + "%");
}
}
});
const ok = fails.length === 0;
if (ok) { unlockedCount++; unlockedList.push("• " + c.name + " (" + c.institution + ")"); }
if (!c.name.toLowerCase().includes(q) && !c.institution.toLowerCase().includes(q)) return;
if (cat !== "all" && c.category !== cat) return;
if ((currentFilter === "unlocked" && !ok) || (currentFilter === "locked" && ok)) return;
visible++;
const diff = activeAps - c.minAps;
const hi = c.system === "uct" ? 30 : 4;
const med = c.system === "uct" ? 10 : 1;
const tierClass = !ok ? "locked" : diff >= hi ? "high" : diff >= med ? "medium" : "borderline";
const tierLabel = !ok ? "🔒 Locked" : diff >= hi ? "🟢 High Chance" : diff >= med ? "🔵 Medium Chance" : "🟡 Competitive";
const typeLabels = { university: "University", tvet: "TVET College", online: "Online" };
const card = makeEl("div", "course-card " + tierClass);
const header = makeEl("div", "course-header");
header.append(makeEl("span", "", c.name), makeEl("span", "status-pill", tierLabel));
const meta = makeEl("div", "course-meta");
meta.append(
makeEl("span", "type-tag", typeLabels[c.category]),
document.createTextNode(c.institution + " • Min " + unit + ": " + c.minAps)
);
card.append(header, meta);
if (!ok) card.appendChild(makeEl("div", "reason", "Why: " + fails.join(" | ")));
res.appendChild(card);
});
if (visible === 0) res.appendChild(makeEl("div", "empty-state", "No courses match your search or filter."));
document.getElementById("match-count").textContent = unlockedCount;
document.getElementById("whatsapp-btn").onclick = () => {
const text = "🇿🇦 My NextStep SA Results\n• Standard APS: " + standardAps + "\n• Wits APS: " + witsAps + "\n• UCT FPS: " + uctFps + "\n• Pass Level: " + passType + "\n\nUnlocked (" + unlockedCount + "):\n" + (unlockedList.slice(0, 10).join("\n") || "None unlocked yet!");
window.open("wa.me" + encodeURIComponent(text), "_blank");
};
}document.querySelectorAll(".tab-btn").forEach(btn => {
btn.onclick = () => {
document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
btn.classList.add("active");
currentFilter = btn.dataset.filter;
calculateAndMatch();
};
});
document.getElementById("search-input").oninput = calculateAndMatch;
document.getElementById("type-filter").onchange = calculateAndMatch;
document.getElementById("add-sub-btn").onclick = () => {
if (userSubjects.length < 8) { userSubjects.push({ name: "History", mark: 65 }); saveState(); updateAll(); }
else alert("Maximum 8 subjects reached.");
};
document.getElementById("reset-btn").onclick = () => {
userSubjects = JSON.parse(JSON.stringify(defaultSubjects));
saveState();
updateAll();
};
const themeBtn = document.getElementById("theme-toggle");
if (localStorage.getItem("nextstep_dark") === "true") { document.body.classList.add("dark-mode"); themeBtn.textContent = "☀️ Light Mode"; }
themeBtn.onclick = () => {
document.body.classList.toggle("dark-mode");
const isDark = document.body.classList.contains("dark-mode");
localStorage.setItem("nextstep_dark", isDark);
themeBtn.textContent = isDark ? "☀️ Light Mode" : "🌙 Dark Mode";
};
function updateAll() { renderInputs(); calculateAndMatch(); }
updateAll();