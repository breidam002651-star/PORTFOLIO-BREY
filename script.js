(() => {
  const I18N = {
    es: {
      nav_about:"Sobre mí", nav_projects:"Proyectos", nav_stack:"Stack", nav_contact:"Contacto",
      hero_kicker:"Portafolio profesional",
      hero_title:"Analista de Datos Junior | Business Intelligence & Automatización de Procesos",
      hero_sub:"Transformo datos en decisiones estratégicas de negocio y detecto cuellos de botella operativos en la ejecución diaria mediante análisis profundo, automatización y revisión de código.",
      cta_projects:"Ver Proyectos", cta_wa:"Contactar por WhatsApp",
      about_h:"Sobre mí",
      about_p1:"Mi mayor valor no se limita al análisis de indicadores de negocio (BI). Entiendo cómo se ejecuta el trabajo en la operación real, y eso me permite detectar fallas que los tableros no muestran.",
      about_p2:"Con ese contexto optimizo procesos repetitivos, mejoro la rentabilidad y gano agilidad operativa: primero observo la operación, luego miro los datos y automatizo lo que se repite.",
      lang_h:"Idiomas", lang_es:"Español", lang_es_l:"Nativo", lang_en:"Inglés", lang_en_l:"A2 · Lectura técnica y documentación",
      proj_h:"Proyectos destacados", view:"Ver caso de estudio", m_approach:"Alcance",
      stack_h:"Stack tecnológico y herramientas",
      contact_h:"Contacto", contact_p:"¿Tienes un proceso lento o datos sin explotar? Escríbeme y lo revisamos.",
      mail_l:"Correo", copy:"Copiar correo", copied:"Correo copiado al portapapeles", copyfail:"No se pudo copiar. Cópialo manualmente.",
      learning:"En formación"
    },
    en: {
      nav_about:"About", nav_projects:"Projects", nav_stack:"Stack", nav_contact:"Contact",
      hero_kicker:"Professional portfolio",
      hero_title:"Junior Data Analyst | Business Intelligence & Process Automation",
      hero_sub:"I turn data into strategic business decisions and find operational bottlenecks in day-to-day execution through deep analysis, automation and code review.",
      cta_projects:"View Projects", cta_wa:"Contact on WhatsApp",
      about_h:"About me",
      about_p1:"My main value goes beyond analyzing business indicators (BI). I understand how work is actually executed in real operations, which lets me spot failures that dashboards don't show.",
      about_p2:"With that context I optimize repetitive processes, improve profitability and increase operational speed: I observe the operation first, then look at the data, then automate what repeats.",
      lang_h:"Languages", lang_es:"Spanish", lang_es_l:"Native", lang_en:"English", lang_en_l:"A2 · Technical reading and documentation",
      proj_h:"Featured projects", view:"View case study", m_approach:"Scope",
      stack_h:"Tech stack & tools",
      contact_h:"Contact", contact_p:"Have a slow process or untapped data? Write to me and we'll review it.",
      mail_l:"Email", copy:"Copy email", copied:"Email copied to clipboard", copyfail:"Could not copy. Please copy it manually.",
      learning:"Learning"
    }
  };

  const PROJECTS = [
    { stack:["SQL","Power BI","Tableau","Python","Excel"],
      es:{ t:"Análisis de Mercado Nacional e Importación de Autopartes",
        d:"Estudio histórico del comportamiento y expansión del consumo de autopartes a nivel nacional por zonas geográficas y referencias clave, definiendo la estrategia comercial y de importación de piezas de alta rotación.",
        b:["Análisis histórico del consumo por zona geográfica y por referencia.","Identificación de las piezas de mayor rotación.","Definición de la estrategia comercial y de importación a partir de los hallazgos."] },
      en:{ t:"National Market Analysis & Auto Parts Import",
        d:"Historical study of how auto parts consumption behaves and expands nationwide, by geographic zone and key part references, defining the commercial and import strategy for high-turnover parts.",
        b:["Historical consumption analysis by geographic zone and part reference.","Identification of the highest-turnover parts.","Commercial and import strategy defined from the findings."] } },
    { stack:["SQL","Power BI","Python","Microsoft Office"],
      es:{ t:"Optimización Logística, Transporte y Gestión Operativa",
        d:"Modelo de análisis de datos para la coordinación logística de personal, evaluación de contratos y negociación con transportadores, logrando reducir costos de envío y aumentar la agilidad operativa.",
        b:["Coordinación logística de personal basada en datos.","Evaluación de contratos con transportadores.","Soporte analítico para la negociación, con reducción de costos de envío."] },
      en:{ t:"Logistics, Transport & Operations Optimization",
        d:"Data analysis model for staff logistics coordination, contract evaluation and carrier negotiation, reducing shipping costs and increasing operational speed.",
        b:["Data-driven staff logistics coordination.","Carrier contract evaluation.","Analytical support for negotiation, reducing shipping costs."] } },
    { stack:["Python","Docker","n8n","GitHub","Claude","GPT-4","DeepSeek","Grok","Gemini"],
      es:{ t:"Flujos de Automatización y Revisión de Código Asistida por IA",
        d:"Implementación de flujos automatizados para tareas analíticas repetitivas y revisión de código (incluyendo Java), integrando contenedores y modelos de IA para acelerar entregas y reducir errores de ejecución.",
        b:["Automatización de tareas analíticas repetitivas.","Revisión de código asistida por IA, incluyendo Java.","Contenedores (Docker) y APIs de IA integrados en el flujo de trabajo."] },
      en:{ t:"Automation Workflows & AI-Assisted Code Review",
        d:"Automated workflows for repetitive analytical tasks and code review (including Java), integrating containers and AI models to speed up delivery and reduce execution errors.",
        b:["Automation of repetitive analytical tasks.","AI-assisted code review, including Java.","Containers (Docker) and AI APIs integrated into the workflow."] } }
  ];

  const STACK = [
    { es:"Análisis y Visualización", en:"Analytics & Visualization", items:["SQL","Power BI","Tableau","Excel Avanzado / Advanced Excel"] },
    { es:"Programación y Contenedores", en:"Programming & Containers", items:["Python (Básico/Automatización)","Java (Code Review)","Docker","GitHub"] },
    { es:"Cloud, Big Data & Automatización", en:"Cloud, Big Data & Automation", learning:true, items:["Databricks","Microsoft Fabric","Azure","AWS","n8n"] },
    { es:"Ecosistema IA", en:"AI Ecosystem", items:["Claude","ChatGPT (GPT-4)","DeepSeek API","Grok","Gemini"] }
  ];
  STACK[0].items[3] = "Excel";
  STACK[1].items[0] = "Python";

  const EMAIL = "breidam002651@gmail.com";
  const $ = (s, r = document) => r.querySelector(s);
  const store = { get: () => { try { return localStorage.getItem("lang"); } catch { return null; } },
                  set: v => { try { localStorage.setItem("lang", v); } catch {} } };
  let lang = store.get() || ((navigator.language || "").startsWith("en") ? "en" : "es");
  if (!I18N[lang]) lang = "es";
  let openIdx = null;

  const tag = s => `<span>${s}</span>`;

  function renderProjects() {
    $("#projects").innerHTML = PROJECTS.map((p, i) => `
      <article class="card proj">
        <h3>${p[lang].t}</h3>
        <p>${p[lang].d}</p>
        <div class="tags">${p.stack.map(tag).join("")}</div>
        <button class="btn ghost" data-i="${i}">${I18N[lang].view}</button>
      </article>`).join("");
  }
  function renderStack() {
    $("#stackGrid").innerHTML = STACK.map(c => `
      <div class="card cat static">
        <h3>${c[lang]}${c.learning ? `<span class="note">${I18N[lang].learning}</span>` : ""}</h3>
        <div class="tags">${c.items.map(tag).join("")}</div>
      </div>`).join("");
  }
  function fillModal(i) {
    const p = PROJECTS[i];
    $("#mTitle").textContent = p[lang].t;
    $("#mDesc").textContent = p[lang].d;
    $("#mList").innerHTML = p[lang].b.map(x => `<li>${x}</li>`).join("");
    $("#mStack").innerHTML = p.stack.map(tag).join("");
  }
  function applyLang() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = I18N[lang][el.dataset.i18n]; });
    document.querySelectorAll(".lang button").forEach(b => b.classList.toggle("on", b.dataset.lang === lang));
    renderProjects(); renderStack();
    if (openIdx !== null) fillModal(openIdx);
  }

  let tt;
  function toast(msg) {
    const t = $("#toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(tt); tt = setTimeout(() => t.classList.remove("show"), 2200);
  }

  document.querySelectorAll(".lang button").forEach(b => b.addEventListener("click", () => {
    lang = b.dataset.lang; store.set(lang); applyLang();
  }));

  const modal = $("#modal");
  $("#projects").addEventListener("click", e => {
    const b = e.target.closest("button[data-i]"); if (!b) return;
    openIdx = +b.dataset.i; fillModal(openIdx); modal.showModal();
  });
  const closeModal = () => modal.close();
  $("#mClose").addEventListener("click", closeModal);
  modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
  modal.addEventListener("close", () => { openIdx = null; });

  $("#copyMail").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(EMAIL); toast(I18N[lang].copied); }
    catch {
      const ta = document.createElement("textarea"); ta.value = EMAIL; document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); toast(I18N[lang].copied); } catch { toast(I18N[lang].copyfail); }
      ta.remove();
    }
  });

  const burger = $("#burger"), menu = $("#menu");
  burger.addEventListener("click", () => {
    const o = menu.classList.toggle("open"); burger.setAttribute("aria-expanded", o);
  });
  menu.addEventListener("click", e => { if (e.target.tagName === "A") { menu.classList.remove("open"); burger.setAttribute("aria-expanded", false); } });

  $("#yr").textContent = new Date().getFullYear();
  applyLang();
})();
