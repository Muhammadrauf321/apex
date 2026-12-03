/* ==========================================================================
   Apex Education Forum — Public Website Dynamic Controller
   Renders CRM-controlled courses & events, handles filters, enrollment modal,
   contact form -> CRM lead capture, and mobile navigation.
   ========================================================================== */

(function () {
  const CRM = window.ApexCRM;
  if (!CRM) return;
  const esc = CRM.escapeHtml;

  // 1. Mobile Navigation Toggle
  function initNavigation() {
    const toggle = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".main-nav");
    if (!toggle || !nav) return;

    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 2. Sync Top Announcement Bar & Dynamic Stat Counters
  function syncGlobalMeta() {
    const settings = CRM.getSettings();
    const announcementEl = document.getElementById("top-bar-announcement");
    if (announcementEl && settings.announcement) {
      announcementEl.textContent = settings.announcement;
    }

    const activeCountEl = document.getElementById("stat-active-courses");
    if (activeCountEl) {
      const published = CRM.getPublishedCourses();
      activeCountEl.innerHTML = `${published.length}<span>+</span>`;
    }

    const heroBatchEl = document.getElementById("hero-live-course-count");
    if (heroBatchEl) {
      const published = CRM.getPublishedCourses();
      heroBatchEl.textContent = `${published.length} Active Programs`;
    }
  }

  // 3. Build a Single High-End Course Card
  function buildCourseCard(course) {
    const pct = Math.min(100, Math.round((course.enrolled / Math.max(1, course.totalSeats)) * 100));
    const seatsLeft = Math.max(0, course.totalSeats - course.enrolled);
    const statusClass =
      course.status === "Active"
        ? "badge-success"
        : course.status === "Upcoming"
        ? "badge-warning"
        : "badge-primary";
    const statusText = course.status === "Active" ? "Admissions Open" : course.status;

    const topicsHtml = (course.topics || [])
      .slice(0, 4)
      .map((t) => `<span class="topic-chip">${esc(t)}</span>`)
      .join("");

    return `
      <article class="program-card" data-category="${esc(course.category)}">
        <div class="program-media">
          <img src="${esc(course.image)}" alt="${esc(course.title)} at Apex Education Forum" loading="lazy">
          <div class="program-media-badges">
            <span class="badge ${statusClass}">${esc(statusText)}</span>
            <span class="program-fee-tag">${esc(course.fee)}</span>
          </div>
        </div>
        <div class="program-body">
          <span class="program-cat">${esc(course.category)}</span>
          <h3>${esc(course.title)}</h3>
          <p>${esc(course.summary)}</p>
          <div class="program-topics">${topicsHtml}</div>
          <div class="program-meta-grid">
            <div class="program-meta-item">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
              <span>${esc(course.startDate)}</span>
            </div>
            <div class="program-meta-item">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
              <span>${esc(course.duration)}</span>
            </div>
            <div class="program-meta-item">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle></svg>
              <span>${esc(course.audience)}</span>
            </div>
            <div class="program-meta-item">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="M12 8v4l3 2"></path></svg>
              <span>${esc(course.schedule)}</span>
            </div>
          </div>
          <div class="seat-bar-wrap">
            <div class="seat-bar-head">
              <span>Batch Capacity</span>
              <span>${seatsLeft > 0 ? `${seatsLeft} of ${course.totalSeats} seats left` : "Waitlist Open"}</span>
            </div>
            <div class="seat-bar-track">
              <div class="seat-bar-fill" style="width:${pct}%"></div>
            </div>
          </div>
          <div class="program-footer">
            <span class="course-cell-meta">${esc(course.instructor)}</span>
            <button type="button" class="btn btn-primary btn-sm js-enroll-btn" data-course="${esc(course.title)}">
              Enroll Now
            </button>
          </div>
        </div>
      </article>
    `;
  }

  // 4. Render Featured Courses on Home Page
  function renderHomeCourses() {
    const grid = document.getElementById("featured-courses-grid");
    if (!grid) return;

    const courses = CRM.getFeaturedCourses().slice(0, 6);
    if (!courses.length) {
      grid.innerHTML = `
        <div class="empty-state">
          <h3>No Featured Courses Published</h3>
          <p>Publish and feature courses inside the Admin CRM to display them here.</p>
          <a href="crm.html" class="btn btn-secondary btn-sm">Open CRM Portal</a>
        </div>
      `;
      return;
    }
    grid.innerHTML = courses.map(buildCourseCard).join("");
  }

  // 5. Render Full Course Catalog + Filter + Search on Programs Page
  function renderProgramsCatalog() {
    const grid = document.getElementById("programs-catalog-grid");
    const filterWrap = document.getElementById("course-filter-pills");
    const searchInput = document.getElementById("course-search-input");
    if (!grid) return;

    const allCourses = CRM.getPublishedCourses();
    const categories = ["All", ...Array.from(new Set(allCourses.map((c) => c.category)))];
    let activeCategory = "All";
    let query = "";

    if (filterWrap) {
      filterWrap.innerHTML = categories
        .map(
          (cat, i) =>
            `<button type="button" class="filter-pill ${i === 0 ? "active" : ""}" data-cat="${esc(cat)}">${esc(cat)}</button>`
        )
        .join("");

      filterWrap.addEventListener("click", (e) => {
        const btn = e.target.closest(".filter-pill");
        if (!btn) return;
        activeCategory = btn.dataset.cat;
        filterWrap.querySelectorAll(".filter-pill").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        paint();
      });
    }

    if (searchInput) {
      searchInput.addEventListener("input", () => {
        query = searchInput.value.trim().toLowerCase();
        paint();
      });
    }

    function paint() {
      const filtered = allCourses.filter((c) => {
        const matchCat = activeCategory === "All" || c.category === activeCategory;
        const hay = `${c.title} ${c.category} ${c.summary} ${(c.topics || []).join(" ")} ${c.instructor}`.toLowerCase();
        const matchQuery = !query || hay.includes(query);
        return matchCat && matchQuery;
      });

      if (!filtered.length) {
        grid.innerHTML = `
          <div class="empty-state">
            <h3>No matching courses found</h3>
            <p>Try another search term or manage active batches from the Apex CRM portal.</p>
          </div>
        `;
        return;
      }

      grid.innerHTML = filtered.map(buildCourseCard).join("");
    }

    paint();
  }

  // 6. Render Events (Home Preview + Events Page)
  function buildEventCard(ev) {
    const badgeClass =
      ev.status === "Upcoming"
        ? "badge-success"
        : ev.status === "Highlight"
        ? "badge-accent"
        : "badge-primary";
    return `
      <article class="event-card">
        <div class="event-top">
          <div class="event-date-box">
            <span class="day">${esc(ev.dateDay)}</span>
            <span class="month">${esc(ev.dateMonth)}</span>
          </div>
          <span class="badge ${badgeClass}">${esc(ev.category)}</span>
        </div>
        <h3>${esc(ev.title)}</h3>
        <p>${esc(ev.summary)}</p>
        <div class="event-meta">
          <span>${esc(ev.location)}</span>
        </div>
      </article>
    `;
  }

  function renderEvents() {
    const homeGrid = document.getElementById("home-events-grid");
    const fullGrid = document.getElementById("events-list-grid");
    const events = CRM.getEvents();

    if (homeGrid) {
      homeGrid.innerHTML = events.slice(0, 3).map(buildEventCard).join("");
    }
    if (fullGrid) {
      fullGrid.innerHTML = events.map(buildEventCard).join("");
    }
  }

  // 7. Populate Course Select Dropdowns (Contact Page + Enroll Modal)
  function populateCourseSelects() {
    const courses = CRM.getPublishedCourses();
    document.querySelectorAll("select.js-course-select").forEach((select) => {
      const current = select.value;
      const options = [
        '<option value="">Select a course or program...</option>',
        ...courses.map((c) => `<option value="${esc(c.title)}">${esc(c.title)} (${esc(c.duration)})</option>`),
        '<option value="General Inquiry">General Admission / Counseling Inquiry</option>'
      ];
      select.innerHTML = options.join("");
      if (current) select.value = current;
    });
  }

  // 8. Quick Enrollment Modal (Saves Directly to CRM Leads!)
  function initEnrollModal() {
    const backdrop = document.getElementById("enroll-modal");
    if (!backdrop) return;

    const form = document.getElementById("enroll-modal-form");
    const courseSelect = document.getElementById("modal-course");
    const feedback = document.getElementById("modal-feedback");
    const closeBtn = backdrop.querySelector(".modal-close");

    function openModal(courseTitle) {
      populateCourseSelects();
      if (courseSelect && courseTitle) {
        courseSelect.value = courseTitle;
      }
      if (feedback) {
        feedback.className = "form-feedback";
        feedback.innerHTML = "";
      }
      backdrop.classList.add("open");
      backdrop.setAttribute("aria-hidden", "false");
    }

    function closeModal() {
      backdrop.classList.remove("open");
      backdrop.setAttribute("aria-hidden", "true");
    }

    document.addEventListener("click", (e) => {
      const btn = e.target.closest(".js-enroll-btn");
      if (btn) {
        openModal(btn.dataset.course || "");
      }
    });

    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && backdrop.classList.contains("open")) closeModal();
    });

    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = form.querySelector("#modal-name").value.trim();
        const phone = form.querySelector("#modal-phone").value.trim();
        const email = form.querySelector("#modal-email").value.trim();
        const course = form.querySelector("#modal-course").value.trim();
        const notes = form.querySelector("#modal-notes").value.trim();

        if (!name || !phone || !course) {
          feedback.className = "form-feedback show error";
          feedback.textContent = "Please fill in your full name, WhatsApp/phone number, and desired course.";
          return;
        }

        CRM.addLead({
          name,
          phone,
          email,
          course,
          notes,
          status: "New",
          source: "Website Enroll Modal"
        });

        const settings = CRM.getSettings();
        const waText = encodeURIComponent(
          `Assalam-o-Alaikum Apex Education Forum! I just submitted my enrollment inquiry.\nName: ${name}\nPhone: ${phone}\nCourse: ${course}`
        );

        feedback.className = "form-feedback show success";
        feedback.innerHTML = `
          Application recorded in Apex Admissions CRM! Our team will contact you shortly.
          <div class="mt-3">
            <a class="btn btn-secondary btn-sm" target="_blank" rel="noopener noreferrer" href="https://wa.me/${esc(settings.whatsappNumber)}?text=${waText}">
              Confirm on WhatsApp (${esc(settings.displayPhone)})
            </a>
          </div>
        `;
        form.reset();
      });
    }
  }

  // 9. Contact Form -> Saves Directly to CRM Leads!
  function initContactForm() {
    const form = document.getElementById("contact-inquiry-form");
    const feedback = document.getElementById("contact-form-feedback");
    if (!form || !feedback) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = form.querySelector("#contact-name").value.trim();
      const phone = form.querySelector("#contact-phone").value.trim();
      const email = form.querySelector("#contact-email").value.trim();
      const course = form.querySelector("#contact-course").value.trim() || "General Inquiry";
      const message = form.querySelector("#contact-message").value.trim();

      if (!name || !phone || !message) {
        feedback.className = "form-feedback show error";
        feedback.textContent = "Please enter your name, phone/WhatsApp number, and message.";
        return;
      }

      CRM.addLead({
        name,
        phone,
        email,
        course,
        notes: message,
        status: "New",
        source: "Contact Page Form"
      });

      const settings = CRM.getSettings();
      const waText = encodeURIComponent(
        `Assalam-o-Alaikum Apex Education Forum! Name: ${name}, Course: ${course}, Message: ${message}`
      );

      feedback.className = "form-feedback show success";
      feedback.innerHTML = `
        Thank you, ${esc(name)}! Your inquiry has been logged directly into the Apex Admissions CRM.
        <div class="mt-3">
          <a class="btn btn-secondary btn-sm" target="_blank" rel="noopener noreferrer" href="https://wa.me/${esc(settings.whatsappNumber)}?text=${waText}">
            Chat on WhatsApp (${esc(settings.displayPhone)})
          </a>
        </div>
      `;
      form.reset();
    });
  }

  // 10. Render Team Directory (team.html)
  function getInitials(name) {
    const parts = String(name || "AF").trim().split(/\s+/).filter(Boolean);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function renderTeamDirectory() {
    const grid = document.getElementById("team-directory-grid");
    const filterWrap = document.getElementById("team-filter-pills");
    if (!grid || !CRM.getPublishedTeam) return;

    const allMembers = CRM.getPublishedTeam();
    const departments = ["All", ...Array.from(new Set(allMembers.map((m) => m.department)))];
    let activeDept = "All";

    if (filterWrap) {
      filterWrap.innerHTML = departments
        .map(
          (dept, i) =>
            `<button type="button" class="filter-pill ${i === 0 ? "active" : ""}" data-dept="${esc(dept)}">${esc(dept)}</button>`
        )
        .join("");

      filterWrap.addEventListener("click", (e) => {
        const btn = e.target.closest(".filter-pill");
        if (!btn) return;
        activeDept = btn.dataset.dept;
        filterWrap.querySelectorAll(".filter-pill").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        paint();
      });
    }

    function paint() {
      const filtered = allMembers.filter((m) => activeDept === "All" || m.department === activeDept);
      if (!filtered.length) {
        grid.innerHTML = `
          <div class="empty-state">
            <h3>No team members published yet</h3>
            <p>Add Directors and Faculty members inside the Apex CRM Portal to display them here.</p>
            <a href="crm.html" class="btn btn-primary btn-sm">Add Team in CRM</a>
          </div>
        `;
        return;
      }

      grid.innerHTML = filtered
        .map((m) => {
          const mediaHtml = m.photo
            ? `<img src="${esc(m.photo)}" alt="${esc(m.name)} — ${esc(m.role)}" loading="lazy">`
            : `<div class="team-initials" aria-hidden="true">${esc(getInitials(m.name))}</div>`;

          return `
            <article class="team-card">
              <div class="team-photo-wrap">
                ${mediaHtml}
                <span class="team-dept-badge">${esc(m.department)}</span>
              </div>
              <div class="team-body">
                <h3>${esc(m.name)}</h3>
                <span class="faculty-role">${esc(m.role)}</span>
                ${m.qualification ? `<div class="team-qual">${esc(m.qualification)}</div>` : ""}
                <p>${esc(m.bio)}</p>
              </div>
            </article>
          `;
        })
        .join("");
    }

    paint();
  }

  // 11. Footer Dynamic Top Courses List
  function renderFooterCourses() {
    const list = document.getElementById("footer-courses-list");
    if (!list) return;
    const courses = CRM.getPublishedCourses().slice(0, 5);
    list.innerHTML = courses
      .map((c) => `<li><a href="programs.html">${esc(c.title)}</a></li>`)
      .join("");
  }

  // Live cross-tab sync if user updates CRM in another tab
  window.addEventListener("storage", () => {
    syncGlobalMeta();
    renderHomeCourses();
    renderProgramsCatalog();
    renderEvents();
    renderTeamDirectory();
    populateCourseSelects();
    renderFooterCourses();
  });

  document.addEventListener("DOMContentLoaded", () => {
    initNavigation();
    syncGlobalMeta();
    renderHomeCourses();
    renderProgramsCatalog();
    renderEvents();
    renderTeamDirectory();
    populateCourseSelects();
    renderFooterCourses();
    initEnrollModal();
    initContactForm();
  });
})();
