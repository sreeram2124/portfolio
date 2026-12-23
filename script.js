const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
const escapeHTML = value => String(value).replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[ch]));

const icon = (name, size = 16, className = "") => '<svg class="i ' + className + '" width="' + size + '" height="' + size + '" aria-hidden="true"><use href="#i-' + name + '"/></svg>';

const fileTypes = {
  py: {language:"PYTHON", icon:"file-code", tone:"py"},
  ipynb: {language:"JUPYTER", icon:"file-json", tone:"nb"},
  pbix: {language:"POWER BI", icon:"file-chart-column", tone:"bi"},
  java: {language:"JAVA", icon:"file-code", tone:"java"}
};
const fileType = file => fileTypes[file.split(".").pop().toLowerCase()] || fileTypes.py;
const projectFileIcon = (file, size = 16) => icon(fileType(file).icon, size, "file-" + fileType(file).tone);

function projectCode(project) {
  const token = (type, text) => '<span class="tok-' + type + '">' + escapeHTML(text) + '</span>';
  const line = (level, html) => '<div class="code-line" style="--level:' + level + '">' + html + '</div>';
  const className = project.title.replace(/&/g, "And").replace(/[^A-Za-z0-9]+/g, "");
  const quoted = text => token("string", '"' + text + '"');
  const stack = project.stack.map(quoted).join(", ");
  if (project.file.endsWith(".java")) return [
    line(0, token("keyword", "public class ") + token("class", className) + " " + token("bracket", "{")),
    line(1, token("class", "String") + " tag = " + quoted(project.category) + ";"),
    line(1, token("class", "String") + " description = " + quoted(project.description) + ";"),
    line(1, token("class", "String[]") + " stack = " + token("bracket", "{") + stack + token("bracket", "}") + ";"),
    line(0, token("bracket", "}"))
  ].join("");
  const self = name => token("self", "self") + "." + name + " = ";
  return [
    line(0, token("keyword", "class ") + token("class", className) + ":"),
    line(1, token("keyword", "def ") + token("function", "__init__") + "(" + token("self", "self") + "):"),
    line(2, self("tag") + quoted(project.category)),
    line(2, self("description") + quoted(project.description)),
    line(2, self("stack") + token("bracket", "[") + stack + token("bracket", "]"))
  ].join("");
}

const projects = [
  {file:"chocolate_sales.pbix", title:"Chocolate Sales Analytics", category:"Analytics", description:"Interactive business intelligence dashboard exploring sales, profit, shipments, products, and regional performance.", stack:["Power BI","DAX","Power Query"], repo:"Chocolate-Sales-PowerBI-Dashboard"},
  {file:"global_warming.pbix", title:"Global Warming Analytics Dashboard", category:"Analytics", description:"A climate data dashboard for exploring temperature and emissions patterns with interactive filtering and regional drill-downs.", stack:["Power BI","Python","Pandas","DAX"], repo:"GlobalWarming-power-BI-project"},
  {file:"wildfire_aqi.py", title:"Wildfire Smoke & AQI Trends", category:"AI & ML", description:"Environmental data exploration combining wildfire signals from NASA FIRMS with air quality and geospatial trends.", stack:["Python","NASA FIRMS","Air Quality","Geospatial Data"], repo:"wildfire-smoke-prediction-and-AQI-trends-using-NASA-FIRMS"},
  {file:"smart_city.py", title:"Smart City Data Explorer", category:"Data", description:"A geospatial exploration project using environmental and fire activity information from NASA FIRMS.", stack:["Python","NASA FIRMS","Geospatial Data"], repo:"SMART-CITY-NASA-FIRMS"},
  {file:"fraud_detection.ipynb", title:"Credit Card Fraud Detection", category:"AI & ML", description:"Transaction risk analysis with exploratory analysis, feature engineering, classification, evaluation, and fraud reporting.", stack:["Python","Pandas","Classification","Power BI"], repo:"CREDIT-CARD-FRAUD-DETECTION"},
  {file:"air_quality.ipynb", title:"Air Quality Prediction", category:"AI & ML", description:"Machine learning exploration of air quality data and predictive modelling.", stack:["Python","Machine Learning","Air Quality"], repo:"Air-Quality-Prediction"},
  {file:"image_classification.ipynb", title:"Dog vs Cat Image Classification", category:"AI & ML", description:"Deep learning image classification project for distinguishing dog and cat images.", stack:["Python","Deep Learning","Computer Vision"], repo:"Dog-vs-Cat-Image-Classification-Deep-Learning"},
  {file:"attendance_system.py", title:"Face Recognition Attendance System", category:"AI & ML", description:"Attendance management project using face recognition to assist identity-based attendance tracking.", stack:["Python","Computer Vision","Face Recognition"], repo:"Attendance-Management-system-using-face-recognition-master"},
  {file:"potato_disease.py", title:"Potato Disease Detection", category:"AI & ML", description:"Image-based plant disease detection project using machine learning techniques.", stack:["Python","Deep Learning","Image Classification"], repo:"potato-disease-detection-main"},
  {file:"cgpa_calculator.java", title:"CGPA Calculator", category:"Java", description:"A utility project for calculating academic grade point averages.", stack:["Java","Application Development"], repo:"cgpa-calculator"},
  {file:"order_management.java", title:"Order Management System", category:"Java", description:"A software project for organizing order management workflows.", stack:["Java","Database"], repo:"order-management-system"},
  {file:"train_reservation.java", title:"Train Reservation System", category:"Java", description:"A reservation system project for managing train booking workflows.", stack:["Java","Application Development"], repo:"TrainReservationSystem"}
].map(project => Object.assign(project, {url:"https://github.com/sreeram2124/" + project.repo}));
const projectIcons = ["candy","thermometer","flame","building-2","credit-card","wind","cat","scan-face","leaf","calculator","package","train-front"];
projects.forEach((project, index) => { project.icon = projectIcons[index]; });

// Solid white glyphs for the skill tiles. Anything not listed here uses a Lucide icon.
const skillGlyphs = {
  react: '<svg viewBox="-11.5 -10.23174 23 20.46348" fill="none" stroke="currentColor"><circle r="2.05" fill="currentColor"/><ellipse rx="11" ry="4.2"/><ellipse rx="11" ry="4.2" transform="rotate(60)"/><ellipse rx="11" ry="4.2" transform="rotate(120)"/></svg>',
  html: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z"/></svg>',
  css: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm17.09 4.413L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531l-.232-2.718 10.059.003.23-2.622z"/></svg>',
  javascript: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.045-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.451-.466-.705-.78-.99-.84-.796-1.92-1.14-3.555-1.035-1.65.105-2.85.75-3.405 1.89-.585 1.14-.39 2.445.255 3.3.69 1.08 1.98 1.59 3.975 2.31 1.005.36 1.92.765 2.13 1.56.15.54.075 1.126-.465 1.635-.555.51-1.425.585-2.175.39-.9-.24-1.515-.93-1.89-1.5-.885.51-.885.51-1.785.975.105.21.36.66.6 1.005 1.02 1.485 2.58 2.01 4.755 1.8 1.815-.165 2.985-1.065 3.54-2.22.585-1.14.435-2.52-.18-3.495zm-9.405-1.455c-.06-.375-.12-.631-.135-.705-.225-.81-.81-1.32-1.74-1.23-.765.03-1.245.42-1.425.99-.18.57-.045 1.2.375 1.68.42.495 1.185.81 2.325 1.29l.6-.03z"/></svg>',
  python: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M11.924 0C8.957 0 7.189.13 5.823.375c-2.049.367-2.45 1.12-2.45 2.45v2.45h4.9v.816H1.375C.616 6.091 0 6.707 0 7.466v4.9c0 .76.616 1.375 1.375 1.375h1.633v2.45c0 1.33.401 2.083 2.45 2.45 1.366.245 3.134.375 6.1.375 2.967 0 4.735-.13 6.1-.375 2.049-.367 2.45-1.12 2.45-2.45v-2.45h-4.9v-.816h6.942c.76 0 1.375-.616 1.375-1.375v-4.9c0-.76-.616-1.375-1.375-1.375h-1.633v-2.45c0-1.33-.401-2.083-2.45-2.45C16.69.13 14.922 0 11.955 0h-.031zm-3.267 1.633c.45 0 .816.366.816.817 0 .45-.366.816-.816.816a.817.817 0 0 1-.817-.816c0-.451.366-.817.817-.817zm6.534 18.284c.45 0 .816.366.816.816 0 .45-.366.817-.816.817a.817.817 0 0 1-.817-.817c0-.45.366-.816.817-.816z"/></svg>',
  java: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M1.5 13.5c0 1.5 1.5 2.5 3.5 3.5s4.5 1.5 6.5 1.5c2.5 0 4.5-.5 6-1.5s2.5-2 2.5-3.5c0-1.5-1-2.5-2.5-3.5s-4-1.5-6-1.5c-2.5 0-4.5.5-6 1.5s-2.5 2-2.5 3.5zm10.5-12c-1.5 0-2.5 1-2.5 2.5s1 2.5 2.5 2.5 2.5-1 2.5-2.5-1-2.5-2.5-2.5zM4 19.5c0 1 1 2 2.5 2.5s3.5 1 5.5 1 4-.5 5.5-1 2.5-1.5 2.5-2.5c0-1-1-2-2.5-2.5s-3.5-1-5.5-1-4 .5-5.5 1-2.5 1.5-2.5 2.5z"/></svg>',
  tensorflow: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0L1.41 3.78l1.62 14.04L12 24l8.97-6.18 1.62-14.04L12 0zm0 3.24l7.29 2.61-1.35 11.61L12 21.06l-5.94-3.6-1.35-11.61L12 3.24zm-1.5 4.5h3v1.5h-3v-1.5zm0 3h3v6h-3v-6z"/></svg>',
  postgresql: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14.5v-9l6 4.5-6 4.5z"/></svg>',
  mongodb: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.193 9.555c-1.134-4.589-3.694-8.415-4.933-9.555-.126-.118-.314-.118-.44 0-1.239 1.14-3.799 4.966-4.933 9.555-1.07 4.326.126 8.722 3.033 11.238v2.112c0 .597.484 1.08 1.08 1.08h1.64c.597 0 1.08-.484 1.08-1.08v-2.112c2.907-2.516 4.103-6.912 3.033-11.238z"/></svg>'
};
const skillItems = [
  ["Python","languages","python","linear-gradient(to bottom right,#306998,#ffe873)"],["Java","languages","java","#007396"],["SQL","languages","database","#336791"],["JavaScript","languages","javascript","#f7df1e"],
  ["Power BI","data","chart-column","#e8a90c"],["DAX","data","square-function","#20232a"],["Excel","data","table","#217346"],["Tableau","data","chart-line","#e97627"],
  ["Pandas","data","grid-3x3","#150458"],["NumPy","data","box","#4d77cf"],["Data Visualization","data","chart-column","#11557c"],["Statistics","data","sigma","#7952b3"],
  ["Business Analysis","data","briefcase","#0081cb"],["KPI Tracking","data","gauge","#10a37f"],["Forecasting","data","trending-up","#ff4b4b"],["Data Cleaning","data","eraser","#dea584"],
  ["Machine Learning","ai","tensorflow","linear-gradient(to bottom right,#ff6f00,#ffa000)"],["Deep Learning","ai","cpu","#e25a1c"],["Computer Vision","ai","scan-eye","#00add8"],["Feature Engineering","ai","settings","#dd0031"],
  ["ETL Pipelines","backend","workflow","#ff6d5a"],["Data Modeling","backend","layers","#0f172a"],["JDBC","backend","java","#007396"],["Collections","backend","blocks","#3178c6"],
  ["PostgreSQL","backend","postgresql","#336791"],["MySQL","backend","database","#00758f"],["MongoDB","backend","mongodb","#47a248"],["AWS","tools","cloud","#232f3e"],
  ["OCI","tools","cloud","#c74634"],["Git","tools","git-branch","#f05032"],["GitHub","tools","github","#24292e"],["Linux","tools","terminal","#000"],
  ["Power Query","tools","grid-3x3","#217346"],["Requirements Gathering","tools","clipboard-check","#7952b3"],["Data Integration","backend","zap","#0db7ed"],["HTML","frontend","html","#e34f26"],
  ["CSS","frontend","css","#1572b6"],["React","frontend","react","#20232a"],["Responsive Design","frontend","smartphone","#0081cb"],["UI Development","frontend","palette","#7952b3"]
].map(([name, category, glyph, background]) => ({name, category, glyph, background}));

const experienceData = {
  work: [
    {kind:"APPRENTICESHIP", title:"Java Full Stack Apprentice", org:"LTIMindtree", location:"Navi Mumbai, India", date:"Jun 2026 — Jul 2026", body:"Worked on internal tooling and data integration. Built reusable DAOs and JDBC connectors, designed PostgreSQL schemas with data integrity in mind, and collaborated with cross-functional teams.", highlights:["Built reusable Java DAOs and JDBC connectors","Designed PostgreSQL schemas","Supported data integration for internal tools"], tags:["Java","JDBC","PostgreSQL","Data Integration"]},
    {kind:"INTERNSHIP", title:"AI & ML Intern", org:"Kodacy", location:"Remote", date:"Sep 2023 — Oct 2023", body:"Developed Python ETL pipelines and interactive Power BI dashboards to support data interpretation and KPI tracking.", highlights:["Optimized Python ETL pipelines","Built interactive KPI dashboards","Worked with analytics and machine learning workflows"], tags:["Python","ETL","Power BI","Machine Learning"]}
  ],
  achievements: [
    {kind:"CERTIFICATE", title:"Google Data Analytics Professional Certificate", org:"Google", location:"Online", date:"2023", body:"Professional learning in data analytics, including data preparation, analysis, visualization, and communicating findings.", highlights:["Data cleaning and analysis","Visualization and reporting"], tags:["Data Analytics"]},
    {kind:"CERTIFICATE", title:"IBM Data Science Professional Certificate", org:"IBM", location:"Online", date:"2023", body:"Professional learning in data science and applied data workflows.", highlights:["Data science foundations","Applied analytics"], tags:["Data Science"]},
    {kind:"CERTIFICATE", title:"AWS Cloud Solutions Architect", org:"Amazon Web Services", location:"Online", date:"2023", body:"Cloud architecture learning focused on AWS services and solution design.", highlights:["Cloud architecture foundations"], tags:["AWS","Cloud"]},
    {kind:"CERTIFICATE", title:"Oracle Cloud Infrastructure Foundations Associate", org:"Oracle", location:"Online", date:"2024", body:"Foundational learning in Oracle Cloud Infrastructure.", highlights:["OCI platform foundations"], tags:["OCI","Cloud"]}
  ],
  education: [
    {kind:"ACADEMIC EDUCATION", title:"B.Tech, Computer Science & Engineering", org:"SRM Institute of Science and Technology", location:"India", date:"Jun 2022 — May 2026", body:"Specialization in Big Data Analytics. Graduated with a CGPA of 9.01 / 10.", highlights:["Specialization: Big Data Analytics","CGPA: 9.01 / 10"], tags:["Computer Science","Big Data Analytics"]}
  ]
};
const folders = [
  {id:"work", label:"Work Experience", icon:"folder", pill:"Work"},
  {id:"achievements", label:"Achievements", icon:"trophy", pill:"Achievement"},
  {id:"education", label:"Academic Education", icon:"graduation-cap", pill:"Education"}
];

const app = $("#app");
const pageNames = ["home","projects","skills","experience","calendar","contact","settings"];
let selectedProject = 0;
let projectView = "explorer";
let explorerOpen = true;
let projectFilter = "All";
let skillFilter = "all";
let skillPage = 0;
let experienceFolder = "work";
let selectedExperience = 0;
let experienceQuery = "";
let settingsSection = localStorage.getItem("portfolio-settings-tab") || "appearance";
let toastTimer;
let renderTimer = 0;
let chatCloseTimer = 0;
let wallpaperSwapTimer = 0;
let minimizeTimer = 0;
let textScaleFrame = 0;
let heroRoleTimer = 0;
let skillMotionTimer = 0;
let experienceMotionTimer = 0;
let skillPageDirection = 1;
const textBaseSizes = new WeakMap();
const textOriginalInlineSizes = new WeakMap();
const textSizeScales = {small:.88, medium:1, large:1.12, "extra-large":1.24};
const heroRoles = ["DATA ENGINEER","DATA ANALYST","BI DEVELOPER","AI/ML ENGINEER"];

function activePage() {
  const route = location.hash.replace(/^#\/?/, "").toLowerCase();
  return pageNames.includes(route) ? route : "home";
}
function sourceTemplate(page) {
  const template = $("#" + page + "-template");
  return template ? template.innerHTML.trim() : "";
}
function updateNav(page) {
  $$('a[data-page]').forEach(link => {
    const current = link.dataset.page === page;
    link.classList.toggle("active", current);
    if (current) link.setAttribute("aria-current", "page"); else link.removeAttribute("aria-current");
  });
}
let enterTimer = 0;
// Number each element among its siblings so CSS can animate them in sequence.
function stagger(root = app) {
  $$("*", root).forEach(node => {
    if (node.closest("svg")) return;
    let index = 0, sibling = node;
    while ((sibling = sibling.previousElementSibling)) index += 1;
    node.style.setProperty("--i", Math.min(index, 40));
  });
}
function playEntrance() {
  window.clearTimeout(enterTimer);
  app.classList.add("page-entering");
  enterTimer = window.setTimeout(() => app.classList.remove("page-entering"), 1500);
}
function renderPage(page) {
  stopHeroRoleAnimation();
  window.scrollTo(0, 0);
  app.innerHTML = sourceTemplate(page);
  app.dataset.page = page;
  app.removeAttribute("aria-hidden");
  app.classList.remove("is-minimized", "page-minimizing");
  app.classList.remove("page-exiting", "page-minimizing", "page-entering", "is-maximized");
  $$('.dock-link').forEach(link => link.classList.remove("is-minimized"));
  updateNav(page);
  document.title = (page[0].toUpperCase() + page.slice(1)) + " — M Sreeram Reddy";
  if (page === "projects") renderProjects();
  if (page === "skills") renderSkills();
  if (page === "experience") renderExperience();
  if (page === "settings") initSettings();
  if (page === "calendar") mountCalEmbed();
  if (page === "home") startHeroRoleAnimation();
  stagger();
  playEntrance();
  applyTextSize();
  updateDate();
  $("#mobile-links").classList.remove("open");
  $("#mobile-menu").setAttribute("aria-expanded", "false");
}
function render(page = activePage()) {
  if (renderTimer) window.clearTimeout(renderTimer);
  if (page === "calendar" && app.dataset.page === page && !app.classList.contains("is-minimized") && !app.classList.contains("page-minimizing")) {
    updateNav(page);
    return;
  }
  if (app.dataset.page && app.dataset.page !== page) {
    app.classList.remove("page-entering", "is-maximized");
    app.classList.add("page-exiting");
    renderTimer = window.setTimeout(() => {
      renderTimer = 0;
      renderPage(page);
    }, 300);
    return;
  }
  renderPage(page);
}
function updateDate() {
  const now = new Date();
  const part = options => new Intl.DateTimeFormat("en-US", Object.assign({timeZone:"Asia/Kolkata"}, options)).format(now);
  $("#system-date").textContent = part({weekday:"short", month:"short", day:"numeric"});
  $("#system-time").textContent = part({hour:"numeric", minute:"2-digit", hour12:true});
}
function stopHeroRoleAnimation() {
  if (heroRoleTimer) window.clearTimeout(heroRoleTimer);
  heroRoleTimer = 0;
}
function startHeroRoleAnimation() {
  stopHeroRoleAnimation();
  const roleNode = $("#hero-role-text");
  if (!roleNode || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let roleIndex = 0, position = 0, deleting = false;
  roleNode.textContent = "";
  const step = () => {
    if (!roleNode.isConnected) return;
    const role = heroRoles[roleIndex];
    let delay = deleting ? 50 : 100;
    position += deleting ? -1 : 1;
    roleNode.textContent = role.slice(0, position);
    if (!deleting && position === role.length) { deleting = true; delay = 2000; }
    else if (deleting && position === 0) { deleting = false; roleIndex = (roleIndex + 1) % heroRoles.length; delay = 500; }
    heroRoleTimer = window.setTimeout(step, delay);
  };
  heroRoleTimer = window.setTimeout(step, 500);
}
function mountCalEmbed() {
  const element = $("#cal-embed");
  if (!element) return;
  if (!window.Cal) {
    (function (C, A, L) {
      const queue = function (api, args) { api.q.push(args); };
      const doc = C.document;
      C.Cal = C.Cal || function () {
        const cal = C.Cal;
        const args = arguments;
        if (!cal.loaded) { cal.ns = {}; cal.q = cal.q || []; doc.head.appendChild(doc.createElement("script")).src = A; cal.loaded = true; }
        if (args[0] === L) {
          const api = function () { queue(api, arguments); };
          const namespace = args[1];
          api.q = api.q || [];
          if (typeof namespace === "string") { cal.ns[namespace] = api; queue(cal, args); queue(cal, ["initNamespace", namespace]); }
          else queue(cal, args);
          return;
        }
        queue(cal, args);
      };
    })(window, "https://cal.com/embed.js", "init");
  }
  if (!window.__sreeramCalInitialized) {
    window.Cal("init", "sreeramPortfolio", {origin:"https://cal.com"});
    window.__sreeramCalInitialized = true;
  }
  window.Cal.ns.sreeramPortfolio("inline", {calLink:"m-sreeram-reddy-d4ftjr/15min", elementOrSelector:element, config:{layout:"month_view", theme:"dark"}});
}

function renderProjects() {
  const project = projects[selectedProject];
  const type = fileType(project.file);
  const root = $(".project-window");
  if (!root) return;
  root.dataset.view = projectView;
  root.classList.toggle("explorer-open", explorerOpen);
  $("#project-window-title").textContent = project.file + " — M Sreeram Reddy";
  $("#editor-language").textContent = type.language;
  $("#editor-tab").innerHTML = projectFileIcon(project.file) + '<span>' + escapeHTML(project.file) + '</span>' + icon("x", 14);
  $("#editor-breadcrumb").innerHTML = 'Sreeram-Portfolio' + icon("chevron-right", 12) + 'projects' + icon("chevron-right", 12) + projectFileIcon(project.file, 14) + '<b>' + escapeHTML(project.file) + '</b>';
  $("#project-file-list").innerHTML = projects.map((item, index) => '<button class="project-file ' + (index === selectedProject ? "active" : "") + '" data-project-index="' + index + '">' + projectFileIcon(item.file) + '<span>' + escapeHTML(item.file) + '</span></button>').join("");
  $("#project-editor").innerHTML = '<div class="line-numbers" aria-hidden="true">' + Array.from({length:25}, (_, i) => '<span>' + (i + 1) + '</span>').join("") + '</div><div class="project-code">' + projectCode(project) + '</div>';
  $("#project-preview").innerHTML = '<div class="preview-art art-' + (selectedProject % 6) + '">' + icon(project.icon, 48) + '</div><div class="preview-text"><h2>' + escapeHTML(project.title) + '</h2><p>' + escapeHTML(project.description) + '</p></div><h3>Preview Metadata</h3><dl><div><dt>Type</dt><dd class="meta-type">' + escapeHTML(project.category) + '</dd></div><div><dt>Status</dt><dd class="meta-status">Public on GitHub</dd></div><div><dt>Language</dt><dd>' + type.language + '</dd></div></dl><h3>Technologies</h3><div class="tech-chips">' + project.stack.map(tag => '<span>' + escapeHTML(tag) + '</span>').join("") + '</div><a class="project-open" href="' + project.url + '" target="_blank" rel="noreferrer">Launch Project' + icon("external-link", 14) + '</a>';
  $("#project-grid-view").innerHTML = '<div class="project-grid-toolbar"><h2>Projects</h2><label>' + icon("search", 14) + '<input type="search" id="project-search" placeholder="Search projects" aria-label="Search projects"></label><div class="project-grid-filters">' + ["All","AI & ML","Analytics","Data","Java"].map(filter => '<button class="' + (projectFilter === filter ? "active" : "") + '" data-project-filter="' + escapeHTML(filter) + '">' + escapeHTML(filter) + '</button>').join("") + '</div></div><div class="project-cards">' + filteredProjects("").map(projectCard).join("") + '</div>';
  const tool = {
    source: ["git-branch", "Source Control", "All portfolio projects are versioned on GitHub.", "Open a project from Explorer to visit its repository."],
    run: ["play", "Run and Debug", "These projects are presented as portfolio case studies.", "Choose a project in Explorer to review its tools."],
    extensions: ["blocks", "Extensions", "Python · Java · SQL · Power BI · Tableau", "More technologies are listed in the Skills app."],
    account: ["circle-user", "M Sreeram Reddy", "GitHub · sreeram2124", "LinkedIn · m-sreeram-reddy-3820b1261"]
  }[projectView];
  $("#project-tool-view").innerHTML = tool ? icon(tool[0], 48) + '<h2>' + tool[1] + '</h2><p>' + tool[2] + '</p><small>' + tool[3] + '</small>' : '';
  $$('[data-project-view]').forEach(button => button.classList.toggle("active", button.dataset.projectView === projectView));
  stagger(root);
}
function filteredProjects(query) {
  return projects.filter(project => (projectFilter === "All" || project.category === projectFilter) && (project.title + " " + project.description + " " + project.stack.join(" ")).toLowerCase().includes(query.toLowerCase()));
}
function projectCard(project) {
  const index = projects.indexOf(project);
  return '<article class="project-card"><button data-project-index="' + index + '"><span class="preview-art art-' + (index % 6) + '">' + icon(project.icon, 36) + '</span><span class="project-card-body"><small>' + projectFileIcon(project.file, 12) + escapeHTML(project.file) + '</small><strong>' + escapeHTML(project.title) + '</strong><span>' + escapeHTML(project.description) + '</span></span></button><a target="_blank" rel="noreferrer" href="' + project.url + '" aria-label="Open ' + escapeHTML(project.title) + ' on GitHub">' + icon("external-link", 14) + '</a></article>';
}

function renderSkills(query = "", animate = false) {
  const grid = $("#skill-grid");
  if (!grid) return;
  $$(".skill-filter").forEach(button => button.classList.toggle("active", button.dataset.filter === skillFilter));
  const items = skillItems.filter(skill => (skillFilter === "all" || skill.category === skillFilter) && skill.name.toLowerCase().includes(query.toLowerCase()));
  const perPage = window.innerWidth < 640 ? 16 : window.innerWidth < 1024 ? 24 : 32;
  const pages = Math.max(1, Math.ceil(items.length / perPage));
  skillPage = Math.min(skillPage, pages - 1);
  window.clearTimeout(skillMotionTimer);
  grid.classList.remove("is-transitioning", "is-leaving");
  grid.dataset.motion = skillPageDirection === 0 ? "filter" : skillPageDirection < 0 ? "previous" : "next";
  const swap = () => {
    grid.classList.remove("is-leaving");
    grid.innerHTML = items.slice(skillPage * perPage, (skillPage + 1) * perPage).map(skill => '<div class="skill-icon-card" title="' + escapeHTML(skill.name) + '"><span class="skill-app-icon" style="background:' + skill.background + '">' + (skillGlyphs[skill.glyph] || icon(skill.glyph, 30, skill.glyph === "github" ? "fill" : "")) + '</span><span class="skill-name">' + escapeHTML(skill.name) + '</span></div>').join("") || '<p class="empty-skills">No matching skills</p>';
    stagger(grid);
    if (!animate) return;
    void grid.offsetWidth;
    grid.classList.add("is-transitioning");
    skillMotionTimer = window.setTimeout(() => grid.classList.remove("is-transitioning"), 900);
  };
  if (animate && skillPageDirection !== 0) {
    grid.classList.add("is-leaving");
    skillMotionTimer = window.setTimeout(swap, 200);
  } else swap();
  const count = $("#skills-page-count");
  if (count) count.textContent = "Page " + (skillPage + 1) + " of " + pages;
  const dots = $("#skill-dots");
  if (dots) dots.innerHTML = Array.from({length:pages}, (_, i) => '<button class="' + (i === skillPage ? "active" : "") + '" data-skill-page="' + i + '" aria-label="Go to skill page ' + (i + 1) + '" title="Page ' + (i + 1) + '"></button>').join("");
  const prev = $("#skill-prev"), next = $("#skill-next");
  if (prev) prev.disabled = skillPage === 0;
  if (next) next.disabled = skillPage >= pages - 1;
}

function setExperienceLevel(level) {
  const root = $(".experience-window");
  if (!root) return;
  const order = ["folders","records","detail"];
  root.dataset.dir = order.indexOf(level) < order.indexOf(root.dataset.level) ? "back" : "forward";
  root.dataset.level = level;
}
function renderExperience(animate = false) {
  const list = $("#experience-record-list"), detail = $("#experience-detail");
  if (!list || !detail) return;
  const current = folders.find(folder => folder.id === experienceFolder);
  $("#experience-folder-list").innerHTML = folders.map(folder => '<button class="experience-folder" data-exp-folder="' + folder.id + '">' + icon(folder.icon, 14) + '<strong>' + folder.label + '</strong><small>' + experienceData[folder.id].length + '</small>' + icon("chevron-right", 14, "row-chevron") + '</button>').join("");
  $$("[data-exp-folder]").forEach(button => button.classList.toggle("active", button.dataset.expFolder === experienceFolder));
  const filtered = (experienceData[experienceFolder] || []).filter(entry => (entry.title + " " + entry.org + " " + entry.location + " " + entry.body).toLowerCase().includes(experienceQuery.toLowerCase()));
  selectedExperience = Math.min(selectedExperience, Math.max(0, filtered.length - 1));
  list.innerHTML = '<header><h2>' + (current ? current.label : "Recently Deleted") + '</h2><span aria-hidden="true">' + icon("plus", 16) + icon("ellipsis", 16) + '</span></header>' + (filtered.map((entry, index) => '<button class="experience-record-row ' + (index === selectedExperience ? "active" : "") + '" data-exp-index="' + index + '"><strong>' + escapeHTML(entry.title) + '</strong><span>' + escapeHTML(entry.date) + '</span><span>' + escapeHTML(entry.org) + '</span><small>' + escapeHTML(entry.location) + '</small></button>').join("") || '<p class="empty-records">No items</p>');
  const selected = filtered[selectedExperience];
  detail.innerHTML = '<div class="detail-toolbar" aria-hidden="true">' + ["share-2","table","list","circle-check"].map(name => icon(name, 16)).join("") + '</div>' + (selected
    ? '<div class="detail-body"><span class="detail-pill">' + current.pill + ' · ' + escapeHTML(selected.date) + '</span><h1>' + escapeHTML(selected.title) + '</h1><div class="detail-org">' + escapeHTML(selected.org) + '</div><div class="detail-meta">' + icon("map-pin", 14) + '<span>' + escapeHTML(selected.location) + '</span><i></i><span>' + escapeHTML(selected.kind[0] + selected.kind.slice(1).toLowerCase()) + '</span></div><p class="detail-description">' + escapeHTML(selected.body) + '</p><h4>Key Highlights</h4><div class="highlight-list">' + selected.highlights.map(text => '<div>' + '<span>' + icon("circle-check", 12) + '</span><p>' + escapeHTML(text) + '</p></div>').join("") + '</div><div class="tech-chips">' + selected.tags.map(tag => '<span>' + escapeHTML(tag) + '</span>').join("") + '</div></div>'
    : '<div class="empty-detail">' + icon(current ? "search" : "trash-2", 40) + '<strong>' + (current ? "No matching items" : "Recently Deleted") + '</strong><p>' + (current ? "Try a different search." : "There are no items in Recently Deleted.") + '</p></div>');
  detail.scrollTop = 0;
  stagger(list);
  stagger(detail);
  if (animate && list) {
    if (experienceMotionTimer) window.clearTimeout(experienceMotionTimer);
    list.classList.remove("is-switching");
    detail.classList.remove("is-switching");
    void list.offsetWidth;
    list.classList.add("is-switching");
    detail.classList.add("is-switching");
    experienceMotionTimer = window.setTimeout(() => {
      list.classList.remove("is-switching");
      detail.classList.remove("is-switching");
      experienceMotionTimer = 0;
    }, 1000);
  }
}

const wallpapers = [
  {id:"abstract", name:"Abstract Dark", image:"assets/wallpapers/abstract-dark.jpg"},
  {id:"mountain", name:"Mountain", image:"assets/wallpapers/mountain.jpg"},
  {id:"ocean", name:"Ocean", image:"assets/wallpapers/ocean.jpg"},
  {id:"gradient", name:"Gradient", image:"assets/wallpapers/gradient.jpg"},
  {id:"forest", name:"Forest", image:"assets/wallpapers/forest.jpg"},
  {id:"space", name:"Space", image:"assets/wallpapers/space.jpg"}
];
function applyWallpaper(id, animate = true) {
  const desktop = $("#desktop-wallpaper");
  const selected = wallpapers.find(wallpaper => wallpaper.id === id) || wallpapers[0];
  document.body.dataset.wallpaper = selected.id;
  if (!desktop) return;
  const current = desktop.querySelector(".wallpaper-image.current");
  desktop.querySelectorAll(".wallpaper-image:not(.current)").forEach(layer => layer.remove());
  const next = document.createElement("div");
  next.className = "wallpaper-image";
  next.style.backgroundImage = 'url("' + selected.image + '")';
  next.setAttribute("aria-hidden", "true");
  if (!animate || !current) {
    desktop.querySelectorAll(".wallpaper-image").forEach(layer => layer.remove());
    next.classList.add("current", "is-visible");
    desktop.prepend(next);
    return;
  }
  desktop.append(next);
  window.requestAnimationFrame(() => window.requestAnimationFrame(() => next.classList.add("is-visible")));
  if (wallpaperSwapTimer) window.clearTimeout(wallpaperSwapTimer);
  wallpaperSwapTimer = window.setTimeout(() => {
    current.remove();
    next.classList.add("current");
    wallpaperSwapTimer = 0;
  }, 720);
}
function applySettings() {
  const wallpaper = localStorage.getItem("portfolio-wallpaper") || "abstract";
  if (document.body.dataset.wallpaper !== wallpaper || !$("#desktop-wallpaper .wallpaper-image.current")) applyWallpaper(wallpaper, false);
  document.body.dataset.appearance = localStorage.getItem("portfolio-appearance") || "dark";
  document.body.dataset.textSize = localStorage.getItem("portfolio-text-size") || "medium";
  document.body.style.setProperty("--portfolio-text-scale", String(textSizeScales[document.body.dataset.textSize] || 1));
  applyTextSize();
}
function isTextElement(element) {
  if (["SCRIPT","STYLE","TEMPLATE","SVG","PATH"].includes(element.tagName)) return false;
  if (/^(INPUT|TEXTAREA|SELECT|OPTION)$/.test(element.tagName)) return true;
  return Array.from(element.childNodes).some(node => node.nodeType === Node.TEXT_NODE && node.textContent.trim());
}
function applyTextSize(animate = false) {
  const size = localStorage.getItem("portfolio-text-size") || "medium";
  const scale = textSizeScales[size] || 1;
  document.body.dataset.textSize = size;
  document.body.style.setProperty("--portfolio-text-scale", String(scale));
  const targets = Array.from(document.body.querySelectorAll("body *")).filter(isTextElement);
  targets.forEach(element => {
    if (!textOriginalInlineSizes.has(element)) textOriginalInlineSizes.set(element, element.style.fontSize);
    element.style.fontSize = textOriginalInlineSizes.get(element);
  });
  if (scale === 1 && !animate) return;
  targets.forEach(element => {
    const base = Number.parseFloat(getComputedStyle(element).fontSize);
    textBaseSizes.set(element, Number.isFinite(base) ? base : 16);
  });
  if (animate) {
    document.body.classList.add("text-size-transition");
    void document.body.offsetWidth;
  }
  targets.forEach(element => { element.style.fontSize = (textBaseSizes.get(element) * scale) + "px"; });
  if (animate) window.setTimeout(() => document.body.classList.remove("text-size-transition"), 360);
}
function observeTextSizeTargets() {
  const observer = new MutationObserver(() => {
    if (textScaleFrame) return;
    textScaleFrame = requestAnimationFrame(() => { textScaleFrame = 0; applyTextSize(); });
  });
  observer.observe(document.body, {childList:true, subtree:true});
}
function minimizeApp() {
  if (minimizeTimer) window.clearTimeout(minimizeTimer);
  app.classList.remove("page-entering", "is-maximized", "is-minimized");
  const maximizeControl = app.querySelector('[data-window-action="maximize"]');
  if (maximizeControl) maximizeControl.setAttribute("aria-pressed", "false");
  app.setAttribute("aria-hidden", "true");
  app.classList.add("page-minimizing");
  minimizeTimer = window.setTimeout(() => {
    app.classList.remove("page-minimizing");
    app.classList.add("is-minimized");
    $$('.dock-link[data-page]').forEach(link => link.classList.toggle("is-minimized", link.dataset.page === app.dataset.page));
    minimizeTimer = 0;
  }, 360);
}
function restoreMinimizedApp() {
  if (!app.classList.contains("is-minimized")) return;
  if (minimizeTimer) window.clearTimeout(minimizeTimer);
  minimizeTimer = 0;
  app.classList.remove("is-minimized", "page-minimizing", "page-exiting");
  app.removeAttribute("aria-hidden");
  $$('.dock-link').forEach(link => link.classList.remove("is-minimized"));
  playEntrance();
}
function renderSettingsPanel(section) {
  const panel = $("#settings-panel");
  if (!panel) return;
  settingsSection = section;
  localStorage.setItem("portfolio-settings-tab", section);
  $$('[data-settings-tab]').forEach(button => button.classList.toggle("active", button.dataset.settingsTab === section));
  const saved = document.body.dataset;
  const pressed = selected => (selected ? 'selected" aria-pressed="true"' : '" aria-pressed="false"');
  const layout = (title, label, help, content) => '<header><h1>' + title + '</h1></header><div class="settings-panel-body"><h3>' + label + '</h3><p>' + help + '</p>' + content + '</div>';
  if (section === "background") {
    panel.innerHTML = layout("Background", "Desktop Wallpaper", "Select a high-resolution background for your desktop.", '<div class="wallpaper-grid">' + wallpapers.map(w => '<button class="wallpaper-choice ' + pressed(saved.wallpaper === w.id) + ' data-wallpaper-choice="' + w.id + '" style="background-image:url(\'' + w.image + '\')"><span>' + w.name + '</span></button>').join("") + '</div>');
  } else if (section === "typography") {
    panel.innerHTML = layout("Typography", "Text Size", "Adjust the system-wide font size for better readability.", '<div class="text-size-card"><div class="text-size-options">' + [["small","Small"],["medium","Medium"],["large","Large"],["extra-large","Extra Large"]].map(([size, label]) => '<button class="text-size-choice size-' + size + ' ' + pressed(saved.textSize === size) + ' data-text-size="' + size + '"><strong>AA</strong><small>' + label + '</small></button>').join("") + '</div><div class="typography-sample"><span>"The quick brown fox jumps over the lazy dog."</span><small>Preview Text</small></div></div>');
  } else {
    panel.innerHTML = layout("Appearance", "Theme Mode", "Choose between light and dark system appearance.", '<div class="appearance-options">' + [["light","sun"],["dark","moon"]].map(([mode, glyph]) => '<button class="appearance-choice ' + pressed(saved.appearance === mode) + ' data-appearance-choice="' + mode + '"><span class="appearance-preview appearance-' + mode + '">' + icon(glyph, 40) + '</span><strong>' + mode[0].toUpperCase() + mode.slice(1) + '</strong></button>').join("") + '</div>');
  }
  stagger(panel);
  applyTextSize();
}
function initSettings() {
  applySettings();
  renderSettingsPanel(settingsSection);
}

function botAnswer(question) {
  const q = question.toLowerCase();
  if (/project|github|built|portfolio/.test(q)) return "Sreeram's projects include analytics dashboards, climate and air quality exploration, wildfire and geospatial work, fraud detection, and computer vision. Open the Projects app to browse the repositories on GitHub.";
  if (/skill|technology|tool|stack/.test(q)) return "His skills include Python, Java, SQL, Power BI, DAX, Excel, Tableau, Pandas, NumPy, JavaScript, ETL, databases, AWS, OCI, Git, and machine learning.";
  if (/experience|job|intern|apprentice/.test(q)) return "Sreeram worked as an AI & ML Intern at Kodacy and as a Java Full Stack Apprentice at LTIMindtree. The Experience app has his work, achievements, and education details.";
  if (/education|degree|college|srm|cgpa/.test(q)) return "He completed a B.Tech in Computer Science & Engineering with a specialization in Big Data Analytics at SRM Institute of Science and Technology. His CGPA was 9.01/10.";
  if (/contact|email|linkedin|reach/.test(q)) return "Email Sreeram at sreeram2124@gmail.com or connect on LinkedIn at linkedin.com/in/m-sreeram-reddy-3820b1261. You can also book a meeting from the Calendar app.";
  if (/available|location|remote|bengaluru|bangalore/.test(q)) return "Sreeram is based in Bengaluru, India and is open to on-site, hybrid, or remote opportunities.";
  if (/resume|cv/.test(q)) return "Use the Resume button on the Home app to download Sreeram's resume.";
  if (/book|meeting|calendar/.test(q)) return "You can choose an available time through Cal.com or Calendly from the Calendar app.";
  return "I can answer questions about Sreeram's projects, skills, experience, education, resume, location, or contact details. What would you like to know?";
}
function addChatMessage(text, type) {
  const messages = $("#chat-messages");
  const node = document.createElement("div");
  node.className = type === "user" ? "user-message" : "bot-message";
  node.textContent = text;
  messages.appendChild(node);
  messages.scrollTop = messages.scrollHeight;
}
function askBot(question) {
  const text = question.trim();
  if (!text) return;
  addChatMessage(text, "user");
  const messages = $("#chat-messages");
  const typing = document.createElement("div");
  typing.className = "bot-message typing";
  typing.setAttribute("aria-label", "Typing");
  typing.innerHTML = "<i></i><i></i><i></i>";
  messages.appendChild(typing);
  messages.scrollTop = messages.scrollHeight;
  window.setTimeout(() => { typing.remove(); addChatMessage(botAnswer(text), "bot"); }, 750);
}
function toggleChat(open, minimized = false) {
  const chat = $("#chat-window");
  const launcher = $("#chat-launcher");
  if (!open && !chat.classList.contains("open")) return;
  chat.classList.toggle("open", open);
  chat.classList.toggle("minimized", !open && minimized);
  launcher.classList.toggle("has-minimized", !open && minimized);
  $(".tip", launcher).textContent = minimized && !open ? "Restore Chat" : "Chat with AI";
  chat.setAttribute("aria-hidden", String(!open));
  launcher.setAttribute("aria-expanded", String(open));
  if (open) $("#chat-input").focus(); else launcher.focus({preventScroll:true});
}
function toggleTrash(open) {
  $("#trash-panel").classList.toggle("open", open);
  $("#trash-panel").setAttribute("aria-hidden", String(!open));
}
function showToast(message) {
  const toast = $("#toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2500);
}

window.addEventListener("hashchange", () => render());
window.addEventListener("resize", () => { applyTextSize(); if (activePage() === "skills") renderSkills($("#skill-search")?.value || ""); });
$("#chat-launcher").addEventListener("click", () => toggleChat(!$("#chat-window").classList.contains("open")));
$("#chat-form").addEventListener("submit", event => { event.preventDefault(); const input = $("#chat-input"); askBot(input.value); input.value = ""; });
document.addEventListener("keydown", event => { if (event.key === "Escape") { toggleChat(false); toggleTrash(false); } });
$("#mobile-menu").addEventListener("click", event => { const links = $("#mobile-links"); const open = !links.classList.contains("open"); links.classList.toggle("open", open); event.currentTarget.setAttribute("aria-expanded", String(open)); });
$("#trash-shortcut").addEventListener("click", () => toggleTrash(!$("#trash-panel").classList.contains("open")));
$("#trash-close").addEventListener("click", () => toggleTrash(false));
document.addEventListener("click", event => {
  const chatControl = event.target.closest("[data-chat-control]");
  if (chatControl) {
    const action = chatControl.dataset.chatControl;
    if (action === "expand") {
      const expanded = $("#chat-window").classList.toggle("expanded");
      chatControl.setAttribute("aria-pressed", String(expanded));
    } else toggleChat(false, action === "minimize");
    return;
  }
  const settingsShortcut = event.target.closest("[data-open-settings]");
  if (settingsShortcut) settingsSection = settingsShortcut.dataset.openSettings;
  const pageLink = event.target.closest("a[data-page]");
  if (pageLink && app.classList.contains("is-minimized")) {
    if (pageLink.dataset.page === app.dataset.page) {
      event.preventDefault();
      restoreMinimizedApp();
      return;
    }
    app.classList.remove("is-minimized", "page-minimizing");
    app.removeAttribute("aria-hidden");
    $$('.dock-link').forEach(link => link.classList.remove("is-minimized"));
  }
  const windowControl = event.target.closest("[data-window-action]");
  if (windowControl) {
    const action = windowControl.dataset.windowAction;
    if (action === "maximize") {
      const maximized = app.classList.toggle("is-maximized");
      app.classList.remove("just-resized", "page-entering");
      void app.offsetWidth;
      app.classList.add("just-resized");
      window.setTimeout(() => app.classList.remove("just-resized"), 420);
      windowControl.setAttribute("aria-pressed", String(maximized));
    } else if (action === "minimize") minimizeApp();
    else if (activePage() === "home") showToast("Home is your desktop.");
    else location.hash = "#home";
    return;
  }
  const project = event.target.closest("[data-project-index]");
  if (project && activePage() === "projects") { selectedProject = Number(project.dataset.projectIndex); projectView = "explorer"; explorerOpen = window.innerWidth >= 768; renderProjects(); return; }
  if (event.target.closest("[data-explorer-close]")) { explorerOpen = false; renderProjects(); return; }
  const view = event.target.closest("[data-project-view]");
  if (view && activePage() === "projects") {
    if (view.dataset.projectView === "explorer" && projectView === "explorer") {
      explorerOpen = !explorerOpen;
      $(".project-window").classList.toggle("explorer-open", explorerOpen);
      return;
    }
    projectView = view.dataset.projectView;
    if (projectView === "explorer") explorerOpen = true;
    renderProjects();
    return;
  }
  const filter = event.target.closest("[data-project-filter]");
  if (filter && activePage() === "projects") { projectFilter = filter.dataset.projectFilter; renderProjects(); return; }
  const skillCategory = event.target.closest("[data-filter]");
  if (skillCategory && activePage() === "skills") { skillFilter = skillCategory.dataset.filter; skillPage = 0; skillPageDirection = 0; renderSkills($("#skill-search").value, true); return; }
  const skillPageButton = event.target.closest("[data-skill-page]");
  if (skillPageButton && activePage() === "skills") { const targetPage = Number(skillPageButton.dataset.skillPage); skillPageDirection = Math.sign(targetPage - skillPage) || 1; skillPage = targetPage; renderSkills($("#skill-search").value, true); return; }
  const step = event.target.closest("[data-page-step]");
  if (step && activePage() === "skills") { skillPageDirection = Number(step.dataset.pageStep); skillPage += skillPageDirection; renderSkills($("#skill-search").value, true); return; }
  const folder = event.target.closest("[data-exp-folder]");
  if (folder && activePage() === "experience") { experienceFolder = folder.dataset.expFolder; selectedExperience = 0; setExperienceLevel("records"); renderExperience(true); return; }
  const record = event.target.closest("[data-exp-index]");
  if (record && activePage() === "experience") { selectedExperience = Number(record.dataset.expIndex); setExperienceLevel("detail"); renderExperience(true); return; }
  if (event.target.closest("[data-exp-back]")) { setExperienceLevel($(".experience-window").dataset.level === "detail" ? "records" : "folders"); return; }
  const settingsTab = event.target.closest("[data-settings-tab]");
  if (settingsTab && activePage() === "settings") { renderSettingsPanel(settingsTab.dataset.settingsTab); return; }
  const wallpaper = event.target.closest("[data-wallpaper-choice]");
  if (wallpaper && activePage() === "settings") { localStorage.setItem("portfolio-wallpaper", wallpaper.dataset.wallpaperChoice); applyWallpaper(wallpaper.dataset.wallpaperChoice); renderSettingsPanel("background"); return; }
  const appearance = event.target.closest("[data-appearance-choice]");
  if (appearance && activePage() === "settings") { localStorage.setItem("portfolio-appearance", appearance.dataset.appearanceChoice); applySettings(); renderSettingsPanel("appearance"); return; }
  const textSize = event.target.closest("button[data-text-size]");
  if (textSize && activePage() === "settings") {
    localStorage.setItem("portfolio-text-size", textSize.dataset.textSize);
    $$('button[data-text-size]').forEach(button => { const selected = button.dataset.textSize === textSize.dataset.textSize; button.classList.toggle("selected", selected); button.setAttribute("aria-pressed", String(selected)); });
    applyTextSize(true);
    return;
  }
  const question = event.target.closest("[data-question]");
  if (question) askBot(question.dataset.question);
});
document.addEventListener("input", event => {
  if (event.target.id === "skill-search") { skillPage = 0; skillPageDirection = 0; renderSkills(event.target.value, true); const search = $("#skill-search"); if (search) { search.focus(); search.setSelectionRange(search.value.length, search.value.length); } }
  if (event.target.id === "experience-search") { experienceQuery = event.target.value; selectedExperience = 0; renderExperience(); const search = $("#experience-search"); if (search) { search.focus(); search.setSelectionRange(search.value.length, search.value.length); } }
  if (event.target.id === "project-search") { const grid = $("#project-grid-view"); const cards = $(".project-cards", grid); if (cards) cards.innerHTML = filteredProjects(event.target.value).map(projectCard).join(""); const search = $("#project-search"); if (search) { search.focus(); search.setSelectionRange(search.value.length, search.value.length); } }
});
// Drag a window by its title bar, keeping part of it within reach.
document.addEventListener("pointerdown", event => {
  const bar = event.target.closest(".project-titlebar, .calendar-titlebar");
  if (!bar || event.button || event.target.closest("button") || app.classList.contains("is-maximized") || window.innerWidth < 768) return;
  const frame = bar.parentElement;
  const [startX = 0, startY = 0] = (frame.style.translate || "").split(" ").map(value => Number.parseFloat(value) || 0);
  const box = bar.getBoundingClientRect();
  const clamp = (value, low, high) => Math.min(Math.max(value, low), high);
  bar.setPointerCapture(event.pointerId);
  const move = next => {
    const dx = clamp(next.clientX - event.clientX, 120 - box.right, window.innerWidth - 120 - box.left);
    const dy = clamp(next.clientY - event.clientY, 38 - box.top, window.innerHeight - 140 - box.top);
    frame.style.translate = (startX + dx) + "px " + (startY + dy) + "px";
  };
  const stop = () => ["pointerup", "pointercancel"].forEach(type => { bar.removeEventListener("pointermove", move); bar.removeEventListener(type, stop); });
  bar.addEventListener("pointermove", move);
  bar.addEventListener("pointerup", stop);
  bar.addEventListener("pointercancel", stop);
});
stagger($("#mobile-links"));
observeTextSizeTargets();
applySettings();
render();
window.setInterval(updateDate, 30000);
