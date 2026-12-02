/* ==========================================================
   EXTRA CARE CONTRACTORS - site script
   Company details used by the quotation form and the chat box.
   Change them here (and in the HTML pages, which show the same details).
   ========================================================== */
const ECCO = {
  whatsapp: "263785404363",            // WhatsApp number, no + or spaces
  whatsappShow: "+263 78 540 4363",
  call: "+263 77 220 7425",
  callLink: "+263772207425",
  third: "+263 71 565 2954",
  email: "extracarecontractors2013@gmail.com",
  address: "53 Market Street, Eastlea, Harare",
  hours: "Open 24 hours",
  formed: "14 March 2020"
};

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const wa = text => "https://wa.me/" + ECCO.whatsapp + "?text=" + encodeURIComponent(text);

/* ---------- mobile menu ---------- */
const mb = $("#mb"), nav = $("#nav");
if (mb) mb.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  mb.setAttribute("aria-expanded", open);
});

/* ---------- parallax: backgrounds drift slower than the page ---------- */
const layers = $$("[data-parallax]");
function parallax() {
  const vh = innerHeight;
  layers.forEach(el => {
    const host = el.parentElement.getBoundingClientRect();
    if (host.bottom < -200 || host.top > vh + 200) return;
    const offset = (host.top + host.height / 2 - vh / 2) * -0.18;
    el.style.transform = "translate3d(0," + offset.toFixed(1) + "px,0)";
  });
}
if (!reduce && layers.length) {
  addEventListener("scroll", () => requestAnimationFrame(parallax), { passive: true });
  addEventListener("resize", parallax);
  parallax();
}

/* ---------- pictures: green panel wipes off as each one scrolls into view ---------- */
const pics = $$(".pic");
if ("IntersectionObserver" in window && !reduce) {
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: 0.2 });
  pics.forEach(p => io.observe(p));
} else pics.forEach(p => p.classList.add("in"));

/* ---------- project filter ---------- */
$$(".fl button").forEach(b => b.addEventListener("click", () => {
  $$(".fl button").forEach(x => x.classList.remove("on"));
  b.classList.add("on");
  $$(".proj").forEach(p => p.hidden = b.dataset.f !== "all" && p.dataset.k !== b.dataset.f);
}));

/* ---------- photo viewer ---------- */
const lb = $("#lb");
if (lb) {
  $$(".gal .pic").forEach(p => p.addEventListener("click", () => {
    $("img", lb).src = $("img", p).src;
    $("img", lb).alt = $("img", p).alt;
    $("figcaption", lb).textContent = $("figcaption", p).textContent;
    lb.hidden = false;
  }));
  lb.addEventListener("click", () => lb.hidden = true);
  addEventListener("keydown", e => { if (e.key === "Escape") lb.hidden = true; });
}


/* ---------- home project cards: reveal on scroll and open full details ---------- */
const projectTiles = $$(".project-tile");
if (projectTiles.length) {
  if ("IntersectionObserver" in window && !reduce) {
    const projectReveal = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("revealed"); projectReveal.unobserve(entry.target); }
    }), { threshold: .28 });
    projectTiles.forEach(tile => projectReveal.observe(tile));
  } else projectTiles.forEach(tile => tile.classList.add("revealed"));

  const dialog = $("#project-dialog");
  const dialogImage = $("#project-dialog-image");
  const dialogTitle = $("#project-dialog-title");
  const dialogDescription = $("#project-dialog-description");
  const dialogKicker = $("#project-dialog-kicker");
  const closeDialog = $(".project-dialog-close", dialog);
  const projectDetails = {
    management: {
      title: "Project planning and site inspection",
      kicker: "Planning · Coordination · Quality focus",
      image: "images/home-story-management.jpg",
      alt: "Construction professionals and a site representative reviewing a project",
      description: `<p class="detail-subtitle">Working together from the start</p><p>Successful construction begins with a shared understanding of the work. Project discussions and site inspections give the people involved an opportunity to review requirements, discuss the next steps and raise questions.</p><p class="detail-subtitle">Clear communication</p><p>We value open communication between clients, site representatives and our team. Keeping everyone informed helps align expectations as work progresses.</p><p class="detail-subtitle">Our approach</p><p>Extra Care Contractors focuses on professional conduct, careful coordination and quality workmanship throughout each project.</p>`
    },
    construction: {
      title: "Construction and installation work",
      kicker: "On-site work · Ceilings · Partitions",
      image: "images/home-story-construction.jpg",
      alt: "Construction team installing metal framing inside a commercial building",
      description: `<p class="detail-subtitle">Work in progress</p><p>Our construction teams carry out practical installation work on site, preparing spaces for the next stages of a project. The photograph shows metal framing being handled and installed inside a commercial building.</p><p class="detail-subtitle">Ceilings and partitions</p><p>We provide ceiling and partition solutions for homes and commercial buildings, including the framing work needed to shape interior spaces.</p><p class="detail-subtitle">Safety and workmanship</p><p>We aim to maintain an organised work area, use appropriate protective equipment and pay attention to detail as the work moves forward.</p>`
    },
    carpentry: {
      title: "Carpentry and timber workmanship",
      kicker: "Carpentry · Roofing · Attention to detail",
      image: "images/home-story-carpentry.jpg",
      alt: "A construction worker measuring and cutting timber",
      description: `<p class="detail-subtitle">Careful preparation</p><p>Good carpentry depends on accurate measuring, careful cutting and fitting. Each piece needs to be prepared with the intended use and overall finish in mind.</p><p class="detail-subtitle">Roofing and timber work</p><p>Roofing is one of Extra Care Contractors’ services. Our work includes timber roof trusses and roof sheeting, with attention to the quality of the materials and the installation process.</p><p class="detail-subtitle">A focus on finish</p><p>We value practical skill, safe working methods and consistent workmanship from preparation through to completion.</p>`
    },
    supervision: {
      title: "Site supervision and client communication",
      kicker: "People · Site supervision · Customer focus",
      image: "images/home-story-supervision.jpg",
      alt: "A site supervisor speaking with a construction team member",
      description: `<p class="detail-subtitle">Keeping people connected</p><p>Site supervision brings the work team and project representatives together to discuss progress, clarify instructions and address questions as they arise.</p><p class="detail-subtitle">Customer-focused service</p><p>We believe listening to clients and maintaining clear communication are important parts of delivering a project. Site conversations help everyone understand what is happening and what comes next.</p><p class="detail-subtitle">Working with care</p><p>Our aim is to deliver reliable construction services through teamwork, responsibility and respect for the people involved in every project.</p>`
    }
  };
  let lastProjectTrigger = null;
  const hideProjectDialog = () => { dialog.hidden = true; document.body.style.overflow = ""; if (lastProjectTrigger) lastProjectTrigger.focus(); };
  projectTiles.forEach(tile => tile.addEventListener("click", () => {
    const detail = projectDetails[tile.dataset.project];
    if (!detail) return;
    lastProjectTrigger = tile;
    dialogImage.src = detail.image;
    dialogImage.alt = detail.alt;
    dialogTitle.textContent = detail.title;
    dialogKicker.textContent = detail.kicker;
    dialogDescription.innerHTML = detail.description;
    dialog.hidden = false;
    document.body.style.overflow = "hidden";
    closeDialog.focus();
  }));
  closeDialog.addEventListener("click", hideProjectDialog);
  dialog.addEventListener("click", e => { if (e.target === dialog) hideProjectDialog(); });
  addEventListener("keydown", e => { if (e.key === "Escape" && !dialog.hidden) hideProjectDialog(); });
}

/* ---------- quotation form: opens WhatsApp or the email app with the details filled in ---------- */
const qf = $("#qform");
if (qf) {
  const build = () => {
    const d = new FormData(qf);
    return "Hello Extra Care Contractors, I would like a quotation.\n" +
      "Name: " + d.get("name") + "\n" +
      "Phone: " + d.get("phone") + "\n" +
      "Type of job: " + d.get("job") + "\n" +
      "Location: " + d.get("place") + "\n" +
      "Details: " + (d.get("details") || "-");
  };
  qf.addEventListener("submit", e => {
    e.preventDefault();
    // Also save the request on the company server when it is running (WhatsApp/email still open as before)
    fetch("/api/enquiries", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(new FormData(qf))) }).catch(() => {});
    const how = e.submitter ? e.submitter.value : "wa";
    if (how === "mail") {
      location.href = "mailto:" + ECCO.email + "?subject=" +
        encodeURIComponent("Quotation request: " + qf.job.value + " in " + qf.place.value) +
        "&body=" + encodeURIComponent(build());
    } else window.open(wa(build()), "_blank", "noopener");
  });
}

/* ==========================================================
   CHAT ASSISTANT (ready-made answers + WhatsApp handoff)
   It answers from the company information below. When it does not
   know, it sends the visitor's question to the company WhatsApp.
   To add an answer, add a new line to ANSWERS.
   ========================================================== */
const SERVICES = "Roofing (timber roof trusses and roof sheeting)\nRenovations (full home, interior remodelling, kitchen, room extension, exterior)\nCeiling and partitions\nPainting\nTiling (floor and wall)\nGeneral construction\nMaintenance";
const ANSWERS = [
  { k: ["hello", "hi ", "hey", "good morning", "good afternoon", "good evening", "howdy"], a: "Hello, welcome to Extra Care Contractors. We construct, we deliver! What would you like to know?" },
  { k: ["service", "what do you do", "what can you", "offer", "do you do"], a: "Here is what we do:\n" + SERVICES + "\n\nTell me which one you need and I will give you the details." },
  { k: ["roof", "truss", "sheeting", "timber"], a: "Roofing: we build timber roof trusses and fit roof sheeting. You can see our roofing work on the Our projects page (Stonridge and Glenwood Park).\n\nTo get a quotation, send us the job type and location on the Contact us page." },
  { k: ["renovat", "kitchen", "remodel", "extension", "extend", "exterior"], a: "Renovations: full home renovation, interior remodelling, kitchen renovation, room extension and exterior renovation. Request a quotation and tell us which one you need." },
  { k: ["ceiling", "partition", "gypsum", "drywall"], a: "Ceilings and partitions for homes and commercial buildings. See the steel framing work at East View on our projects page." },
  { k: ["paint"], a: "Yes, we do professional painting for new and renovated spaces." },
  { k: ["tile", "tiling"], a: "Yes, we do floor and wall tiling." },
  { k: ["maintenance", "repair", "fix", "leak"], a: "Yes, maintenance is part of our service, keeping buildings in good condition after they are built. Tell us what needs attention through the quotation form or on WhatsApp." },
  { k: ["general construction", "build a house", "new house", "construct", "building work"], a: "Yes. General construction is one of our services: we turn your idea into a finished building. Send us the job type and location and we will come back to you." },
  { k: ["quote", "quotation", "price", "cost", "how much", "estimate", "pricing", "rate"], a: "We price each job after we know the type of work and where it is. Fill in the quotation form (job type, location, your phone number) and we will contact you.\n\nQuotation form: contact.html#quote\nOr send it straight to WhatsApp: " + ECCO.whatsappShow },
  { k: ["where", "address", "location", "office", "find you", "eastlea", "harare", "directions"], a: "Our office is at " + ECCO.address + "." },
  { k: ["hour", "open", "close", "24", "time", "available", "weekend", "sunday"], a: "We are open 24 hours. Call or WhatsApp any time." },
  { k: ["phone", "call", "number", "contact", "whatsapp", "reach"], a: "Call: " + ECCO.call + "\nWhatsApp: " + ECCO.whatsappShow + "\nAlso: " + ECCO.third + "\nEmail: " + ECCO.email },
  { k: ["email", "mail"], a: "Our email is " + ECCO.email + "." },
  { k: ["facebook", "tiktok", "social", "instagram"], a: "Find us on Facebook as Extra Care Contractors and on TikTok as extracarecontractors." },
  { k: ["since", "history", "started", "founded", "formed", "how long", "years", "2020", "experience"], a: "Extra Care Contractors was formed on 14 March 2020. We believe construction is about building trust, creating opportunities, improving communities and shaping the future." },
  { k: ["who are you", "about", "company", "who we"], a: "Extra Care Contractors is a construction company formed on 14 March 2020. We deliver construction solutions through professional expertise, quality workmanship, innovation and responsible project management. Read more on the Who we are page." },
  { k: ["mission"], a: "Our mission: to deliver exceptional construction solutions through professional expertise, quality workmanship, innovation and responsible project management." },
  { k: ["vision"], a: "Our vision: to become one of Zimbabwe's most respected and recognised construction companies, expanding across Africa and beyond." },
  { k: ["value", "principle"], a: "Our eight core values: Excellence, Integrity, Reliability, Customer Focus, Safety and Responsibility, Innovation, Teamwork, and Growth and Sustainability." },
  { k: ["safe", "safety", "helmet"], a: "Safety and responsibility is one of our core values. We protect our workforce, clients, communities and the environment through responsible construction practices." },
  { k: ["sustain", "environment", "green"], a: "We pursue long-term growth while creating lasting value for clients, employees, partners and communities, and we offer reliable, cost-effective and sustainable construction services." },
  { k: ["project", "portfolio", "work you", "stonridge", "glenwood", "east view", "ashdon", "seke", "rugare"], a: "Some of our project locations:\nStonridge\nGlenwood Park\nEast View\nAshdon Park\nSeke\nRugare\n\nSee the photos on the Our projects page." },
  { k: ["career", "job", "vacanc", "hiring", "employ"], a: "For work opportunities, please message us on WhatsApp at " + ECCO.whatsappShow + " or email " + ECCO.email + "." },
  { k: ["thank", "thanks", "cheers"], a: "You are welcome. Anything else I can help with?" },
  { k: ["bye", "goodbye"], a: "Goodbye, and thank you for visiting Extra Care Contractors." }
];
const CHIPS = ["What do you do?", "Get a quotation", "Where are you?", "Opening hours", "Phone numbers", "Our projects"];

function reply(q) {
  const t = " " + q.toLowerCase() + " ";
  let best = null, score = 0;
  ANSWERS.forEach(x => {
    const s = x.k.reduce((n, w) => n + (t.includes(w) ? w.length : 0), 0);
    if (s > score) { score = s; best = x; }
  });
  return best ? { text: best.a } : {
    text: "I do not have an answer for that yet, but our team does. Tap the link to send your question to us on WhatsApp.",
    link: wa("Hello Extra Care Contractors. My question: " + q), label: "Send my question on WhatsApp"
  };
}

function buildChat() {
  const btn = document.createElement("button");
  btn.className = "chat-b"; btn.type = "button"; btn.textContent = "Chat with us";
  btn.setAttribute("aria-label", "Open chat assistant");
  const box = document.createElement("section");
  box.className = "chat"; box.hidden = true; box.setAttribute("aria-label", "Chat assistant");
  box.innerHTML =
    '<header><div><b>Extra Care Contractors</b><small>Ask us anything. ' + ECCO.hours + '</small></div>' +
    '<button type="button" aria-label="Close chat">&times;</button></header>' +
    '<div class="msgs" aria-live="polite"></div><div class="chips"></div>' +
    '<form><input type="text" placeholder="Type your question" aria-label="Your question" autocomplete="off"><button>Send</button></form>';
  document.body.append(btn, box);
  const msgs = $(".msgs", box), input = $("input", box);

  const add = (who, text, link, label) => {
    const m = document.createElement("div");
    m.className = "m " + who; m.textContent = text;
    if (link) {
      m.append(document.createElement("br"));
      const a = document.createElement("a");
      a.href = link; a.target = "_blank"; a.rel = "noopener"; a.textContent = label;
      m.append(a);
    }
    // turn the quotation page mention into a real link
    if (who === "bot" && text.includes("contact.html#quote")) {
      m.innerHTML = m.innerHTML.replace("contact.html#quote", '<a href="contact.html#quote">Open the quotation form</a>');
    }
    msgs.append(m); msgs.scrollTop = msgs.scrollHeight;
  };
  const ask = q => {
    add("me", q);
    setTimeout(() => { const r = reply(q); add("bot", r.text, r.link, r.label); }, 350);
  };
  CHIPS.forEach(c => {
    const b = document.createElement("button");
    b.type = "button"; b.textContent = c; b.addEventListener("click", () => ask(c));
    $(".chips", box).append(b);
  });
  $("form", box).addEventListener("submit", e => {
    e.preventDefault();
    const q = input.value.trim(); if (!q) return;
    input.value = ""; ask(q);
  });
  const open = () => {
    box.hidden = false; btn.hidden = true;
    if (!msgs.children.length) add("bot", "Hello, I am the Extra Care Contractors assistant. Ask me about our services, quotations, location or opening hours.");
    input.focus();
  };
  btn.addEventListener("click", open);
  $("header button", box).addEventListener("click", () => { box.hidden = true; btn.hidden = false; btn.focus(); });
}
buildChat();

/* ---------- sustainability ring draws itself in when it scrolls into view ---------- */
const ring = $(".ring");
if (ring) {
  if (reduce || !("IntersectionObserver" in window)) ring.classList.add("in");
  else new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { ring.classList.add("in"); o.disconnect(); } }), { threshold: .3 }).observe(ring);
}

/* ---------- hero video: pause button (and no autoplay when the visitor prefers reduced motion) ---------- */
const hv = $(".bgvid"), vt = $("#vtoggle");
if (hv && vt) {
  const sync = () => { vt.textContent = hv.paused ? "Play video" : "Pause video"; vt.setAttribute("aria-label", hv.paused ? "Play background video" : "Pause background video"); };
  if (reduce) { hv.pause(); hv.removeAttribute("autoplay"); }
  sync();
  vt.addEventListener("click", () => { hv.paused ? hv.play() : hv.pause(); sync(); });
  hv.addEventListener("play", sync); hv.addEventListener("pause", sync);
}
