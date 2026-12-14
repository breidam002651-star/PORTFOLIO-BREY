(() => {
  /* ========== DATA (defaults) ========== */
  const DEFAULT_PROJECTS = [
    {
      stack: ["Next.js", "Python", "OR-Tools", "FastAPI", "Supabase", "WhatsApp API"],
      link: "https://github.com/breidam002651-star/cuadra-turnos",
      featured: true,
      es: {
        t: "Cuadra — Malla de Turnos Optimizada",
        d: "Sistema completo de generación y gestión de mallas de turnos para 1 a 300 personas. El horario se calcula con Google OR-Tools (CP-SAT), con frontend en Next.js, backend FastAPI y canal de novedades por WhatsApp que genera propuestas de cambio (nunca reescribe solo).",
        b: [
          "Solver de optimización con OR-Tools que respeta descansos de 12h y resuelve semana a semana para escalar a 300 personas.",
          "Frontend Next.js usable desde el día 1 sin backend; Supabase opcional para multi-usuario y tiempo real.",
          "WhatsApp solo convierte el mensaje en JSON; el coordinador aprueba y el motor reajusta la malla.",
          "Arquitectura separada: Vercel (frontend) + Render/Railway (motor Python) para poder ejecutar OR-Tools."
        ]
      },
      en: {
        t: "Cuadra — Optimized Shift Scheduling",
        d: "Full system to generate and manage shift schedules for 1–300 people. Schedules are computed with Google OR-Tools (CP-SAT), Next.js frontend, FastAPI backend and a WhatsApp channel that creates change proposals (never auto-rewrites the roster).",
        b: [
          "OR-Tools optimization solver that respects 12h rest rules and solves week-by-week to scale to 300 people.",
          "Next.js frontend usable from day one without backend; optional Supabase for multi-user and realtime.",
          "WhatsApp only turns the message into JSON; the coordinator approves and the engine re-optimizes.",
          "Split architecture: Vercel (frontend) + Render/Railway (Python solver) so OR-Tools can run."
        ]
      }
    },
    {
      stack: ["SQL", "Power BI", "Tableau", "Python", "Excel"],
      es: {
        t: "Análisis de Mercado Nacional e Importación de Autopartes",
        d: "Estudio histórico del comportamiento y expansión del consumo de autopartes a nivel nacional por zonas geográficas y referencias clave, definiendo la estrategia comercial y de importación de piezas de alta rotación.",
        b: [
          "Análisis histórico del consumo por zona geográfica y por referencia.",
          "Identificación de las piezas de mayor rotación.",
          "Definición de la estrategia comercial y de importación a partir de los hallazgos."
        ]
      },
      en: {
        t: "National Market Analysis & Auto Parts Import",
        d: "Historical study of how auto parts consumption behaves and expands nationwide, by geographic zone and key part references, defining the commercial and import strategy for high-turnover parts.",
        b: [
          "Historical consumption analysis by geographic zone and part reference.",
          "Identification of the highest-turnover parts.",
          "Commercial and import strategy defined from the findings."
        ]
      }
    },
    {
      stack: ["SQL", "Power BI", "Python", "Microsoft Office"],
      es: {
        t: "Optimización Logística, Transporte y Gestión Operativa",
        d: "Modelo de análisis de datos para la coordinación logística de personal, evaluación de contratos y negociación con transportadores, logrando reducir costos de envío y aumentar la agilidad operativa.",
        b: [
          "Coordinación logística de personal basada en datos.",
          "Evaluación de contratos con transportadores.",
          "Soporte analítico para la negociación, con reducción de costos de envío."
        ]
      },
      en: {
        t: "Logistics, Transport & Operations Optimization",
        d: "Data analysis model for staff logistics coordination, contract evaluation and carrier negotiation, reducing shipping costs and increasing operational speed.",
        b: [
          "Data-driven staff logistics coordination.",
          "Carrier contract evaluation.",
          "Analytical support for negotiation, reducing shipping costs."
        ]
      }
    },
    {
      stack: ["Python", "Docker", "n8n", "GitHub", "Claude", "GPT-4", "DeepSeek", "Grok", "Gemini"],
      es: {
        t: "Flujos de Automatización y Revisión de Código Asistida por IA",
        d: "Implementación de flujos automatizados para tareas analíticas repetitivas y revisión de código (incluyendo Java), integrando contenedores y modelos de IA para acelerar entregas y reducir errores de ejecución.",
        b: [
          "Automatización de tareas analíticas repetitivas.",
          "Revisión de código asistida por IA, incluyendo Java.",
          "Contenedores (Docker) y APIs de IA integrados en el flujo de trabajo."
        ]
      },
      en: {
        t: "Automation Workflows & AI-Assisted Code Review",
        d: "Automated workflows for repetitive analytical tasks and code review (including Java), integrating containers and AI models to speed up delivery and reduce execution errors.",
        b: [
          "Automation of repetitive analytical tasks.",
          "AI-assisted code review, including Java.",
          "Containers (Docker) and AI APIs integrated into the workflow."
        ]
      }
    }
  ];

  const DEFAULT_STACK = [
    { es: "Análisis y Visualización", en: "Analytics & Visualization", items: ["SQL", "Power BI", "Tableau", "Excel"] },
    { es: "Programación y Contenedores", en: "Programming & Containers", items: ["Python", "Java (Code Review)", "Docker", "GitHub", "Next.js"] },
    { es: "Optimización & Backend", en: "Optimization & Backend", items: ["OR-Tools", "FastAPI", "Supabase"] },
    { es: "Cloud, Big Data & Automatización", en: "Cloud, Big Data & Automation", learning: true, items: ["Databricks", "Microsoft Fabric", "Azure", "AWS", "n8n"] },
    { es: "Ecosistema IA", en: "AI Ecosystem", items: ["Claude", "ChatGPT (GPT-4)", "DeepSeek", "Grok", "Gemini"] }
  ];

  const I18N = {
    es: {
      nav_about: "Sobre mí", nav_projects: "Proyectos", nav_stack: "Stack", nav_contact: "Contacto",
      hero_kicker: "Portafolio profesional",
      hero_title: "Analista de Datos | BI, Automatización & Optimización Operativa",
      hero_sub: "Transformo datos en decisiones de negocio y elimino cuellos de botella operativos. Combino análisis profundo, automatización e ingeniería de optimización para que la operación gane velocidad y control.",
      cta_projects: "Ver Proyectos", cta_wa: "Contactar por WhatsApp", cta_cv: "Descargar CV ATS",
      about_h: "Sobre mí",
      about_p1: "Mi mayor valor no se limita al análisis de indicadores (BI). Entiendo cómo se ejecuta el trabajo en la operación real, y eso me permite detectar fallas que los tableros no muestran.",
      about_p2: "Con ese contexto optimizo procesos, diseño sistemas de decisión y automatizo lo repetitivo: primero observo la operación, luego miro los datos y construyo la solución.",
      lang_h: "Idiomas", lang_es: "Español", lang_es_l: "Nativo", lang_en: "Inglés", lang_en_l: "A2 · Lectura técnica y documentación",
      proj_h: "Proyectos destacados", view: "Ver caso de estudio", m_approach: "Alcance",
      stack_h: "Stack tecnológico y herramientas",
      contact_h: "Contacto", contact_p: "¿Tienes un proceso lento, una malla de turnos compleja o datos sin explotar? Escríbeme y lo revisamos.",
      mail_l: "Correo", copy: "Copiar correo", copied: "Correo copiado al portapapeles", copyfail: "No se pudo copiar. Cópialo manualmente.",
      learning: "En formación",
      stats_visits: "visitas", stats_scroll: "scroll",
      impact: ["Optimización de turnos", "BI + Operación", "Automatización con IA"]
    },
    en: {
      nav_about: "About", nav_projects: "Projects", nav_stack: "Stack", nav_contact: "Contact",
      hero_kicker: "Professional portfolio",
      hero_title: "Data Analyst | BI, Automation & Operational Optimization",
      hero_sub: "I turn data into business decisions and remove operational bottlenecks. I combine deep analysis, automation and optimization engineering so operations gain speed and control.",
      cta_projects: "View Projects", cta_wa: "Contact on WhatsApp", cta_cv: "Download ATS CV",
      about_h: "About me",
      about_p1: "My main value goes beyond analyzing indicators (BI). I understand how work is actually executed in real operations, which lets me spot failures that dashboards don't show.",
      about_p2: "With that context I optimize processes, design decision systems and automate what repeats: I observe the operation first, then look at the data, then build the solution.",
      lang_h: "Languages", lang_es: "Spanish", lang_es_l: "Native", lang_en: "English", lang_en_l: "A2 · Technical reading and documentation",
      proj_h: "Featured projects", view: "View case study", m_approach: "Scope",
      stack_h: "Tech stack & tools",
      contact_h: "Contact", contact_p: "Have a slow process, a complex shift roster or untapped data? Write to me and we'll review it.",
      mail_l: "Email", copy: "Copy email", copied: "Email copied to clipboard", copyfail: "Could not copy. Please copy it manually.",
      learning: "Learning",
      stats_visits: "visits", stats_scroll: "scroll",
      impact: ["Shift optimization", "BI + Operations", "AI-powered automation"]
    }
  };

  const EMAIL = "breidam002651@gmail.com";
  const ADMIN_PASS = "002651";
  const COUNT_NAMESPACE = "portfolio-brey";
  const COUNT_KEY = "visits";

  /* ========== STATE ========== */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const store = {
    get: k => { try { return localStorage.getItem(k); } catch { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch {} },
    getJSON: k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
    setJSON: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
  };

  let lang = store.get("lang") || ((navigator.language || "").startsWith("en") ? "en" : "es");
  if (!I18N[lang]) lang = "es";
  let PROJECTS = store.getJSON("projects") || structuredClone(DEFAULT_PROJECTS);
  let STACK = store.getJSON("stack") || structuredClone(DEFAULT_STACK);
  let openIdx = null;
  let editingIdx = null;
  let deepScrolls = +(store.get("deepScrolls") || 0);
  let sessionScrollTracked = false;

  /* ========== RENDER ========== */
  const tag = s => `<span>${s}</span>`;

  function renderImpact() {
    const box = $("#impactBadges");
    if (!box) return;
    box.innerHTML = (I18N[lang].impact || []).map(t => `<span>${t}</span>`).join("");
  }

  function renderProjects() {
    $("#projects").innerHTML = PROJECTS.map((p, i) => `
      <article class="card proj">
        ${p.featured ? `<span class="badge">Featured</span>` : ""}
        <h3>${p[lang].t}</h3>
        <p>${p[lang].d}</p>
        <div class="tags">${(p.stack || []).map(tag).join("")}</div>
        <button class="btn ghost" data-i="${i}">${I18N[lang].view}</button>
      </article>`).join("");
  }

  function renderStack() {
    $("#stackGrid").innerHTML = STACK.map(c => `
      <div class="card cat static">
        <h3>${c[lang]}${c.learning ? `<span class="note">${I18N[lang].learning}</span>` : ""}</h3>
        <div class="tags">${(c.items || []).map(tag).join("")}</div>
      </div>`).join("");
  }

  function fillModal(i) {
    const p = PROJECTS[i];
    $("#mTitle").textContent = p[lang].t;
    $("#mDesc").textContent = p[lang].d;
    $("#mList").innerHTML = (p[lang].b || []).map(x => `<li>${x}</li>`).join("");
    $("#mStack").innerHTML = (p.stack || []).map(tag).join("");
    const links = $("#mLinks");
    if (p.link) {
      links.innerHTML = `<a href="${p.link}" target="_blank" rel="noopener">↗ Ver repositorio</a>`;
    } else {
      links.innerHTML = "";
    }
  }

  function applyLang() {
    document.documentElement.lang = lang;
    $$("[data-i18n]").forEach(el => {
      const key = el.dataset.i18n;
      if (I18N[lang][key] != null) el.textContent = I18N[lang][key];
    });
    $$(".lang button").forEach(b => b.classList.toggle("on", b.dataset.lang === lang));
    renderProjects();
    renderStack();
    renderImpact();
    if (openIdx !== null) fillModal(openIdx);
  }

  /* ========== TOAST ========== */
  let tt;
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(tt);
    tt = setTimeout(() => t.classList.remove("show"), 2400);
  }

  /* ========== VISITS & SCROLL ========== */
  async function trackVisit() {
    try {
      const r = await fetch(`https://api.countapi.xyz/hit/${COUNT_NAMESPACE}/${COUNT_KEY}`);
      const d = await r.json();
      if (d && d.value != null) {
        $("#visitCount").textContent = d.value.toLocaleString();
        const av = $("#adminVisits");
        if (av) av.textContent = d.value.toLocaleString();
      }
    } catch {
      $("#visitCount").textContent = "—";
    }
  }

  function updateScrollStats() {
    const pct = Math.round((deepScrolls / Math.max(1, +(store.get("sessions") || 1))) * 100);
    $("#scrollCount").textContent = pct;
    const as = $("#adminScrolls");
    if (as) as.textContent = pct + "%";
  }

  function onScroll() {
    const h = document.documentElement;
    const scrolled = h.scrollTop || document.body.scrollTop;
    const height = h.scrollHeight - h.clientHeight;
    const pct = height > 0 ? (scrolled / height) * 100 : 0;
    $("#progress").style.width = pct + "%";

    if (!sessionScrollTracked && pct > 55) {
      sessionScrollTracked = true;
      deepScrolls += 1;
      store.set("deepScrolls", deepScrolls);
      const sessions = +(store.get("sessions") || 0) + 1;
      store.set("sessions", sessions);
      updateScrollStats();
    }
  }

  /* ========== CV ATS ========== */
  function buildATSCV() {
    const lines = [];
    lines.push("BREYDER DAMIAN VILLADIEGO DUARTE");
    lines.push("Junior Data Analyst | Business Intelligence & Process Automation");
    lines.push("Bogotá, Colombia");
    lines.push("Email: breidam002651@gmail.com | WhatsApp: +57 321 948 5863");
    lines.push("LinkedIn: linkedin.com/in/breyder | GitHub: github.com/breidam002651-star");
    lines.push("");
    lines.push("SUMMARY");
    lines.push(I18N.en.hero_sub);
    lines.push("");
    lines.push("PROJECTS");
    PROJECTS.forEach(p => {
      lines.push("");
      lines.push(p.en.t.toUpperCase());
      if (p.link) lines.push("Link: " + p.link);
      lines.push(p.en.d);
      (p.en.b || []).forEach(b => lines.push("- " + b));
      lines.push("Tech: " + (p.stack || []).join(", "));
    });
    lines.push("");
    lines.push("TECHNICAL SKILLS");
    STACK.forEach(c => {
      lines.push(c.en + ": " + (c.items || []).join(", ") + (c.learning ? " (learning)" : ""));
    });
    lines.push("");
    lines.push("LANGUAGES");
    lines.push("Spanish: Native");
    lines.push("English: A2 — Technical reading and documentation");
    lines.push("");
    lines.push("---");
    lines.push("Generated from portfolio-brey.vercel.app — ATS-friendly plain text");
    return lines.join("\n");
  }

  function downloadCV() {
    const text = buildATSCV();
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "Breyder_Villadiego_CV_ATS.txt";
    a.click();
    URL.revokeObjectURL(a.href);
    toast(lang === "es" ? "CV descargado" : "CV downloaded");
  }

  /* ========== ADMIN ========== */
  function showAdminLogin() {
    $("#adminLogin").hidden = false;
    $("#adminPanel").hidden = true;
    $("#adminPass").value = "";
    $("#adminModal").showModal();
  }

  function enterAdmin() {
    $("#adminLogin").hidden = true;
    $("#adminPanel").hidden = false;
    renderAdminProjects();
    renderAdminSkills();
    updateScrollStats();
    trackVisit();
  }

  function renderAdminProjects() {
    const list = $("#adminProjectList");
    list.innerHTML = PROJECTS.map((p, i) => `
      <div class="admin-item">
        <span>${p.es.t}${p.featured ? " ★" : ""}</span>
        <div class="actions">
          <button class="btn mini" data-edit="${i}">Editar</button>
          <button class="btn mini" data-del="${i}">Eliminar</button>
        </div>
      </div>`).join("");
  }

  function renderAdminSkills() {
    const list = $("#adminSkillList");
    list.innerHTML = STACK.map((c, i) => `
      <div class="admin-form" style="margin-bottom:1rem;padding-bottom:1rem;border-bottom:1px solid var(--line)">
        <label class="muted small">${c.es} / ${c.en}</label>
        <input data-skill-items="${i}" value="${(c.items || []).join(", ")}">
        <label class="muted small"><input type="checkbox" data-skill-learn="${i}" ${c.learning ? "checked" : ""}> En formación / Learning</label>
      </div>`).join("");
  }

  function openProjectForm(idx = null) {
    editingIdx = idx;
    const form = $("#projectForm");
    form.hidden = false;
    if (idx !== null) {
      const p = PROJECTS[idx];
      $("#pf-title-es").value = p.es.t;
      $("#pf-title-en").value = p.en.t;
      $("#pf-desc-es").value = p.es.d;
      $("#pf-desc-en").value = p.en.d;
      $("#pf-bullets-es").value = (p.es.b || []).join(" | ");
      $("#pf-bullets-en").value = (p.en.b || []).join(" | ");
      $("#pf-stack").value = (p.stack || []).join(", ");
      $("#pf-link").value = p.link || "";
    } else {
      ["pf-title-es","pf-title-en","pf-desc-es","pf-desc-en","pf-bullets-es","pf-bullets-en","pf-stack","pf-link"].forEach(id => $(`#${id}`).value = "");
    }
  }

  function saveProject() {
    const obj = {
      stack: $("#pf-stack").value.split(",").map(s => s.trim()).filter(Boolean),
      link: $("#pf-link").value.trim() || undefined,
      featured: editingIdx === 0 || (editingIdx === null && PROJECTS.length === 0),
      es: {
        t: $("#pf-title-es").value.trim(),
        d: $("#pf-desc-es").value.trim(),
        b: $("#pf-bullets-es").value.split("|").map(s => s.trim()).filter(Boolean)
      },
      en: {
        t: $("#pf-title-en").value.trim(),
        d: $("#pf-desc-en").value.trim(),
        b: $("#pf-bullets-en").value.split("|").map(s => s.trim()).filter(Boolean)
      }
    };
    if (!obj.es.t || !obj.en.t) {
      toast("Título ES y EN son obligatorios");
      return;
    }
    if (editingIdx !== null) PROJECTS[editingIdx] = obj;
    else PROJECTS.push(obj);
    store.setJSON("projects", PROJECTS);
    $("#projectForm").hidden = true;
    renderAdminProjects();
    renderProjects();
    toast("Proyecto guardado");
  }

  function saveSkills() {
    $$("[data-skill-items]").forEach(inp => {
      const i = +inp.dataset.skillItems;
      STACK[i].items = inp.value.split(",").map(s => s.trim()).filter(Boolean);
    });
    $$("[data-skill-learn]").forEach(chk => {
      const i = +chk.dataset.skillLearn;
      STACK[i].learning = chk.checked;
    });
    store.setJSON("stack", STACK);
    renderStack();
    toast("Skills actualizados");
  }

  function exportData() {
    const data = { PROJECTS, STACK };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "portfolio-data-export.json";
    a.click();
    URL.revokeObjectURL(a.href);
    toast("JSON exportado — pégalo en el repo si quieres persistir");
  }

  /* ========== EVENTS ========== */
  $$(".lang button").forEach(b => b.addEventListener("click", () => {
    lang = b.dataset.lang;
    store.set("lang", lang);
    applyLang();
  }));

  const modal = $("#modal");
  $("#projects").addEventListener("click", e => {
    const b = e.target.closest("button[data-i]");
    if (!b) return;
    openIdx = +b.dataset.i;
    fillModal(openIdx);
    modal.showModal();
  });
  const closeModal = () => modal.close();
  $("#mClose").addEventListener("click", closeModal);
  modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
  modal.addEventListener("close", () => { openIdx = null; });

  $("#copyMail").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      toast(I18N[lang].copied);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = EMAIL;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); toast(I18N[lang].copied); }
      catch { toast(I18N[lang].copyfail); }
      ta.remove();
    }
  });

  $("#btnCV").addEventListener("click", downloadCV);

  const burger = $("#burger"), menu = $("#menu");
  burger.addEventListener("click", () => {
    const o = menu.classList.toggle("open");
    burger.setAttribute("aria-expanded", o);
  });
  menu.addEventListener("click", e => {
    if (e.target.tagName === "A") {
      menu.classList.remove("open");
      burger.setAttribute("aria-expanded", false);
    }
  });

  /* Admin events */
  $("#adminBtn").addEventListener("click", showAdminLogin);
  $("#adminClose").addEventListener("click", () => $("#adminModal").close());
  $("#adminModal").addEventListener("click", e => { if (e.target === $("#adminModal")) $("#adminModal").close(); });

  $("#adminLoginBtn").addEventListener("click", () => {
    if ($("#adminPass").value === ADMIN_PASS) enterAdmin();
    else toast("Contraseña incorrecta");
  });
  $("#adminPass").addEventListener("keydown", e => {
    if (e.key === "Enter") $("#adminLoginBtn").click();
  });

  $("#logoutBtn").addEventListener("click", () => {
    $("#adminModal").close();
    toast("Sesión cerrada");
  });

  $$(".admin-tabs .tab").forEach(t => t.addEventListener("click", () => {
    $$(".admin-tabs .tab").forEach(x => x.classList.remove("on"));
    t.classList.add("on");
    $$(".tab-panel").forEach(p => p.hidden = true);
    $(`#tab-${t.dataset.tab}`).hidden = false;
  }));

  $("#addProjectBtn").addEventListener("click", () => openProjectForm(null));
  $("#cancelProjectBtn").addEventListener("click", () => { $("#projectForm").hidden = true; });
  $("#saveProjectBtn").addEventListener("click", saveProject);

  $("#adminProjectList").addEventListener("click", e => {
    const edit = e.target.closest("[data-edit]");
    const del = e.target.closest("[data-del]");
    if (edit) openProjectForm(+edit.dataset.edit);
    if (del) {
      if (confirm("¿Eliminar este proyecto?")) {
        PROJECTS.splice(+del.dataset.del, 1);
        store.setJSON("projects", PROJECTS);
        renderAdminProjects();
        renderProjects();
        toast("Proyecto eliminado");
      }
    }
  });

  $("#saveSkillsBtn").addEventListener("click", saveSkills);
  $("#exportDataBtn").addEventListener("click", exportData);
  $("#genCVBtn").addEventListener("click", downloadCV);
  $("#genCVPreview").addEventListener("click", () => {
    const pre = $("#cvPreview");
    pre.hidden = !pre.hidden;
    if (!pre.hidden) pre.textContent = buildATSCV();
  });

  /* Scroll & init */
  window.addEventListener("scroll", onScroll, { passive: true });
  $("#yr").textContent = new Date().getFullYear();
  applyLang();
  trackVisit();
  updateScrollStats();
  onScroll();
})();
