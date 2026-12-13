// =========================================================================
// SPHERE LAB — SHARED MULTI-PAGE NAVIGATION, SEARCH MODAL & FOOTER
// =========================================================================

(function () {
  const D = window.SPHERE_DATA;
  const page = document.body.dataset.page || "home";

  function navCls(key) {
    return page === key
      ? "text-white font-bold border-b-2 border-amber-400 pb-1"
      : "text-soil-100 hover:text-white transition pb-1 border-b-2 border-transparent hover:border-soil-400";
  }

  // Inject Top Header + Institutional Bar + Main Nav
  const headerMount = document.getElementById("site-header");
  if (headerMount) {
    headerMount.innerHTML = `
      <!-- Top Institutional Strip -->
      <div class="bg-soil-950 text-soil-200 text-[11px] border-b border-soil-800/80">
        <div class="max-w-6xl mx-auto px-4 py-1.5 flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-2">
            <span class="font-semibold text-white">${D.institution}</span>
            <span class="text-soil-500">|</span>
            <span class="hidden sm:inline">${D.department}</span>
          </div>
          <div class="flex items-center gap-4">
            <a href="${D.scholarUrl}" target="_blank" rel="noopener" class="hover:text-white transition">Google Scholar ↗</a>
            <a href="${D.coursesUrl}" target="_blank" rel="noopener" class="text-emerald-300 hover:text-emerald-200 font-semibold transition">Courses Hub ↗</a>
          </div>
        </div>
      </div>

      <!-- Main Branding & Navigation Bar -->
      <header class="sticky top-0 z-40 bg-soil-900/95 backdrop-blur text-white shadow-md">
        <div class="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <a href="index.html" class="flex items-center gap-3 min-w-0 group">
            <img src="images/sphere-logo.png" alt="SPHERE Lab Logo"
                 onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
                 class="w-11 h-11 rounded-full bg-white p-0.5 object-contain shrink-0 shadow-sm group-hover:scale-105 transition" />
            <div style="display:none" class="w-11 h-11 rounded-full bg-soil-700 border border-soil-500 items-center justify-center text-xl shrink-0">🌱</div>
            <div class="min-w-0">
              <div class="font-extrabold text-lg sm:text-xl leading-tight tracking-tight truncate">SPHERE Lab</div>
              <div class="text-[11px] text-soil-200 truncate">Soil Physics, Hydrology &amp; Environmental Research</div>
            </div>
          </a>

          <!-- Desktop Nav -->
          <nav class="hidden lg:flex items-center gap-5 text-sm font-medium">
            <a href="index.html" class="${navCls('home')}">Home</a>
            <a href="research.html" class="${navCls('research')}">Research</a>
            <a href="people.html" class="${navCls('people')}">People</a>
            <a href="publications.html" class="${navCls('publications')}">Publications</a>

            <!-- Teaching Dropdown (just like Kisekka Lab!) -->
            <div class="relative group">
              <a href="teaching.html" class="${navCls('teaching')} inline-flex items-center gap-1">
                Teaching <span class="text-[10px] opacity-80">▾</span>
              </a>
              <div class="hidden group-hover:block absolute left-0 top-full pt-2 w-72 z-50">
                <div class="bg-white text-slate-800 rounded-xl shadow-xl border border-slate-200 py-2 overflow-hidden">
                  <a href="teaching.html" class="block px-4 py-2 text-xs font-bold uppercase tracking-wider text-soil-700 hover:bg-soil-50 border-b border-slate-100">
                    All Courses Overview
                  </a>
                  ${D.courses.map(c => `
                    <a href="teaching.html#${c.slug}" class="block px-4 py-2.5 hover:bg-soil-50 transition">
                      <div class="text-xs font-bold text-slate-900">${c.code}</div>
                      <div class="text-[11px] text-slate-500">${c.title}</div>
                    </a>
                  `).join("")}
                  <a href="${D.coursesUrl}" target="_blank" rel="noopener" class="block px-4 py-2.5 bg-soil-50 text-xs font-bold text-soil-800 hover:bg-soil-100 border-t border-slate-100">
                    Open Interactive Courses Hub ↗
                  </a>
                </div>
              </div>
            </div>

            <a href="outreach.html" class="${navCls('outreach')}">Outreach &amp; Grants</a>
            <a href="gallery.html" class="${navCls('gallery')}">Gallery</a>
            <a href="news.html" class="${navCls('news')}">News</a>
            <a href="contact.html" class="${navCls('contact')}">Contact</a>

            <button id="openSearchBtn" type="button" title="Search Site (/)"
                    class="ml-1 px-2.5 py-1.5 rounded-lg bg-soil-800 hover:bg-soil-700 border border-soil-600 text-xs text-soil-100 flex items-center gap-1.5 transition">
              <span>🔍</span><span class="hidden xl:inline">Search</span>
            </button>
          </nav>

          <!-- Mobile Controls -->
          <div class="flex lg:hidden items-center gap-2">
            <button id="openSearchBtnMobile" type="button" class="p-2 rounded-lg bg-soil-800 text-soil-100 hover:text-white" aria-label="Search">🔍</button>
            <button id="mobileMenuBtn" type="button" class="p-2 rounded-lg bg-soil-800 text-soil-100 hover:text-white text-lg leading-none" aria-label="Toggle Menu">☰</button>
          </div>
        </div>

        <!-- Mobile Drawer -->
        <div id="mobileMenu" class="hidden lg:hidden bg-soil-950 border-t border-soil-800 px-4 py-3 space-y-1 text-sm">
          <a href="index.html" class="block py-1.5 text-soil-100 hover:text-white">Home</a>
          <a href="research.html" class="block py-1.5 text-soil-100 hover:text-white">Research</a>
          <a href="people.html" class="block py-1.5 text-soil-100 hover:text-white">People</a>
          <a href="publications.html" class="block py-1.5 text-soil-100 hover:text-white">Publications</a>
          <a href="teaching.html" class="block py-1.5 text-soil-100 hover:text-white">Teaching</a>
          <a href="outreach.html" class="block py-1.5 text-soil-100 hover:text-white">Outreach &amp; Grants</a>
          <a href="gallery.html" class="block py-1.5 text-soil-100 hover:text-white">Gallery</a>
          <a href="news.html" class="block py-1.5 text-soil-100 hover:text-white">News &amp; Openings</a>
          <a href="contact.html" class="block py-1.5 text-soil-100 hover:text-white">Contact</a>
          <a href="${D.coursesUrl}" target="_blank" rel="noopener" class="block py-2 font-bold text-emerald-300 border-t border-soil-800 mt-2">Courses Hub App ↗</a>
        </div>
      </header>

      <!-- Site-Wide Instant Search Modal -->
      <div id="siteSearchModal" class="hidden fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-start justify-center p-4 pt-16 sm:pt-24">
        <div class="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-2xl w-full overflow-hidden">
          <div class="flex items-center gap-3 px-4 py-3 border-b border-slate-200">
            <span class="text-slate-400 text-lg">🔍</span>
            <input id="siteSearchInput" type="search" placeholder="Search publications, courses, people, projects, or news..."
                   class="flex-1 text-sm sm:text-base outline-none text-slate-900 placeholder:text-slate-400" />
            <button id="closeSearchModal" type="button" class="text-xs font-semibold text-slate-500 hover:text-slate-900 px-2 py-1 rounded bg-slate-100">ESC</button>
          </div>
          <div id="siteSearchResults" class="max-h-[60vh] overflow-y-auto divide-y divide-slate-100 p-2 text-sm">
            <div class="p-6 text-center text-xs text-slate-400">Type a keyword like "Geoderma", "AGSC 2200", "wettability", or "nitrate"...</div>
          </div>
        </div>
      </div>
    `;
  }

  // Inject Shared Institutional Footer
  const footerMount = document.getElementById("site-footer");
  if (footerMount) {
    footerMount.innerHTML = `
      <footer class="bg-soil-950 text-soil-200 border-t border-soil-800 mt-auto">
        <div class="max-w-6xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
          <div class="space-y-2">
            <div class="font-extrabold text-white text-base">SPHERE Lab</div>
            <p class="text-xs text-soil-300 leading-relaxed">${D.labFull}. ${D.tagline}</p>
          </div>
          <div class="space-y-1.5 text-xs">
            <div class="font-bold text-white uppercase tracking-wider mb-2">Quick Links</div>
            <div class="grid grid-cols-2 gap-1.5">
              <a href="research.html" class="hover:text-white">Research</a>
              <a href="people.html" class="hover:text-white">People</a>
              <a href="publications.html" class="hover:text-white">Publications</a>
              <a href="teaching.html" class="hover:text-white">Teaching</a>
              <a href="outreach.html" class="hover:text-white">Outreach &amp; Grants</a>
              <a href="gallery.html" class="hover:text-white">Photo Gallery</a>
              <a href="news.html" class="hover:text-white">News &amp; Openings</a>
              <a href="${D.coursesUrl}" target="_blank" rel="noopener" class="text-emerald-300 hover:text-emerald-200">Courses Hub ↗</a>
            </div>
          </div>
          <div class="space-y-1.5 text-xs">
            <div class="font-bold text-white uppercase tracking-wider mb-2">Contact</div>
            <div>${D.piName}</div>
            <div>${D.office}</div>
            <div>${D.address}</div>
            <div class="pt-1">
              <a href="mailto:${D.email}" class="underline hover:text-white">${D.email}</a> • ${D.phone}
            </div>
          </div>
        </div>
        <div class="border-t border-soil-800/80 py-4 text-center text-[11px] text-soil-400">
          © ${new Date().getFullYear()} SPHERE Lab — ${D.institution}. All rights reserved.
        </div>
      </footer>
    `;
  }

  // Mobile Menu Binding
  const mobBtn = document.getElementById("mobileMenuBtn");
  const mobMenu = document.getElementById("mobileMenu");
  if (mobBtn && mobMenu) {
    mobBtn.onclick = () => mobMenu.classList.toggle("hidden");
  }

  // Site-Wide Search Index & Modal Logic
  const searchIndex = [
    ...D.publications.map(p => ({ type: "Publication", title: p.title, sub: `${p.year} • ${p.venue}`, text: `${p.title} ${p.authors} ${p.venue} ${p.year}`, url: "publications.html" })),
    ...D.researchAreas.map(r => ({ type: "Research", title: r.title, sub: r.tag, text: `${r.title} ${r.summary} ${r.methods.join(" ")}`, url: `research.html#${r.id}` })),
    ...D.courses.map(c => ({ type: "Course", title: `${c.code}: ${c.title}`, sub: c.level, text: `${c.code} ${c.title} ${c.description} ${c.topics.join(" ")}`, url: `teaching.html#${c.slug}` })),
    ...D.people.map(m => ({ type: "People", title: m.name, sub: m.role, text: `${m.name} ${m.role} ${m.bio || ""}`, url: "people.html" })),
    ...D.news.map(n => ({ type: "News", title: n.title, sub: `${n.date} • ${n.tag}`, text: `${n.title} ${n.summary}`, url: "news.html" }))
  ];

  const modal = document.getElementById("siteSearchModal");
  const input = document.getElementById("siteSearchInput");
  const results = document.getElementById("siteSearchResults");

  function openSearch() {
    modal.classList.remove("hidden");
    input.value = "";
    input.focus();
    renderSearch("");
  }
  function closeSearch() {
    modal.classList.add("hidden");
  }
  function renderSearch(q) {
    const query = q.trim().toLowerCase();
    if (!query) {
      results.innerHTML = `<div class="p-6 text-center text-xs text-slate-400">Type a keyword like "Geoderma", "AGSC 2200", "wettability", or "nitrate"...</div>`;
      return;
    }
    const matches = searchIndex.filter(item => item.text.toLowerCase().includes(query)).slice(0, 12);
    if (!matches.length) {
      results.innerHTML = `<div class="p-6 text-center text-xs text-slate-500">No matches found for "${query}".</div>`;
      return;
    }
    results.innerHTML = matches.map(m => `
      <a href="${m.url}" class="block px-3.5 py-2.5 rounded-xl hover:bg-soil-50 transition">
        <div class="flex items-center gap-2">
          <span class="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-soil-100 text-soil-800">${m.type}</span>
          <span class="text-xs text-slate-500 truncate">${m.sub}</span>
        </div>
        <div class="font-semibold text-slate-900 text-sm mt-0.5">${m.title}</div>
      </a>
    `).join("");
  }

  const sBtn = document.getElementById("openSearchBtn");
  const sBtnMob = document.getElementById("openSearchBtnMobile");
  const sClose = document.getElementById("closeSearchModal");
  if (sBtn) sBtn.onclick = openSearch;
  if (sBtnMob) sBtnMob.onclick = openSearch;
  if (sClose) sClose.onclick = closeSearch;
  if (modal) modal.onclick = (e) => { if (e.target === modal) closeSearch(); };
  if (input) input.oninput = (e) => renderSearch(e.target.value);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && !modal.classList.contains("hidden")) closeSearch();
    if (e.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
      e.preventDefault();
      openSearch();
    }
  });
})();
