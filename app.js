
var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var finePointer = window.matchMedia("(pointer: fine)").matches;

/* ================= projects ================= */
var PROJECTS = [
  {id:"memory", num:"01", cat:"aiml fullstack", catLabel:"AI / ML · Full-Stack",
   title:"Memory-Saathi", sub:"Cognitive Care Platform",
   blurb:"Patient and caregiver dashboards with 10 cognitive activities and spaced-repetition logic to support dementia care, powered by Gemini AI.",
   stack:["React","TypeScript","Express","Prisma","Gemini AI"],
   link:"https://github.com/aaryansingh1618/Memory-Saathi",
   art:"radial-gradient(420px 300px at 78% 12%,#ffb37a,transparent 60%),linear-gradient(150deg,#ff5c00,#8f2d00 58%,#1a0b00)",
   points:["<b>Two dashboards</b> — one for patients, one for caregivers, with authentication.",
           "<b>10 cognitive activities</b> including spaced-repetition logic designed for dementia care.",
           "<b>Gemini AI features</b> integrated into the care experience.",
           "<b>11 backend test files</b> covering the API.",
           "Built for a <b>Smart India Hackathon</b> problem statement."]},
  {id:"reva", num:"02", cat:"aiml", catLabel:"AI / ML",
   title:"Reva", sub:"Personal AI Assistant",
   blurb:"A voice-first, memory-first personal AI operating system with a modular architecture, built around a local LLM.",
   stack:["Python","Local LLM","Voice Systems","Memory Systems"],
   link:"https://github.com/aaryansingh1618/Reva",
   art:"radial-gradient(420px 300px at 20% 8%,#ffd9c2,transparent 55%),linear-gradient(160deg,#2b2b2b,#0d0d0d 55%,#572200)",
   points:["<b>Voice-first</b> interaction — talk to it instead of typing.",
           "<b>Memory-first</b> design, so context persists across conversations.",
           "<b>Local LLM</b> at the core, keeping the assistant personal and private.",
           "<b>Modular architecture</b> with 17 test files."]},
  {id:"hostel", num:"03", cat:"cv fullstack", catLabel:"Computer Vision · Full-Stack",
   title:"Hostel Attendance System", sub:"Face-Recognition Campus System",
   blurb:"Face-recognition attendance for the GBU hostel using OpenCV and ESP32-CAM modules, replacing manual attendance registers.",
   stack:["FastAPI","MySQL","OpenCV","ESP32-CAM"],
   link:null, privateNote:"Private campus system — code not public",
   art:"repeating-linear-gradient(0deg,rgba(255,255,255,.09) 0 1px,transparent 1px 26px),linear-gradient(145deg,#ff7a26,#a83a00 60%,#200d00)",
   points:["<b>Face-recognition attendance</b> powered by OpenCV and ESP32-CAM camera modules.",
           "Replaces <b>manual attendance registers</b> at the GBU hostel.",
           "<b>Admin/warden authentication</b> for staff access.",
           "<b>PDF and Excel report generation</b> for attendance records."]},
  {id:"contagion", num:"04", cat:"aiml", catLabel:"AI / ML · Jan 2026",
   title:"Contagion Alpha", sub:"GNN Trading Signal Model",
   blurb:"A graph neural network on S&P 500 data that generates automated trading signals, with a backtesting framework and Streamlit dashboard.",
   stack:["Python","PyTorch Geometric","Streamlit"],
   link:null,
   art:"radial-gradient(380px 280px at 82% 88%,#ff5c00,transparent 62%),linear-gradient(155deg,#1c1c1c,#050505 60%,#3d1800)",
   points:["<b>Graph neural network</b> modelling relationships across S&P 500 stocks.",
           "<b>Automated trading signals</b> generated from the model's output.",
           "<b>Backtesting framework</b> for honest strategy evaluation — Sharpe Ratio of 0.80 in backtesting.",
           "Results presented through an <b>interactive Streamlit dashboard</b>."]},
  {id:"hexera", num:"05", cat:"fullstack", catLabel:"Full-Stack · SIH 2025 · Team Lead",
   title:"Hexera / BinitRight", sub:"Waste-Management Platform",
   blurb:"Data-driven waste-management platform with automated scheduling and training modules for waste workers — built leading a Smart India Hackathon team.",
   stack:["Full-Stack Development","Team Lead","User Research"],
   link:null,
   art:"radial-gradient(400px 300px at 15% 90%,#ffc79b,transparent 58%),linear-gradient(150deg,#e04e00,#6e2400 58%,#140700)",
   points:["<b>Led a cross-functional team</b> at Smart India Hackathon (Sep–Oct 2025).",
           "<b>Automated scheduling</b> plus training modules for waste workers.",
           "<b>User research and operational data analysis</b> defined the product features.",
           "Presented the <b>working prototype</b> at the hackathon."]}
];


/* ================= product-interface previews (interface previews, not screenshots) ================= */
function waveBars(n, seed){
  var out = "";
  for (var i = 0; i < n; i++) {
    var h = 8 + Math.round(Math.abs(Math.sin(i * 1.7 + seed)) * 30 + (i % 5) * 2);
    out += '<i style="height:' + h + 'px"></i>';
  }
  return out;
}
function uiVisual(id){
  if (id === "memory") return '<div class="ui"><div class="ui-bar"><i></i><i></i><i></i><b>Memory-Saathi</b><span>Care dashboard</span></div><div class="ui-body">' +
    '<div class="ui-toggle"><span class="on">Patient</span><span>Caregiver</span></div>' +
    '<div class="ui-row"><div class="ui-card"><small>Today\'s activities</small><b>10 <em>cognitive</em> exercises</b><div class="ui-prog"><i style="width:62%"></i></div></div>' +
    '<div class="ui-card"><small>Recall queue</small><b>Spaced <em>repetition</em></b><div class="ui-prog"><i style="width:38%"></i></div></div></div>' +
    '<div class="ui-grid">' +
    '<div class="ui-tile"><i>◐</i>Memory match</div><div class="ui-tile"><i>✎</i>Word recall</div><div class="ui-tile"><i>◍</i>Pattern play</div>' +
    '<div class="ui-tile"><i>♪</i>Music memory</div><div class="ui-tile"><i>▦</i>Daily routine</div><div class="ui-tile"><i>✦</i>Gemini assist</div></div>' +
    '<div class="ui-list"><div class="ui-li">Caregiver check-in <span>shared progress view</span><span class="tag">Live</span></div></div>' +
    '<div class="ui-note">Interface preview · React + Express + Prisma</div></div></div>';
  if (id === "reva") return '<div class="ui"><div class="ui-bar"><i></i><i></i><i></i><b>Reva</b><span>Local LLM</span></div><div class="ui-body">' +
    '<div class="ui-orb"></div><div class="ui-wave">' + waveBars(26, 2) + '</div>' +
    '<div class="ui-bubble me">“Reva, what was I working on yesterday?”</div>' +
    '<div class="ui-bubble">You were tuning the memory module — I saved your notes from that session.</div>' +
    '<div class="ui-list"><div class="ui-li">Memory <span>context kept across chats</span><span class="tag">On-device</span></div>' +
    '<div class="ui-li">Voice <span>talk, don\'t type</span><span class="tag">First</span></div></div>' +
    '<div class="ui-note">Interface preview · voice-first, memory-first</div></div></div>';
  if (id === "hostel") return '<div class="ui"><div class="ui-bar"><i></i><i></i><i></i><b>Hostel Attendance</b><span>Warden admin</span></div><div class="ui-body">' +
    '<div class="ui-row"><div class="ui-card"><small>Check-in</small><b>Face <em>recognition</em></b></div>' +
    '<div class="ui-card"><small>Camera</small><b>ESP32-CAM <em>modules</em></b></div>' +
    '<div class="ui-card"><small>Access</small><b>Admin / <em>warden</em></b></div></div>' +
    '<div class="ui-bars"><i style="height:58%"></i><i style="height:74%"></i><i class="dim" style="height:40%"></i><i style="height:86%"></i><i style="height:68%"></i><i class="dim" style="height:46%"></i><i style="height:78%"></i></div>' +
    '<div class="ui-days"><span>MON</span><span>TUE</span><span>WED</span><span>THU</span><span>FRI</span><span>SAT</span><span>SUN</span></div>' +
    '<div class="ui-list"><div class="ui-li">Attendance report <span>export for records</span><span class="tag">PDF</span></div>' +
    '<div class="ui-li">Attendance report <span>export for records</span><span class="tag">Excel</span></div></div>' +
    '<div class="ui-note">Interface preview · no student data shown</div></div></div>';
  if (id === "contagion") return '<div class="ui"><div class="ui-bar"><i></i><i></i><i></i><b>Contagion Alpha</b><span>Streamlit</span></div><div class="ui-body">' +
    '<div class="ui-row"><div class="ui-card"><small>Model</small><b>GNN on <em>S&amp;P 500</em></b></div>' +
    '<div class="ui-card"><small>Backtest Sharpe</small><b><em>0.80</em></b></div>' +
    '<div class="ui-card"><small>Output</small><b>Trading <em>signals</em></b></div></div>' +
    '<svg class="ui-chart" viewBox="0 0 320 110" role="img" aria-label="Illustrative backtest curve">' +
    '<defs><linearGradient id="cg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff5c00" stop-opacity=".45"/><stop offset="1" stop-color="#ff5c00" stop-opacity="0"/></linearGradient></defs>' +
    '<g stroke="rgba(255,255,255,.08)"><path d="M0 28H320M0 56H320M0 84H320"/></g>' +
    '<path d="M0 92 L40 84 L80 88 L120 66 L160 72 L200 48 L240 54 L280 30 L320 22 L320 110 L0 110 Z" fill="url(#cg)"/>' +
    '<path d="M0 92 L40 84 L80 88 L120 66 L160 72 L200 48 L240 54 L280 30 L320 22" fill="none" stroke="#ff8a3d" stroke-width="2.5"/></svg>' +
    '<div class="ui-list"><div class="ui-li">Neighbour contagion <span>graph edges carry the signal</span><span class="tag">PyG</span></div></div>' +
    '<div class="ui-note">Interface preview · backtest, not live trading</div></div></div>';
  return '<div class="ui"><div class="ui-bar"><i></i><i></i><i></i><b>Hexera / BinitRight</b><span>SIH 2025</span></div><div class="ui-body">' +
    '<div class="ui-row"><div class="ui-card"><small>Scheduling</small><b>Automated <em>routes</em></b></div>' +
    '<div class="ui-card"><small>Workers</small><b>Training <em>modules</em></b></div></div>' +
    '<div class="ui-list">' +
    '<div class="ui-li">Collection schedule <span>planned from operational data</span><span class="tag">Auto</span></div>' +
    '<div class="ui-li">Worker training <span>guided learning modules</span><span class="tag">Learn</span></div>' +
    '<div class="ui-li">Prototype demo <span>presented at the hackathon</span><span class="tag">SIH</span></div></div>' +
    '<div class="ui-prog"><i style="width:74%"></i></div>' +
    '<div class="ui-note">Interface preview · team-lead project</div></div></div>';
}

/* ================= case studies (known facts only) ================= */
var CASES = {
  memory: {
    problem: "Dementia care needs daily cognitive practice and a way for caregivers to follow progress — most tools serve one side or the other, not both together. The project was built for a Smart India Hackathon problem statement in this space.",
    approach: "A full-stack build: React + TypeScript dashboards for patients and caregivers, an Express API with Prisma, and Gemini AI features woven into the care experience. Spaced-repetition logic schedules recall practice so activities repeat when they help most.",
    result: "A working platform with two role-based dashboards, authentication, 10 cognitive activities and Gemini-powered features — backed by 11 backend test files covering the API.",
    learnings: "Designing for two very different users at once: the patient needs calm, simple screens; the caregiver needs detail. Testing the backend early kept the two dashboards honest about the same data."
  },
  reva: {
    problem: "Most assistants forget you between conversations and live entirely in someone else's cloud. Reva explores the opposite: a personal assistant that remembers context and runs close to home.",
    approach: "A modular Python architecture built around a local LLM, with voice as the primary interface and a dedicated memory system so context persists across conversations. Modules stay separable so voice, memory and reasoning can evolve independently.",
    result: "A voice-first, memory-first personal AI operating system with a modular codebase and 17 test files — the foundation Aaryan keeps building on.",
    learnings: "Memory is a product decision before it is a technical one: what to keep, what to surface, and when. Modularity paid off every time a piece needed to change without breaking the rest."
  },
  hostel: {
    problem: "Manual attendance registers at the GBU hostel are slow and easy to get wrong. The goal was a system that marks attendance at the door and gives wardens records they can actually use.",
    approach: "OpenCV face recognition fed by ESP32-CAM camera modules, a FastAPI backend with MySQL storage, and admin/warden authentication so only staff can manage records. Reports export to PDF and Excel for official use.",
    result: "A working campus system that replaces manual registers with face-recognition check-in and generated attendance reports. The code stays private because it is a campus system.",
    learnings: "Hardware changes everything: camera placement, lighting and network reliability matter as much as the model. Privacy and access control have to be designed in from day one, not added later."
  },
  contagion: {
    problem: "Stocks do not move alone — trouble or momentum in one company spreads to connected companies. A model that treats each stock in isolation misses that contagion.",
    approach: "A graph neural network (PyTorch Geometric) over S&P 500 data, where companies are nodes and relationships are edges, generating automated trading signals. A backtesting framework evaluates the strategy honestly, and a Streamlit dashboard presents the results.",
    result: "A backtested signal model with a Sharpe Ratio of 0.80 in backtesting, explored through an interactive Streamlit dashboard. Backtest results, not live-trading claims.",
    learnings: "Evaluation discipline matters more than model novelty: a backtest you trust beats a chart that flatters. Graph structure is a strong prior — but only if the edges mean something real."
  },
  hexera: {
    problem: "Waste collection runs on habit rather than data: schedules are manual, and the workers doing the job get little structured training or support.",
    approach: "As Smart India Hackathon team lead, Aaryan ran user research and operational data analysis to define the features, then led a cross-functional team building a data-driven platform with automated scheduling and training modules for waste workers.",
    result: "A working prototype presented at Smart India Hackathon (Sep–Oct 2025), built and shipped under hackathon pressure by a team he led.",
    learnings: "Leading is a technical skill too: dividing work, deciding what to cut, and presenting a prototype clearly mattered as much as the code. Research first meant building the right thing."
  }
};
PROJECTS.forEach(function(p){ p.caseStudy = CASES[p.id]; });

var workList = document.getElementById("workList");
PROJECTS.forEach(function(p){
  var b = document.createElement("button");
  b.className = "work-row reveal";
  b.setAttribute("data-cat", p.cat);
  b.setAttribute("aria-label", "View details of " + p.title);
  b.innerHTML =
    '<span class="w-num">(' + p.num + ')</span>' +
    '<span class="w-main"><span class="w-title">' + p.title + '</span>' +
    '<span class="w-sub" style="display:block">' + p.sub + '</span>' +
    (p.privateNote ? '<span class="w-priv" style="display:block">Private campus system</span>' : '') +
    '</span>' +
    '<span class="w-cat">' + p.catLabel + '<br>' + p.stack.slice(0,3).join(" · ") + '</span>' +
    '<span class="w-arrow" aria-hidden="true">↗</span>';
  b.addEventListener("click", function(){ openModal(p); });
  b.addEventListener("mouseenter", function(){ showPreview(p); });
  b.addEventListener("mouseleave", hidePreview);
  b.addEventListener("focus", function(){ showPreview(p); });
  b.addEventListener("blur", hidePreview);
  workList.appendChild(b);
});

/* floating preview follows cursor (desktop) */
var preview = document.getElementById("preview");
var pvX = innerWidth/2, pvY = innerHeight/2, pvTX = pvX, pvTY = pvY, pvOn = false;
function showPreview(p){
  if (!finePointer) return;
  var pvA = document.getElementById("pvArt"); pvA.style.background = p.art; pvA.innerHTML = uiVisual(p.id);
  document.getElementById("pvBig").textContent = p.num;
  document.getElementById("pvTitle").textContent = p.title;
  document.getElementById("pvSub").textContent = p.sub + " — click to open";
  preview.classList.add("show"); pvOn = true;
}
function hidePreview(){ preview.classList.remove("show"); pvOn = false; }
if (finePointer) {
  document.addEventListener("mousemove", function(e){ pvTX = e.clientX; pvTY = e.clientY; }, {passive:true});
  (function pvLoop(){
    pvX += (pvTX - pvX) * 0.11; pvY += (pvTY - pvY) * 0.11;
    preview.style.left = pvX + "px"; preview.style.top = pvY + "px";
    requestAnimationFrame(pvLoop);
  })();
}

/* project filter */
document.querySelectorAll("[data-proj-filter]").forEach(function(chip){
  chip.addEventListener("click", function(){
    document.querySelectorAll("[data-proj-filter]").forEach(function(c){c.classList.remove("on");});
    chip.classList.add("on");
    var f = chip.getAttribute("data-proj-filter");
    document.querySelectorAll(".work-row").forEach(function(row){
      var show = f === "all" || row.getAttribute("data-cat").split(" ").indexOf(f) > -1;
      row.style.display = show ? "" : "none";
      if (show) row.classList.add("in");
    });
    hidePreview();
  });
});

/* ================= modal ================= */
var modalBg = document.getElementById("modalBg");
var lastFocus = null;
function trapTab(container, e){
  var focusables = container.querySelectorAll('a[href],button:not([disabled]),input,textarea,summary,[tabindex]:not([tabindex="-1"])');
  if (!focusables.length) return;
  var first = focusables[0], last = focusables[focusables.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
}
function openModal(p){
  lastFocus = document.activeElement;
  hidePreview();
  var c = p.caseStudy || {};
  document.getElementById("modalCard").innerHTML =
    '<div class="modal-art" style="background:' + p.art + '">' +
      '<span class="m-num">(' + p.num + ') — ' + p.catLabel + ' · interface preview</span>' +
      uiVisual(p.id) +
      '<button class="modal-close" id="modalClose" aria-label="Close project details">✕</button>' +
    '</div>' +
    '<div class="modal-body">' +
      '<h3 id="modalTitle">' + p.title + '</h3><div class="sub">' + p.sub + '</div>' +
      '<p>' + p.blurb + '</p>' +
      '<div class="case">' +
        '<div class="case-sec"><h4>The problem</h4><p>' + c.problem + '</p></div>' +
        '<div class="case-sec"><h4>Approach &amp; architecture</h4><p>' + c.approach + '</p></div>' +
        '<div class="case-sec"><h4>What was built</h4><ul>' + p.points.map(function(x){return "<li>"+x+"</li>";}).join("") + '</ul></div>' +
        '<div class="case-sec"><h4>Result &amp; proof</h4><p>' + c.result + '</p></div>' +
        '<div class="case-sec"><h4>What I learned</h4><p>' + c.learnings + '</p></div>' +
      '</div>' +
      '<div class="stack">' + p.stack.map(function(x){return "<span>"+x+"</span>";}).join("") + '</div>' +
      '<div class="cta-row">' +
        (p.link ? '<a class="btn primary" href="' + p.link + '" target="_blank" rel="noopener">View on GitHub ↗</a>' : '') +
        (p.privateNote ? '<span class="priv-note">🔒 ' + p.privateNote + '</span>' : '') +
      '</div>' +
    '</div>';
  modalBg.classList.add("open");
  document.body.style.overflow = "hidden";
  document.getElementById("modalCard").scrollTop = 0;
  document.getElementById("modalClose").addEventListener("click", closeModal);
  document.getElementById("modalClose").focus();
}
function closeModal(){
  if (!modalBg.classList.contains("open")) return;
  modalBg.classList.remove("open"); document.body.style.overflow = "";
  if (lastFocus && lastFocus.focus) lastFocus.focus();
}
modalBg.addEventListener("click", function(e){ if (e.target === modalBg) closeModal(); });
modalBg.addEventListener("keydown", function(e){ if (e.key === "Tab") trapTab(modalBg, e); });
document.addEventListener("keydown", function(e){ if (e.key === "Escape") closeModal(); });

/* ================= marquee ================= */
var words = ["AI / ML","PyTorch","React","FastAPI","LLMs","RAG","Computer Vision","Full-Stack","Smart India Hackathon"];
var half = words.map(function(w){ return "<span>" + w + " <i>✦</i></span>"; }).join("");
document.getElementById("marqueeTrack").innerHTML = half + half;

/* ================= skills filter + search ================= */
var skillFilter = "all";
function applySkills(){
  var q = document.getElementById("skillSearch").value.trim().toLowerCase();
  var anyVisible = false;
  document.querySelectorAll(".skill-group").forEach(function(g){
    var groupOk = skillFilter === "all" || g.getAttribute("data-group") === skillFilter;
    var match = false;
    g.querySelectorAll(".pill").forEach(function(pill){
      var hit = !q || pill.textContent.toLowerCase().indexOf(q) > -1;
      pill.style.display = hit ? "" : "none";
      if (hit) match = true;
    });
    var show = groupOk && match;
    g.style.display = show ? "" : "none";
    if (show) { anyVisible = true; g.classList.add("in"); }
  });
  document.getElementById("skillEmpty").style.display = anyVisible ? "none" : "block";
}
document.querySelectorAll("[data-skill-filter]").forEach(function(chip){
  chip.addEventListener("click", function(){
    document.querySelectorAll("[data-skill-filter]").forEach(function(c){c.classList.remove("on");});
    chip.classList.add("on");
    skillFilter = chip.getAttribute("data-skill-filter");
    applySkills();
  });
});
document.getElementById("skillSearch").addEventListener("input", applySkills);

/* ================= reveal, counters, nav ================= */
var io = new IntersectionObserver(function(entries){
  entries.forEach(function(e){
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  });
}, {threshold: .1});
document.querySelectorAll(".reveal").forEach(function(el){ io.observe(el); });

var counted = false;
function runCounters(){
  if (counted) return; counted = true;
  document.querySelectorAll("[data-count]").forEach(function(el){
    var target = parseInt(el.getAttribute("data-count"), 10), start = null;
    if (reduced) { el.textContent = target; return; }
    function step(ts){
      if (!start) start = ts;
      var p = Math.min((ts - start) / 1100, 1);
      el.textContent = Math.round(target * p);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });
}
new IntersectionObserver(function(es){ es.forEach(function(e){ if (e.isIntersecting) runCounters(); }); })
  .observe(document.querySelector(".stats"));

var navMap = {};
document.querySelectorAll(".nav-links a").forEach(function(a){ navMap[a.getAttribute("href").slice(1)] = a; });
var secIO = new IntersectionObserver(function(entries){
  entries.forEach(function(e){
    if (e.isIntersecting) {
      document.querySelectorAll(".nav-links a").forEach(function(a){ a.classList.remove("active"); });
      if (navMap[e.target.id]) navMap[e.target.id].classList.add("active");
    }
  });
}, {rootMargin: "-40% 0px -55% 0px"});
["work","playground","about","skills","github","journey","notes","resume","contact"].forEach(function(id){
  var s = document.getElementById(id); if (s) secIO.observe(s);
});

/* menu */
var menuBtn = document.getElementById("menuBtn"), navLinks = document.getElementById("navLinks");
menuBtn.addEventListener("click", function(){
  var open = navLinks.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
  menuBtn.textContent = open ? "✕" : "☰";
});
navLinks.querySelectorAll("a").forEach(function(a){
  a.addEventListener("click", function(){ navLinks.classList.remove("open"); menuBtn.textContent = "☰"; });
});

/* magnetic hover (desktop) */
if (finePointer && !reduced) {
  document.querySelectorAll(".magnetic").forEach(function(el){
    el.addEventListener("mousemove", function(e){
      var r = el.getBoundingClientRect();
      var x = e.clientX - r.left - r.width/2, y = e.clientY - r.top - r.height/2;
      el.style.transform = "translate(" + x*0.22 + "px," + y*0.3 + "px)";
    });
    el.addEventListener("mouseleave", function(){ el.style.transform = ""; });
  });
}

/* back to top */
var toTop = document.getElementById("toTop");
window.addEventListener("scroll", function(){
  toTop.classList.toggle("show", window.scrollY > 700);
}, {passive: true});
toTop.addEventListener("click", function(){ window.scrollTo({top: 0, behavior: reduced ? "auto" : "smooth"}); });

/* contact form: validation + honest mailto / copy */
function formValues(){
  return {
    name: document.getElementById("fName").value.trim(),
    email: document.getElementById("fEmail").value.trim(),
    subject: document.getElementById("fSubject").value.trim(),
    msg: document.getElementById("fMsg").value.trim()
  };
}
function validateForm(){
  var v = formValues(), ok = true;
  function check(id, valid){ document.getElementById(id).classList.toggle("show", !valid); if (!valid) ok = false; }
  check("errName", v.name.length > 0);
  check("errEmail", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email));
  check("errSubject", v.subject.length > 0);
  check("errMsg", v.msg.length >= 10);
  return ok ? v : null;
}
function composedMessage(v){
  return "Subject: " + v.subject + "\n\n" + v.msg + "\n\n— " + v.name + " (" + v.email + ")";
}
document.getElementById("contactForm").addEventListener("submit", function(e){
  e.preventDefault();
  var v = validateForm();
  var status = document.getElementById("formStatus");
  if (!v) { status.textContent = "A few fields need attention above."; return; }
  status.textContent = "Opening your email app with the message ready to send…";
  var mailLink = document.createElement("a");
  mailLink.href = "mailto:aarya.thakur.up@gmail.com?subject=" +
    encodeURIComponent(v.subject) + "&body=" +
    encodeURIComponent(v.msg + "\n\n— " + v.name + " (" + v.email + ")");
  document.body.appendChild(mailLink); mailLink.click(); document.body.removeChild(mailLink);
});
document.getElementById("copyMsgBtn").addEventListener("click", function(){
  var v = validateForm();
  var status = document.getElementById("formStatus");
  if (!v) { status.textContent = "Fill the form first, then copy."; return; }
  var text = composedMessage(v);
  function done(){ status.textContent = "Copied — paste it into any email or message app."; }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(done, function(){ fallbackCopy(text); done(); });
  } else { fallbackCopy(text); done(); }
});
function fallbackCopy(text){
  var ta = document.createElement("textarea");
  ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
  document.body.appendChild(ta); ta.select();
  try { document.execCommand("copy"); } catch (err) {}
  document.body.removeChild(ta);
}
["fName","fEmail","fSubject","fMsg"].forEach(function(id){
  document.getElementById(id).addEventListener("input", function(){
    document.getElementById("formStatus").textContent = "";
  });
});

document.getElementById("year").textContent = new Date().getFullYear();


/* ================= skill -> project proof ================= */
var SKILL_PROJECTS = {
  "python": ["reva","contagion"],
  "javascript": ["memory"],
  "typescript": ["memory"],
  "sql": ["hostel"],
  "react": ["memory"],
  "express": ["memory"],
  "fastapi": ["hostel"],
  "streamlit": ["contagion"],
  "opencv": ["hostel"],
  "pytorch": ["contagion"],
  "pytorch geometric (gnns)": ["contagion"],
  "large language models": ["reva","memory"],
  "gemini ai": ["memory"],
  "machine learning": ["contagion","memory"],
  "mysql": ["hostel"],
  "prisma": ["memory"],
  "git": ["memory","reva"],
  "github": ["memory","reva"]
};
var skillBanner = document.getElementById("skillBanner");
function clearSkillFilter(scroll){
  document.querySelectorAll("#skillGrid .pill.active").forEach(function(x){ x.classList.remove("active"); });
  skillBanner.hidden = true;
  document.getElementById("workEmpty").style.display = "none";
  document.querySelectorAll("[data-proj-filter]").forEach(function(c){
    c.classList.toggle("on", c.getAttribute("data-proj-filter") === "all");
  });
  document.querySelectorAll(".work-row").forEach(function(row, i){
    row.style.display = ""; row.classList.add("in"); row.classList.remove("dimmed");
  });
  if (scroll) document.getElementById("work").scrollIntoView({behavior: reduced ? "auto" : "smooth"});
}
function applySkillToProjects(skillName){
  var ids = SKILL_PROJECTS[skillName.toLowerCase()] || [];
  var titles = PROJECTS.filter(function(x){ return ids.indexOf(x.id) > -1; })
                       .map(function(x){ return x.title; });
  document.querySelectorAll("[data-proj-filter]").forEach(function(c){ c.classList.remove("on"); });
  var shown = 0;
  document.querySelectorAll(".work-row").forEach(function(row, i){
    var match = ids.indexOf(PROJECTS[i].id) > -1;
    row.style.display = match ? "" : "none";
    if (match) { row.classList.add("in"); shown++; }
  });
  document.getElementById("workEmpty").style.display = shown ? "none" : "block";
  document.getElementById("skillBannerText").textContent = shown
    ? "Projects that use " + skillName + ": " + titles.join(" · ")
    : "No listed project uses " + skillName + " yet — it is part of the toolkit, not yet a shipped project.";
  skillBanner.hidden = false;
  hidePreview();
  document.getElementById("work").scrollIntoView({behavior: reduced ? "auto" : "smooth"});
}
document.getElementById("skillReset").addEventListener("click", function(){ clearSkillFilter(false); });
/* turn skill pills into buttons */
document.querySelectorAll("#skillGrid .pill").forEach(function(span){
  var btn = document.createElement("button");
  btn.type = "button";
  btn.className = "pill";
  btn.textContent = span.textContent;
  btn.title = "Show projects using " + span.textContent;
  btn.setAttribute("aria-label", "Show projects using " + span.textContent);
  btn.addEventListener("click", function(){
    var wasActive = btn.classList.contains("active");
    document.querySelectorAll("#skillGrid .pill.active").forEach(function(x){ x.classList.remove("active"); });
    if (wasActive) { clearSkillFilter(true); return; }
    btn.classList.add("active");
    applySkillToProjects(btn.textContent.trim());
  });
  span.parentNode.replaceChild(btn, span);
});
/* category chips clear any skill filter */
document.querySelectorAll("[data-proj-filter]").forEach(function(chip){
  chip.addEventListener("click", function(){
    skillBanner.hidden = true;
    document.getElementById("workEmpty").style.display = "none";
    document.querySelectorAll("#skillGrid .pill.active").forEach(function(x){ x.classList.remove("active"); });
  });
});

/* ================= playground tabs ================= */
var pgTabs = Array.prototype.slice.call(document.querySelectorAll("[data-pg]"));
pgTabs.forEach(function(tab, idx){
  tab.setAttribute("aria-controls", "pg-" + tab.getAttribute("data-pg"));
  tab.tabIndex = tab.classList.contains("on") ? 0 : -1;
  var panel = document.getElementById("pg-" + tab.getAttribute("data-pg"));
  if (panel) { panel.setAttribute("role", "tabpanel"); panel.setAttribute("aria-label", tab.textContent.trim()); }
  tab.addEventListener("keydown", function(e){
    var next = null;
    if (e.key === "ArrowRight") next = pgTabs[(idx + 1) % pgTabs.length];
    else if (e.key === "ArrowLeft") next = pgTabs[(idx - 1 + pgTabs.length) % pgTabs.length];
    else if (e.key === "Home") next = pgTabs[0];
    else if (e.key === "End") next = pgTabs[pgTabs.length - 1];
    if (next) { e.preventDefault(); next.focus(); next.click(); }
  });
});
document.querySelectorAll("[data-pg]").forEach(function(tab){
  tab.addEventListener("click", function(){
    document.querySelectorAll("[data-pg]").forEach(function(t){
      t.classList.remove("on"); t.setAttribute("aria-selected", "false"); t.tabIndex = -1;
    });
    tab.classList.add("on"); tab.setAttribute("aria-selected", "true"); tab.tabIndex = 0;
    document.querySelectorAll(".pg-panel").forEach(function(panel){ panel.classList.remove("on"); });
    document.getElementById("pg-" + tab.getAttribute("data-pg")).classList.add("on");
    if (tab.getAttribute("data-pg") === "gnn") drawGNN();
  });
});

/* ---- RAG demo ---- */
var RAG_FACTS = [
  {keys:["memory","saathi","dementia","cognitive","caregiver","patient","gemini","hackathon problem"],
   q:"What is Memory-Saathi?",
   a:"Memory-Saathi is a cognitive-care platform for dementia support: patient and caregiver dashboards, 10 cognitive activities with spaced-repetition logic, authentication, and Gemini AI features. It was built for a Smart India Hackathon problem statement and has 11 backend test files.",
   src:["Memory-Saathi","React · Express · Prisma","Gemini AI"]},
  {keys:["reva","voice","assistant","local llm","memory-first","personal ai"],
   q:"What is Reva?",
   a:"Reva is Aaryan's voice-first, memory-first personal AI operating system, built around a local LLM with a modular Python architecture and 17 test files. You talk to it instead of typing, and context persists across conversations.",
   src:["Reva","Python","Local LLM"]},
  {keys:["hostel","attendance","face","opencv","esp32","warden","campus"],
   q:"How does the hostel attendance system work?",
   a:"It uses OpenCV face recognition fed by ESP32-CAM camera modules, a FastAPI backend with MySQL, and admin/warden authentication. Attendance reports export to PDF and Excel. The code is private because it is a campus system.",
   src:["Hostel Attendance System","FastAPI · MySQL","OpenCV · ESP32-CAM"]},
  {keys:["contagion","gnn","graph","trading","stock","sharpe","pytorch","s&p","signal"],
   q:"What did he build with PyTorch?",
   a:"Contagion Alpha — a graph neural network (PyTorch Geometric) on S&P 500 data that generates automated trading signals, evaluated with a backtesting framework (Sharpe Ratio 0.80 in backtesting) and presented in a Streamlit dashboard.",
   src:["Contagion Alpha","PyTorch Geometric","Streamlit"]},
  {keys:["hexera","binitright","waste","sih","smart india","team lead","leadership"],
   q:"Has he led a team?",
   a:"Yes — he led a cross-functional Smart India Hackathon team (Sep–Oct 2025) building Hexera / BinitRight, a data-driven waste-management platform with automated scheduling and training modules for waste workers, and presented the working prototype.",
   src:["Hexera / BinitRight","Smart India Hackathon"]},
  {keys:["skill","stack","language","framework","react","python","fastapi","toolkit"],
   q:"What is his core stack?",
   a:"Python, PyTorch, React and FastAPI at the core, plus TypeScript, Express, Prisma, MySQL, OpenCV and Streamlit — applied across LLMs, RAG, applied ML and computer vision projects.",
   src:["Skills","Python · PyTorch","React · FastAPI"]},
  {keys:["education","university","degree","college","gbu","study","student","graduate"],
   q:"Where does he study?",
   a:"Aaryan is a B.Tech Computer Science student at Gautam Buddha University, Greater Noida (2024–2028), with coursework including Data Structures & Algorithms, DBMS, Machine Learning, Web Development and OOP.",
   src:["Education","Gautam Buddha University"]},
  {keys:["contact","email","reach","hire","internship","opportunit","linkedin","github"],
   q:"How do I contact him?",
   a:"Email aarya.thakur.up@gmail.com, or find him on GitHub (github.com/aaryansingh1618) and LinkedIn. He is open to AI/ML opportunities, internships and hackathon teams — the contact form at the bottom of this page composes the email for you.",
   src:["Contact","GitHub","LinkedIn"]}
];
var ragQs = document.getElementById("ragQs");
RAG_FACTS.slice(0, 6).forEach(function(f){
  var b = document.createElement("button");
  b.type = "button"; b.className = "pg-q"; b.textContent = f.q;
  b.addEventListener("click", function(){ answerRAG(f.q, f); markRagQ(b); });
  ragQs.appendChild(b);
});
function markRagQ(active){
  ragQs.querySelectorAll(".pg-q").forEach(function(x){ x.classList.toggle("on", x === active); });
}
function answerRAG(question, fact){
  var out = document.getElementById("ragOut");
  out.innerHTML = '<div class="q">' + question.replace(/</g, "&lt;") + '</div>' +
    '<p class="a">' + fact.a + '</p>' +
    '<div class="rag-src"><small>Retrieved from</small>' +
    fact.src.map(function(x){ return '<span class="src-chip">' + x + '</span>'; }).join("") + '</div>';
}
document.getElementById("ragForm").addEventListener("submit", function(e){
  e.preventDefault();
  var input = document.getElementById("ragInput");
  var q = input.value.trim();
  if (!q) return;
  var lower = q.toLowerCase(), best = null, bestScore = 0;
  RAG_FACTS.forEach(function(f){
    var score = 0;
    f.keys.forEach(function(k){ if (lower.indexOf(k) > -1) score += k.length; });
    if (score > bestScore) { bestScore = score; best = f; }
  });
  markRagQ(null);
  if (best) { answerRAG(q, best); }
  else {
    document.getElementById("ragOut").innerHTML =
      '<div class="q">' + q.replace(/</g, "&lt;") + '</div>' +
      '<p class="a">Nothing in the retrieved facts matches that yet. This demo only knows what is on this page — try asking about Memory-Saathi, Reva, the attendance system, Contagion Alpha, skills, education or contact.</p>' +
      '<div class="rag-src"><small>Retrieved from</small><span class="src-chip">No matching source</span></div>';
  }
  input.value = "";
});

/* ---- GNN graph demo ---- */
var GNN_NODES = [
  {name:"Tech", x:.50, y:.16, r:26, sig:"+0.72"},
  {name:"Banks", x:.20, y:.34, r:22, sig:"+0.41"},
  {name:"Energy", x:.82, y:.36, r:21, sig:"−0.18"},
  {name:"Health", x:.34, y:.58, r:20, sig:"+0.55"},
  {name:"Retail", x:.66, y:.60, r:20, sig:"+0.23"},
  {name:"Autos", x:.16, y:.78, r:17, sig:"−0.34"},
  {name:"Pharma", x:.48, y:.84, r:18, sig:"+0.61"},
  {name:"Media", x:.84, y:.80, r:16, sig:"+0.09"}
];
var GNN_EDGES = [[0,1],[0,2],[0,3],[0,4],[1,3],[1,5],[2,4],[2,7],[3,6],[4,6],[4,7],[5,6],[3,4],[0,7]];
var gnnSel = 0;
function gnnNeighbours(i){
  var out = [];
  GNN_EDGES.forEach(function(e){
    if (e[0] === i) out.push(e[1]);
    if (e[1] === i) out.push(e[0]);
  });
  return out;
}
function drawGNN(){
  var canvas = document.getElementById("gnnCanvas");
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext("2d");
  var W = canvas.width, H = canvas.height;
  ctx.clearRect(0, 0, W, H);
  var nb = gnnNeighbours(gnnSel);
  GNN_EDGES.forEach(function(e){
    var a = GNN_NODES[e[0]], b = GNN_NODES[e[1]];
    var hot = e[0] === gnnSel || e[1] === gnnSel;
    ctx.strokeStyle = hot ? "rgba(255,92,0,.9)" : "rgba(245,242,236,.16)";
    ctx.lineWidth = hot ? 2.6 : 1.2;
    ctx.beginPath(); ctx.moveTo(a.x*W, a.y*H); ctx.lineTo(b.x*W, b.y*H); ctx.stroke();
  });
  GNN_NODES.forEach(function(n, i){
    var x = n.x*W, y = n.y*H;
    var isSel = i === gnnSel, isNb = nb.indexOf(i) > -1;
    ctx.beginPath(); ctx.arc(x, y, n.r, 0, 6.284);
    ctx.fillStyle = isSel ? "#ff5c00" : isNb ? "rgba(255,92,0,.35)" : "#1c1c1f";
    ctx.fill();
    ctx.strokeStyle = isSel || isNb ? "#ff8a3d" : "rgba(245,242,236,.35)";
    ctx.lineWidth = isSel ? 3 : 1.4; ctx.stroke();
    ctx.fillStyle = isSel ? "#140700" : "#f5f2ec";
    ctx.font = "700 13px Manrope, sans-serif";
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(n.name, x, y);
  });
  var sel = GNN_NODES[gnnSel];
  document.getElementById("gnnInfo").innerHTML =
    "<h4>" + sel.name + " sector</h4>" +
    '<div class="sig">' + sel.sig + "</div>" +
    "<p>Demo signal for this node. Its " + nb.length + " neighbours — " +
    nb.map(function(i){ return GNN_NODES[i].name; }).join(", ") +
    " — feed into it through the graph edges, which is how contagion spreads in the model.</p>" +
    "<p>Tap another node to explore. Illustrative values only; Contagion Alpha's real result is its 0.80 backtest Sharpe.</p>";
}
(function(){
  var canvas = document.getElementById("gnnCanvas");
  function pick(e){
    var rect = canvas.getBoundingClientRect();
    var cx = (e.touches ? e.touches[0].clientX : e.clientX);
    var cy = (e.touches ? e.touches[0].clientY : e.clientY);
    var x = (cx - rect.left) / rect.width, y = (cy - rect.top) / rect.height;
    var best = -1, bestD = 1e9;
    GNN_NODES.forEach(function(n, i){
      var d = Math.pow(n.x - x, 2) + Math.pow(n.y - y, 2);
      if (d < bestD) { bestD = d; best = i; }
    });
    if (best > -1 && bestD < 0.03) { gnnSel = best; drawGNN(); }
  }
  canvas.addEventListener("click", pick);
  canvas.addEventListener("touchstart", pick, {passive: true});
  if (finePointer) canvas.addEventListener("mousemove", pick);
  drawGNN();
})();

/* ---- Reva voice waveform demo ---- */
var VOICE_CMDS = [
  {cmd:"“Reva, what was I working on yesterday?”",
   reply:"<b>Reva:</b> You were tuning my memory module — I kept your notes from that session, so we can pick up right there."},
  {cmd:"“Reva, remind me about the hackathon demo.”",
   reply:"<b>Reva:</b> Saved to memory. I will surface it when you start your next session."},
  {cmd:"“Reva, summarise my project notes.”",
   reply:"<b>Reva:</b> Three active threads: Memory-Saathi dashboards, the attendance reports, and Contagion Alpha backtests."}
];
var voiceBarsEl = document.getElementById("voiceBars");
var voiceBarCount = 42, voiceTimer = null, voicePhase = 0;
for (var vb = 0; vb < voiceBarCount; vb++) voiceBarsEl.appendChild(document.createElement("i"));
function setVoiceBars(active){
  var bars = voiceBarsEl.children;
  for (var i = 0; i < bars.length; i++) {
    var env = Math.sin((i / bars.length) * Math.PI);
    var h = active
      ? 14 + Math.abs(Math.sin(i * 0.85 + voicePhase)) * 78 * env + Math.random() * 10
      : 12 + env * 16;
    bars[i].style.height = Math.round(h) + "px";
  }
}
setVoiceBars(false);
function playVoice(replyHtml){
  var text = document.getElementById("voiceText");
  text.innerHTML = "<b>Listening…</b>";
  if (voiceTimer) clearInterval(voiceTimer);
  if (reduced) { setVoiceBars(true); text.innerHTML = replyHtml; return; }
  var ticks = 0;
  voiceTimer = setInterval(function(){
    voicePhase += 0.55; ticks++;
    setVoiceBars(true);
    if (ticks === 7) text.innerHTML = replyHtml;
    if (ticks > 26) { clearInterval(voiceTimer); voiceTimer = null; setVoiceBars(false); }
  }, 90);
}
var voiceCmdsEl = document.getElementById("voiceCmds");
VOICE_CMDS.forEach(function(c){
  var b = document.createElement("button");
  b.type = "button"; b.className = "pg-q"; b.textContent = c.cmd;
  b.addEventListener("click", function(){
    voiceCmdsEl.querySelectorAll(".pg-q").forEach(function(x){ x.classList.toggle("on", x === b); });
    playVoice(c.reply);
  });
  voiceCmdsEl.appendChild(b);
});


/* ================= GitHub live (public API, graceful fallback) ================= */
(function(){
  var grid = document.getElementById("ghGrid");
  var status = document.getElementById("ghStatusText");
  if (!grid || !status) return;
  var started = false;
  function esc(x){
    return String(x == null ? "" : x).replace(/[&<>"']/g, function(c){
      return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];
    });
  }
  function fmtDate(iso){
    var d = new Date(iso);
    if (isNaN(d.getTime())) return "";
    return d.toLocaleDateString("en-IN", {day:"numeric", month:"short", year:"numeric"});
  }
  function fallback(reason){
    status.textContent = "GitHub data could not be loaded right now.";
    grid.innerHTML =
      '<div class="gh-fallback" style="grid-column:1/-1">' +
      "<h3>See the code on GitHub</h3>" +
      "<p>" + esc(reason) + " Nothing here is guessed or cached — open the profile for the current public repositories, including Memory-Saathi and Reva.</p>" +
      '<div class="cta-row"><a class="btn primary" href="https://github.com/aaryansingh1618" target="_blank" rel="noopener">Open GitHub profile ↗</a>' +
      '<a class="btn" href="https://github.com/aaryansingh1618/Memory-Saathi" target="_blank" rel="noopener">Memory-Saathi ↗</a>' +
      '<a class="btn" href="https://github.com/aaryansingh1618/Reva" target="_blank" rel="noopener">Reva ↗</a></div></div>';
  }
  function render(repos){
    if (!repos.length) { fallback("GitHub returned no public repositories."); return; }
    status.textContent = repos.length + " public " + (repos.length === 1 ? "repository" : "repositories") + " · live from the GitHub API";
    grid.innerHTML = repos.map(function(r){
      return '<article class="gh-card">' +
        '<h3><a href="' + esc(r.html_url) + '" target="_blank" rel="noopener">' + esc(r.name) + " ↗</a></h3>" +
        "<p>" + esc(r.description || "No description on GitHub yet.") + "</p>" +
        '<div class="gh-meta">' +
          (r.language ? '<span class="gh-lang"><i></i>' + esc(r.language) + "</span>" : "") +
          "<span>★ " + esc(r.stargazers_count) + "</span>" +
          "<span>⑂ " + esc(r.forks_count) + "</span>" +
          (r.fork ? "<span>Fork</span>" : "") +
          "<span>Updated " + esc(fmtDate(r.updated_at)) + "</span>" +
        "</div></article>";
    }).join("");
  }
  function load(){
    if (started) return; started = true;
    if (!window.fetch) { fallback("This browser cannot fetch live GitHub data."); return; }
    var controller = window.AbortController ? new AbortController() : null;
    var timer = controller ? setTimeout(function(){ controller.abort(); }, 9000) : null;
    fetch("https://api.github.com/users/aaryansingh1618/repos?sort=updated&per_page=100&type=owner", {
      headers: {"Accept": "application/vnd.github+json"},
      signal: controller ? controller.signal : undefined
    }).then(function(res){
      if (timer) clearTimeout(timer);
      if (res.status === 403 || res.status === 429) throw new Error("rate-limit");
      if (!res.ok) throw new Error("http-" + res.status);
      return res.json();
    }).then(function(data){
      if (!Array.isArray(data)) throw new Error("bad-data");
      render(data.filter(function(r){ return r && !r.private; }));
    }).catch(function(err){
      if (timer) clearTimeout(timer);
      fallback(err && err.message === "rate-limit"
        ? "GitHub's public API rate limit was hit for this connection."
        : "The live GitHub request failed or timed out.");
    });
  }
  var section = document.getElementById("github");
  if ("IntersectionObserver" in window && section) {
    var ghIO = new IntersectionObserver(function(entries){
      entries.forEach(function(e){ if (e.isIntersecting) { load(); ghIO.disconnect(); } });
    }, {rootMargin: "700px 0px"});
    ghIO.observe(section);
  } else { load(); }
})();

/* ================= resume overlay ================= */
(function(){
  var overlay = document.getElementById("resumeOverlay");
  var openBtn = document.getElementById("openResumeBtn");
  var closeBtn = document.getElementById("closeResumeBtn");
  var downloadBtn = document.getElementById("downloadResumeBtn");
  if (!overlay || !openBtn) return;
  var returnFocus = null;
  function openResume(){
    returnFocus = document.activeElement;
    overlay.hidden = false;
    overlay.classList.add("open");
    document.body.style.overflow = "hidden";
    overlay.scrollTop = 0;
    closeBtn.focus();
  }
  function closeResume(){
    overlay.classList.remove("open");
    overlay.hidden = true;
    document.body.style.overflow = "";
    if (returnFocus && returnFocus.focus) returnFocus.focus();
  }
  openBtn.addEventListener("click", openResume);
  closeBtn.addEventListener("click", closeResume);
  overlay.addEventListener("click", function(e){ if (e.target === overlay) closeResume(); });
  overlay.addEventListener("keydown", function(e){
    if (e.key === "Escape") closeResume();
    if (e.key === "Tab" && typeof trapTab === "function") trapTab(overlay, e);
  });
  downloadBtn.addEventListener("click", function(){
    var sheet = document.getElementById("resumeSheet");
    var doc = "<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\">" +
      "<title>Aaryan Singh — Resume</title><style>" +
      "body{font-family:Arial,Helvetica,sans-serif;color:#171512;margin:28px auto;max-width:760px;padding:0 22px;font-size:12px;line-height:1.42}" +
      "h2{font-size:32px;text-transform:uppercase;margin:0;letter-spacing:.01em}" +
      ".r-role{color:#c2410c;font-weight:800;font-size:13.5px;margin:5px 0}" +
      ".r-contact{color:#4c463d;font-size:11px;border-bottom:2.5px solid #171512;padding-bottom:9px;overflow-wrap:anywhere}" +
      ".r-contact a{color:#171512}h3{font-size:10.5px;letter-spacing:.18em;text-transform:uppercase;color:#c2410c;margin:13px 0 5px}" +
      "p{margin:0;color:#33302a}.r-proj{margin:5px 0}" +
      ".r-item{margin-top:7px}.r-item-head{display:flex;justify-content:space-between;gap:14px;flex-wrap:wrap}" +
      ".r-when{color:#6d665b;font-weight:700;font-size:11px}.r-skills p{margin:2px 0}" +
      "@media print{body{margin:0;max-width:none;padding:0;font-size:10.5pt;line-height:1.38}h2{font-size:26pt}h3{margin:10px 0 4px}@page{size:A4 portrait;margin:11mm 12mm}}" +
      "</style></head><body>" + sheet.innerHTML + "</body></html>";
    var blob = new Blob([doc], {type: "text/html"});
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url; a.download = "Aaryan-Singh-Resume.html";
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(function(){ URL.revokeObjectURL(url); }, 4000);
  });
})();

/* ================= 3D chrome torus knot (deferred so content loads first) ================= */
var threeRequested = false;
function loadThree(cb){
  if (typeof THREE !== "undefined") { cb(); return; }
  if (threeRequested) return;
  threeRequested = true;
  var sc = document.createElement("script");
  sc.src = "https://cdnjs.cloudflare.com/ajax/libs/three.js/0.160.0/three.min.js";
  sc.onload = cb;
  sc.onerror = cb;
  document.body.appendChild(sc);
}
function initGL(){
  var canvas = document.getElementById("gl");
  var fallback = document.getElementById("glFallback");
  function useFallback(){ canvas.style.display = "none"; fallback.style.display = "block"; }
  if (typeof THREE === "undefined") { useFallback(); return; }
  var renderer;
  try {
    renderer = new THREE.WebGLRenderer({canvas: canvas, alpha: true, antialias: true});
  } catch (err) { useFallback(); return; }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  if (THREE.SRGBColorSpace) renderer.outputColorSpace = THREE.SRGBColorSpace;

  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(42, 1, 0.1, 60);
  camera.position.set(0, 0, 9.5);

  /* environment for chrome reflections */
  try {
    var pmrem = new THREE.PMREMGenerator(renderer);
    if (THREE.RoomEnvironment) {
      scene.environment = pmrem.fromScene(new THREE.RoomEnvironment(), 0.04).texture;
    }
  } catch (err) { /* lights alone still render */ }

  var group = new THREE.Group();
  scene.add(group);

  var chrome = new THREE.MeshStandardMaterial({
    color: 0xf2f2f2, metalness: 1.0, roughness: 0.13, envMapIntensity: 1.25
  });
  var knot = new THREE.Mesh(new THREE.TorusKnotGeometry(1.55, 0.5, 200, 32), chrome);
  group.add(knot);

  var ringMat = new THREE.MeshStandardMaterial({
    color: 0xff5c00, metalness: 0.85, roughness: 0.28,
    emissive: 0xff4400, emissiveIntensity: 0.55, envMapIntensity: 1.0
  });
  var ring = new THREE.Mesh(new THREE.TorusGeometry(2.95, 0.045, 20, 180), ringMat);
  ring.rotation.x = Math.PI / 2.35;
  group.add(ring);
  var ring2 = new THREE.Mesh(new THREE.TorusGeometry(3.35, 0.02, 16, 180),
    new THREE.MeshStandardMaterial({color:0xdddddd, metalness:1, roughness:0.2, envMapIntensity:1.1}));
  ring2.rotation.x = Math.PI / 1.8; ring2.rotation.y = 0.5;
  group.add(ring2);

  /* orbiting chrome spheres */
  var spheres = [];
  [[3.1,0.9,0.5,0.17],[-3.3,-0.6,0.2,0.12],[2.4,-1.9,0.8,0.09],[-2.6,1.8,-0.4,0.1]].forEach(function(s){
    var m = new THREE.Mesh(new THREE.SphereGeometry(s[3], 40, 40), chrome);
    m.position.set(s[0], s[1], s[2]);
    m.userData.baseY = s[1]; m.userData.phase = Math.random() * 6.28;
    group.add(m); spheres.push(m);
  });

  /* orange dust particles with soft sprite */
  var spriteC = document.createElement("canvas"); spriteC.width = spriteC.height = 64;
  var sctx = spriteC.getContext("2d");
  var grad = sctx.createRadialGradient(32,32,0,32,32,32);
  grad.addColorStop(0, "rgba(255,160,90,1)");
  grad.addColorStop(0.4, "rgba(255,92,0,.55)");
  grad.addColorStop(1, "rgba(255,92,0,0)");
  sctx.fillStyle = grad; sctx.fillRect(0,0,64,64);
  var pCount = 260, pos = new Float32Array(pCount * 3);
  for (var i = 0; i < pCount; i++) {
    var r = 3.4 + Math.random() * 3.4, th = Math.random() * 6.283, ph = Math.acos(2*Math.random()-1);
    pos[i*3]   = r * Math.sin(ph) * Math.cos(th);
    pos[i*3+1] = r * Math.cos(ph) * 0.72;
    pos[i*3+2] = r * Math.sin(ph) * Math.sin(th) - 1.2;
  }
  var pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  var particles = new THREE.Points(pGeo, new THREE.PointsMaterial({
    size: 0.14, map: new THREE.CanvasTexture(spriteC), transparent: true,
    depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.85
  }));
  group.add(particles);

  /* lights: white key + orange rims */
  scene.add(new THREE.AmbientLight(0xffffff, 0.35));
  var key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(5, 6, 7); scene.add(key);
  var orangeL = new THREE.PointLight(0xff5c00, 90, 40); orangeL.position.set(-6, -3, 4); scene.add(orangeL);
  var orangeR = new THREE.PointLight(0xff7a26, 60, 40); orangeR.position.set(6, 3, 3); scene.add(orangeR);
  var cool = new THREE.PointLight(0xbfd4ff, 26, 40); cool.position.set(0, 6, 5); scene.add(cool);

  var hero = document.querySelector(".hero");
  var mx = 0, my = 0, tx = 0, ty = 0;
  function onMove(cx, cy){
    var r = hero.getBoundingClientRect();
    tx = ((cx - r.left) / r.width - 0.5) * 2;
    ty = ((cy - r.top) / r.height - 0.5) * 2;
  }
  hero.addEventListener("mousemove", function(e){ onMove(e.clientX, e.clientY); }, {passive:true});
  hero.addEventListener("touchmove", function(e){
    if (e.touches[0]) onMove(e.touches[0].clientX, e.touches[0].clientY);
  }, {passive:true});

  function layout(){
    var w = hero.clientWidth, h = hero.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    if (w < 680) { group.position.set(1.25, 2.6, 0); group.scale.setScalar(0.32); }
    else if (w < 1024) { group.position.set(2.1, 0.35, 0); group.scale.setScalar(0.85); }
    else { group.position.set(2.75, 0.25, 0); group.scale.setScalar(1); }
    baseY = group.position.y;
  }
  var baseY = 0.25;
  layout();
  window.addEventListener("resize", layout);

  var startT = performance.now();
  var visible = true;
  new IntersectionObserver(function(es){ visible = es[0].isIntersecting; }).observe(hero);

  function frame(){
    requestAnimationFrame(frame);
    if (!visible) return;
    var t = (performance.now() - startT) / 1000;
    mx += (tx - mx) * 0.045;
    my += (ty - my) * 0.045;
    var speed = reduced ? 0.25 : 1;
    knot.rotation.x = t * 0.24 * speed + my * 0.55;
    knot.rotation.y = t * 0.34 * speed + mx * 0.7;
    ring.rotation.z = t * 0.3 * speed;
    ring2.rotation.z = -t * 0.2 * speed;
    particles.rotation.y = t * 0.045 * speed;
    group.rotation.y = mx * 0.28;
    group.rotation.x = -my * 0.18;
    group.position.y += ((baseY + Math.sin(t * 0.9) * 0.14 * speed) - group.position.y) * 0.06;
    spheres.forEach(function(s, i){
      s.position.y = s.userData.baseY + Math.sin(t * 1.1 + s.userData.phase) * 0.22 * speed;
    });
    orangeL.intensity = 90 + Math.sin(t * 1.6) * 22;
    renderer.render(scene, camera);
  }
  frame();
}
function startGL(){ loadThree(function(){ setTimeout(initGL, 30); }); }
if (document.readyState === "complete") {
  setTimeout(startGL, 60);
} else {
  window.addEventListener("load", function(){ setTimeout(startGL, 60); });
}
