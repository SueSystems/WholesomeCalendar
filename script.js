(function () {
  "use strict";

  const STORAGE_KEYS = {
    objectives: "wc.objectives",
    schedules: "wc.schedules",
    notes: "wc.notes",
    diary: "wc.diary"
  };

  const MONTH_NAMES = [
    "January", "February", "March", "April",
    "May", "June", "July", "August",
    "September", "October", "November", "December"
  ];

  const WEEKDAY_INITIALS = ["S", "M", "T", "W", "T", "F", "S"];

  const DEFAULT_OBJECTIVES = [
    {
      id: "default-1",
      title: "Physical Peak Performance",
      body: "Maintain consistent weekly strength, mobility, and endurance benchmarks.",
      status: "ON TRACK",
      progress: 65
    },
    {
      id: "default-2",
      title: "Professional Expansion",
      body: "Deliver quarterly strategic milestones and deepen core domain craft.",
      status: "DELAYED",
      progress: 30
    },
    {
      id: "default-3",
      title: "Cognitive Mastery",
      body: "Complete structured deep-work study blocks and monthly synthesis notes.",
      status: "COMPLETE",
      progress: 85
    }
  ];

  function safeReadStorage(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return parsed !== null && parsed !== undefined ? parsed : fallback;
    } catch (_err) {
      return fallback;
    }
  }

  function safeWriteStorage(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (_err) {
      return false;
    }
  }

  function pad2(num) {
    return String(num).padStart(2, "0");
  }

  function formatDateISO(dateObj) {
    return (
      dateObj.getFullYear() +
      "-" +
      pad2(dateObj.getMonth() + 1) +
      "-" +
      pad2(dateObj.getDate())
    );
  }

  function parseISODate(isoStr) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(isoStr || "")) return null;
    const parts = isoStr.split("-").map(Number);
    const dt = new Date(parts[0], parts[1] - 1, parts[2]);
    if (
      dt.getFullYear() !== parts[0] ||
      dt.getMonth() !== parts[1] - 1 ||
      dt.getDate() !== parts[2]
    ) {
      return null;
    }
    return dt;
  }

  function getObjectives() {
    const stored = safeReadStorage(STORAGE_KEYS.objectives, null);
    if (!Array.isArray(stored)) {
      safeWriteStorage(STORAGE_KEYS.objectives, DEFAULT_OBJECTIVES);
      return DEFAULT_OBJECTIVES.slice();
    }
    return stored;
  }

  function saveObjectives(list) {
    safeWriteStorage(STORAGE_KEYS.objectives, list);
  }

  function getSchedules() {
    const stored = safeReadStorage(STORAGE_KEYS.schedules, []);
    return Array.isArray(stored) ? stored : [];
  }

  function saveSchedules(list) {
    safeWriteStorage(STORAGE_KEYS.schedules, list);
  }

  function validateObjectiveInput(title, body) {
    if (!title || !title.trim()) {
      return "Please enter an objective title.";
    }
    if (!body || !body.trim()) {
      return "Please enter an objective description.";
    }
    return "";
  }

  function validateConsolidateInput(data) {
    if (!data.source || !data.source.trim()) {
      return "Source is required.";
    }
    if (!data.date || !parseISODate(data.date)) {
      return "A valid target date (YYYY-MM-DD) is required.";
    }
    if (!["Liturgical", "Family", "Finance"].includes(data.section)) {
      return "Target section must be Liturgical, Family, or Finance.";
    }
    if (!data.title || !data.title.trim()) {
      return "Schedule description is required.";
    }
    if (data.section === "Finance" && (!data.time || !data.time.trim())) {
      return "Time (hour slot) is required when the target section is Finance.";
    }
    return "";
  }

  function populateHourSelect(selectEl, includeEmpty) {
    if (!selectEl) return;
    selectEl.textContent = "";
    if (includeEmpty) {
      const emptyOpt = document.createElement("option");
      emptyOpt.value = "";
      emptyOpt.textContent = "-- Optional unless Finance --";
      selectEl.appendChild(emptyOpt);
    }
    for (let h = 0; h < 24; h++) {
      const label = pad2(h) + ":00";
      const opt = document.createElement("option");
      opt.value = label;
      opt.textContent = label;
      selectEl.appendChild(opt);
    }
  }

  function renderObjectiveCard(obj, allowDelete, onDelete) {
    const card = document.createElement("article");
    card.className = "objective-card";

    const top = document.createElement("div");
    top.className = "objective-card-top";

    const textWrap = document.createElement("div");
    const titleEl = document.createElement("h3");
    titleEl.className = "objective-category";
    titleEl.textContent = obj.title;

    const bodyEl = document.createElement("p");
    bodyEl.className = "objective-body";
    bodyEl.textContent = obj.body;

    textWrap.appendChild(titleEl);
    textWrap.appendChild(bodyEl);
    top.appendChild(textWrap);

    if (allowDelete) {
      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "btn btn-danger btn-sm";
      delBtn.textContent = "Remove";
      delBtn.setAttribute("aria-label", "Remove objective " + obj.title);
      delBtn.addEventListener("click", function () {
        onDelete(obj.id);
      });
      top.appendChild(delBtn);
    }

    const metrics = document.createElement("div");
    metrics.className = "objective-metrics";

    const pct = document.createElement("span");
    pct.className = "objective-percent";
    const numericProgress = Number(obj.progress) || 0;
    pct.textContent = numericProgress + "%";

    const badge = document.createElement("span");
    badge.className = "status-badge";
    const statusText = (obj.status || "ON TRACK").toUpperCase();
    badge.textContent = statusText;

    if (statusText === "DELAYED") {
      badge.classList.add("status-delayed");
    } else if (statusText === "COMPLETE") {
      badge.classList.add("status-complete");
    } else {
      badge.classList.add("status-ontrack");
    }

    metrics.appendChild(pct);
    metrics.appendChild(badge);

    const track = document.createElement("div");
    track.className = "progress-track";
    const fill = document.createElement("div");
    fill.className = "progress-fill";
    if (statusText === "DELAYED") fill.classList.add("is-delayed");
    if (statusText === "ON TRACK") fill.classList.add("is-ontrack");
    fill.style.width = Math.max(0, Math.min(100, numericProgress)) + "%";
    track.appendChild(fill);

    card.appendChild(top);
    card.appendChild(metrics);
    card.appendChild(track);
    return card;
  }

  function initObjectivesSection(allowDelete) {
    const grid = document.getElementById("objectives-kpi-grid");
    const form = document.getElementById("objective-form");
    const errorEl = document.getElementById("objective-form-error");

    function render() {
      if (!grid) return;
      grid.textContent = "";
      const list = getObjectives();
      if (list.length === 0) {
        const empty = document.createElement("p");
        empty.className = "section-subtitle";
        empty.textContent = "No objectives saved yet. Add your first objective below.";
        grid.appendChild(empty);
        return;
      }
      list.forEach(function (item) {
        grid.appendChild(
          renderObjectiveCard(item, allowDelete, function (idToRemove) {
            const next = getObjectives().filter(function (o) {
              return o.id !== idToRemove;
            });
            saveObjectives(next);
            render();
          })
        );
      });
    }

    render();

    if (form) {
      form.addEventListener("submit", function (event) {
        event.preventDefault();
        const titleInput = document.getElementById("obj-title");
        const bodyInput = document.getElementById("obj-body");
        const statusSelect = document.getElementById("obj-status");

        const title = titleInput ? titleInput.value : "";
        const body = bodyInput ? bodyInput.value : "";
        const err = validateObjectiveInput(title, body);

        if (err) {
          if (errorEl) errorEl.textContent = err;
          return;
        }
        if (errorEl) errorEl.textContent = "";

        const statusParts = (statusSelect ? statusSelect.value : "ON TRACK|65").split("|");
        const nextList = getObjectives();
        nextList.push({
          id: "obj-" + Date.now(),
          title: title.trim(),
          body: body.trim(),
          status: statusParts[0] || "ON TRACK",
          progress: Number(statusParts[1]) || 65
        });
        saveObjectives(nextList);

        if (titleInput) titleInput.value = "";
        if (bodyInput) bodyInput.value = "";
        render();
      });
    }
  }

  function buildMonthMatrix(year, monthIndex, approvedDatesSet, todayISO) {
    const wrapper = document.createElement("div");

    const weekdaysRow = document.createElement("div");
    weekdaysRow.className = "weekdays-row";
    WEEKDAY_INITIALS.forEach(function (dayInitial) {
      const wd = document.createElement("span");
      wd.className = "weekday-cell";
      wd.textContent = dayInitial;
      weekdaysRow.appendChild(wd);
    });
    wrapper.appendChild(weekdaysRow);

    const matrix = document.createElement("div");
    matrix.className = "days-matrix";

    const firstWeekday = new Date(year, monthIndex, 1).getDay();
    const totalDays = new Date(year, monthIndex + 1, 0).getDate();

    for (let blank = 0; blank < firstWeekday; blank++) {
      const emptyCell = document.createElement("span");
      emptyCell.className = "day-cell is-empty";
      matrix.appendChild(emptyCell);
    }

    for (let day = 1; day <= totalDays; day++) {
      const iso = year + "-" + pad2(monthIndex + 1) + "-" + pad2(day);
      const link = document.createElement("a");
      link.href = "day.html?date=" + iso;
      link.className = "day-cell";
      link.setAttribute("aria-label", MONTH_NAMES[monthIndex] + " " + day + ", " + year);

      if (iso === todayISO) {
        link.classList.add("is-today");
        link.setAttribute("aria-current", "date");
      }

      const numSpan = document.createElement("span");
      numSpan.textContent = String(day);
      link.appendChild(numSpan);

      if (approvedDatesSet.has(iso)) {
        const dot = document.createElement("span");
        dot.className = "event-dot";
        dot.setAttribute("aria-hidden", "true");
        link.appendChild(dot);
      }

      matrix.appendChild(link);
    }

    wrapper.appendChild(matrix);
    return wrapper;
  }

  function initCalendarSection() {
    const grid = document.getElementById("calendar-months-grid");
    if (!grid) return;

    const now = new Date();
    const todayISO = formatDateISO(now);
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth();
    let displayedYear = currentYear;
    let popoverYear = currentYear;
    let popoverMonth = currentMonth;

    const yearLabel = document.getElementById("calendar-year-label");
    const prevYearBtn = document.getElementById("prev-year-btn");
    const nextYearBtn = document.getElementById("next-year-btn");
    const currentYearBtn = document.getElementById("current-year-btn");

    const dialog = document.getElementById("month-popover-dialog");
    const popoverTitle = document.getElementById("popover-month-title");
    const popoverBody = document.getElementById("popover-calendar-body");
    const popoverEventsStatus = document.getElementById("popover-events-status");
    const popoverHourEl = document.getElementById("popover-current-hour");
    const popoverPrevBtn = document.getElementById("popover-prev-month");
    const popoverNextBtn = document.getElementById("popover-next-month");
    const popoverCloseBtn = document.getElementById("popover-close-btn");

    function getApprovedDatesSet() {
      const set = new Set();
      getSchedules().forEach(function (item) {
        if (item.status === "Approved" && item.date) {
          set.add(item.date);
        }
      });
      return set;
    }

    function renderPopover() {
      if (!dialog || !popoverTitle || !popoverBody) return;
      const approvedSet = getApprovedDatesSet();
      popoverTitle.textContent = MONTH_NAMES[popoverMonth].toUpperCase() + " " + popoverYear;
      popoverBody.textContent = "";
      popoverBody.appendChild(buildMonthMatrix(popoverYear, popoverMonth, approvedSet, todayISO));

      const monthPrefix = popoverYear + "-" + pad2(popoverMonth + 1) + "-";
      const monthEvents = getSchedules().filter(function (s) {
        return s.status === "Approved" && s.date && s.date.startsWith(monthPrefix);
      });

      if (popoverEventsStatus) {
        popoverEventsStatus.textContent =
          monthEvents.length === 0
            ? "No events"
            : monthEvents.length + " approved schedule" + (monthEvents.length === 1 ? "" : "s");
      }

      if (popoverHourEl) {
        popoverHourEl.textContent = pad2(new Date().getHours()) + ":00";
      }
    }

    function openMonthPopover(year, monthIndex) {
      popoverYear = year;
      popoverMonth = monthIndex;
      renderPopover();
      if (dialog && typeof dialog.showModal === "function") {
        dialog.showModal();
      }
    }

    function renderYearGrid() {
      if (yearLabel) yearLabel.textContent = String(displayedYear);
      grid.textContent = "";
      const approvedSet = getApprovedDatesSet();

      for (let m = 0; m < 12; m++) {
        const tile = document.createElement("article");
        tile.className = "month-tile";
        if (displayedYear === currentYear && m === currentMonth) {
          tile.classList.add("is-current-month");
        }

        const header = document.createElement("div");
        header.className = "month-tile-header";

        const monthBtn = document.createElement("button");
        monthBtn.type = "button";
        monthBtn.className = "month-name-btn";
        monthBtn.textContent = MONTH_NAMES[m];
        monthBtn.setAttribute("aria-label", "Inspect " + MONTH_NAMES[m] + " " + displayedYear);
        monthBtn.addEventListener("click", function () {
          openMonthPopover(displayedYear, m);
        });

        header.appendChild(monthBtn);

        if (displayedYear === currentYear && m === currentMonth) {
          const activeDot = document.createElement("span");
          activeDot.className = "dot dot-yellow";
          activeDot.title = "Current Month";
          header.appendChild(activeDot);
        }

        tile.appendChild(header);
        tile.appendChild(buildMonthMatrix(displayedYear, m, approvedSet, todayISO));
        grid.appendChild(tile);
      }
    }

    if (prevYearBtn) {
      prevYearBtn.addEventListener("click", function () {
        displayedYear -= 1;
        renderYearGrid();
      });
    }
    if (nextYearBtn) {
      nextYearBtn.addEventListener("click", function () {
        displayedYear += 1;
        renderYearGrid();
      });
    }
    if (currentYearBtn) {
      currentYearBtn.addEventListener("click", function () {
        displayedYear = currentYear;
        renderYearGrid();
      });
    }

    if (popoverPrevBtn) {
      popoverPrevBtn.addEventListener("click", function () {
        popoverMonth -= 1;
        if (popoverMonth < 0) {
          popoverMonth = 11;
          popoverYear -= 1;
        }
        renderPopover();
      });
    }

    if (popoverNextBtn) {
      popoverNextBtn.addEventListener("click", function () {
        popoverMonth += 1;
        if (popoverMonth > 11) {
          popoverMonth = 0;
          popoverYear += 1;
        }
        renderPopover();
      });
    }

    if (popoverCloseBtn && dialog) {
      popoverCloseBtn.addEventListener("click", function () {
        dialog.close();
      });
    }

    renderYearGrid();
  }

  function initConsolidatePage() {
    const form = document.getElementById("consolidate-form");
    const dateInput = document.getElementById("sched-date");
    const sectionSelect = document.getElementById("sched-section");
    const timeSelect = document.getElementById("sched-time");
    const errorEl = document.getElementById("consolidate-form-error");
    const pendingListEl = document.getElementById("pending-schedules-list");
    const approvedListEl = document.getElementById("approved-schedules-list");

    populateHourSelect(timeSelect, true);
    if (dateInput && !dateInput.value) {
      dateInput.value = formatDateISO(new Date());
    }

    if (sectionSelect && timeSelect) {
      sectionSelect.addEventListener("change", function () {
        timeSelect.required = sectionSelect.value === "Finance";
      });
    }

    function renderLists() {
      const schedules = getSchedules();
      const pending = schedules.filter(function (s) {
        return s.status === "Pending";
      });
      const approved = schedules.filter(function (s) {
        return s.status === "Approved";
      });

      if (pendingListEl) {
        pendingListEl.textContent = "";
        if (pending.length === 0) {
          const empty = document.createElement("p");
          empty.className = "section-subtitle";
          empty.textContent = "No pending items in queue.";
          pendingListEl.appendChild(empty);
        } else {
          pending.forEach(function (item) {
            const card = document.createElement("div");
            card.className = "schedule-item-card";

            const info = document.createElement("div");
            const title = document.createElement("strong");
            title.textContent = item.title;

            const meta = document.createElement("div");
            meta.className = "schedule-meta";
            meta.textContent =
              item.date +
              " | Section: " +
              item.section +
              (item.time ? " | Slot: " + item.time : "") +
              " | Source: " +
              item.source;

            info.appendChild(title);
            info.appendChild(meta);

            const actions = document.createElement("div");
            actions.className = "dialog-nav-group";

            const approveBtn = document.createElement("button");
            approveBtn.type = "button";
            approveBtn.className = "btn btn-primary btn-sm";
            approveBtn.textContent = "Approve";
            approveBtn.addEventListener("click", function () {
              const updated = getSchedules().map(function (s) {
                if (s.id === item.id) {
                  return Object.assign({}, s, { status: "Approved" });
                }
                return s;
              });
              saveSchedules(updated);
              renderLists();
            });

            const rejectBtn = document.createElement("button");
            rejectBtn.type = "button";
            rejectBtn.className = "btn btn-danger btn-sm";
            rejectBtn.textContent = "Reject";
            rejectBtn.addEventListener("click", function () {
              const filtered = getSchedules().filter(function (s) {
                return s.id !== item.id;
              });
              saveSchedules(filtered);
              renderLists();
            });

            actions.appendChild(approveBtn);
            actions.appendChild(rejectBtn);

            card.appendChild(info);
            card.appendChild(actions);
            pendingListEl.appendChild(card);
          });
        }
      }

      if (approvedListEl) {
        approvedListEl.textContent = "";
        if (approved.length === 0) {
          const emptyApp = document.createElement("p");
          emptyApp.className = "section-subtitle";
          emptyApp.textContent = "No approved schedules yet.";
          approvedListEl.appendChild(emptyApp);
        } else {
          approved.forEach(function (item) {
            const card = document.createElement("div");
            card.className = "schedule-item-card";

            const info = document.createElement("div");
            const title = document.createElement("strong");
            title.textContent = item.title;

            const meta = document.createElement("div");
            meta.className = "schedule-meta";
            meta.textContent =
              item.date +
              " | " +
              item.section +
              (item.time ? " (" + item.time + ")" : "") +
              " — Source: " +
              item.source;

            info.appendChild(title);
            info.appendChild(meta);

            const dayLink = document.createElement("a");
            dayLink.href = "day.html?date=" + item.date;
            dayLink.className = "btn btn-secondary btn-sm";
            dayLink.textContent = "View Day";

            card.appendChild(info);
            card.appendChild(dayLink);
            approvedListEl.appendChild(card);
          });
        }
      }
    }

    renderLists();

    if (form) {
      form.addEventListener("submit", function (event) {
        event.preventDefault();
        const payload = {
          source: document.getElementById("sched-source").value,
          date: document.getElementById("sched-date").value,
          section: document.getElementById("sched-section").value,
          time: document.getElementById("sched-time").value,
          title: document.getElementById("sched-title").value
        };

        const err = validateConsolidateInput(payload);
        if (err) {
          if (errorEl) errorEl.textContent = err;
          return;
        }
        if (errorEl) errorEl.textContent = "";

        const next = getSchedules();
        next.push({
          id: "sched-" + Date.now(),
          source: payload.source.trim(),
          date: payload.date,
          section: payload.section,
          time: payload.time || "",
          title: payload.title.trim(),
          status: "Pending"
        });
        saveSchedules(next);

        document.getElementById("sched-title").value = "";
        renderLists();
      });
    }
  }

  function initDayPage() {
    const params = new URLSearchParams(window.location.search);
    const now = new Date();
    const todayISO = formatDateISO(now);
    const currentHour = now.getHours();
    const rawDate = params.get("date");
    const activeDateObj = parseISODate(rawDate) || now;
    const activeISO = formatDateISO(activeDateObj);

    const headingEl = document.getElementById("day-title-heading");
    if (headingEl) {
      headingEl.textContent =
        MONTH_NAMES[activeDateObj.getMonth()] +
        " " +
        activeDateObj.getDate() +
        ", " +
        activeDateObj.getFullYear() +
        " (" +
        activeISO +
        ")";
    }

    const prevDate = new Date(activeDateObj.getFullYear(), activeDateObj.getMonth(), activeDateObj.getDate() - 1);
    const nextDate = new Date(activeDateObj.getFullYear(), activeDateObj.getMonth(), activeDateObj.getDate() + 1);

    const prevLink = document.getElementById("prev-day-link");
    const nextLink = document.getElementById("next-day-link");
    if (prevLink) prevLink.href = "day.html?date=" + formatDateISO(prevDate);
    if (nextLink) nextLink.href = "day.html?date=" + formatDateISO(nextDate);

    // Notes & Diary persistence per date
    const notesInput = document.getElementById("day-notes-input");
    const notesStatus = document.getElementById("notes-save-status");
    const diaryInput = document.getElementById("day-diary-input");
    const diaryStatus = document.getElementById("diary-save-status");

    const allNotes = safeReadStorage(STORAGE_KEYS.notes, {});
    const allDiary = safeReadStorage(STORAGE_KEYS.diary, {});

    if (notesInput) {
      notesInput.value = typeof allNotes[activeISO] === "string" ? allNotes[activeISO] : "";
      notesInput.addEventListener("input", function () {
        const latestNotes = safeReadStorage(STORAGE_KEYS.notes, {});
        latestNotes[activeISO] = notesInput.value;
        safeWriteStorage(STORAGE_KEYS.notes, latestNotes);
        if (notesStatus) notesStatus.textContent = "Saved locally";
      });
    }

    if (diaryInput) {
      diaryInput.value = typeof allDiary[activeISO] === "string" ? allDiary[activeISO] : "";
      diaryInput.addEventListener("input", function () {
        const latestDiary = safeReadStorage(STORAGE_KEYS.diary, {});
        latestDiary[activeISO] = diaryInput.value;
        safeWriteStorage(STORAGE_KEYS.diary, latestDiary);
        if (diaryStatus) diaryStatus.textContent = "Saved locally";
      });
    }

    const plannerDialog = document.getElementById("planner-modal-dialog");
    const plannerFrame = document.getElementById("planner-dialog-frame");
    const closePlannerBtn = document.getElementById("close-planner-dialog");

    function renderDaySections() {
      const approvedForDay = getSchedules().filter(function (s) {
        return s.status === "Approved" && s.date === activeISO;
      });

      const liturgicalList = document.getElementById("liturgical-list");
      const familyList = document.getElementById("family-list");
      const financeGrid = document.getElementById("finance-hours-grid");

      function populateSimpleSection(container, sectionName) {
        if (!container) return;
        container.textContent = "";
        const items = approvedForDay.filter(function (s) {
          return s.section === sectionName;
        });
        if (items.length === 0) {
          const empty = document.createElement("p");
          empty.className = "section-subtitle";
          empty.textContent = "No approved " + sectionName + " schedules for this date.";
          container.appendChild(empty);
          return;
        }
        items.forEach(function (item) {
          const card = document.createElement("div");
          card.className = "schedule-item-card";
          const title = document.createElement("strong");
          title.textContent = (item.time ? "[" + item.time + "] " : "") + item.title;
          const meta = document.createElement("span");
          meta.className = "schedule-meta";
          meta.textContent = "Source: " + item.source;
          card.appendChild(title);
          card.appendChild(meta);
          container.appendChild(card);
        });
      }

      populateSimpleSection(liturgicalList, "Liturgical");
      populateSimpleSection(familyList, "Family");

      if (financeGrid) {
        financeGrid.textContent = "";
        const financeItems = approvedForDay.filter(function (s) {
          return s.section === "Finance";
        });

        for (let h = 0; h < 24; h++) {
          const slotLabel = pad2(h) + ":00";
          const slotBtn = document.createElement("button");
          slotBtn.type = "button";
          slotBtn.className = "hour-slot";
          if (activeISO === todayISO && h === currentHour) {
            slotBtn.classList.add("is-current-hour");
          }

          const timeSpan = document.createElement("span");
          timeSpan.className = "hour-time";
          timeSpan.textContent = slotLabel;

          const matching = financeItems.filter(function (f) {
            return f.time === slotLabel;
          });

          const summarySpan = document.createElement("span");
          summarySpan.className = "hour-summary";
          summarySpan.textContent =
            matching.length > 0
              ? matching.map(function (m) { return m.title; }).join("; ")
              : "Open slot — click to schedule";

          slotBtn.appendChild(timeSpan);
          slotBtn.appendChild(summarySpan);

          slotBtn.addEventListener("click", function () {
            if (plannerFrame && plannerDialog && typeof plannerDialog.showModal === "function") {
              plannerFrame.src =
                "planner.html?date=" +
                encodeURIComponent(activeISO) +
                "&hour=" +
                encodeURIComponent(slotLabel) +
                "&embedded=1";
              plannerDialog.showModal();
            }
          });

          financeGrid.appendChild(slotBtn);
        }
      }
    }

    if (closePlannerBtn && plannerDialog) {
      closePlannerBtn.addEventListener("click", function () {
        plannerDialog.close();
        renderDaySections();
      });
    }

    window.addEventListener("message", function (event) {
      if (event.data && event.data.type === "wc-planner-saved") {
        if (plannerDialog && plannerDialog.open) {
          plannerDialog.close();
        }
        renderDaySections();
      }
    });

    renderDaySections();
  }

  function initPlannerPage() {
    const params = new URLSearchParams(window.location.search);
    const isEmbedded = params.get("embedded") === "1";
    if (isEmbedded) {
      const header = document.getElementById("planner-top-header");
      const footer = document.getElementById("footer");
      if (header) header.classList.add("hidden");
      if (footer) footer.classList.add("hidden");
    }

    const hourSelect = document.getElementById("planner-hour");
    const dateInput = document.getElementById("planner-date");
    const form = document.getElementById("planner-form");
    const errorEl = document.getElementById("planner-form-error");
    const successEl = document.getElementById("planner-form-success");

    populateHourSelect(hourSelect, false);

    const paramDate = params.get("date");
    const paramHour = params.get("hour");

    if (dateInput) {
      dateInput.value = parseISODate(paramDate) ? paramDate : formatDateISO(new Date());
    }
    if (hourSelect) {
      hourSelect.value = paramHour || pad2(new Date().getHours()) + ":00";
    }

    if (form) {
      form.addEventListener("submit", function (event) {
        event.preventDefault();
        const payload = {
          source: document.getElementById("planner-source").value,
          date: document.getElementById("planner-date").value,
          section: document.getElementById("planner-section").value,
          time: document.getElementById("planner-hour").value,
          title: document.getElementById("planner-title").value
        };

        const err = validateConsolidateInput(payload);
        if (err) {
          if (errorEl) errorEl.textContent = err;
          if (successEl) successEl.textContent = "";
          return;
        }
        if (errorEl) errorEl.textContent = "";

        const next = getSchedules();
        next.push({
          id: "sched-" + Date.now(),
          source: payload.source.trim(),
          date: payload.date,
          section: payload.section,
          time: payload.time,
          title: payload.title.trim(),
          status: "Approved"
        });
        saveSchedules(next);

        document.getElementById("planner-title").value = "";
        if (successEl) successEl.textContent = "Saved to " + payload.date + " at " + payload.time + ".";

        if (window.parent && window.parent !== window) {
          window.parent.postMessage({ type: "wc-planner-saved" }, "*");
        }
      });
    }
  }

  function initDashboardPage() {
    const objGrid = document.getElementById("dashboard-objectives-grid");
    const schedList = document.getElementById("dashboard-schedules-list");

    if (objGrid) {
      objGrid.textContent = "";
      const objectives = getObjectives();
      if (objectives.length === 0) {
        const empty = document.createElement("p");
        empty.className = "section-subtitle";
        empty.textContent = "No objectives saved in this browser.";
        objGrid.appendChild(empty);
      } else {
        objectives.forEach(function (obj) {
          objGrid.appendChild(renderObjectiveCard(obj, false));
        });
      }
    }

    if (schedList) {
      schedList.textContent = "";
      const approved = getSchedules().filter(function (s) {
        return s.status === "Approved";
      });
      if (approved.length === 0) {
        const empty = document.createElement("p");
        empty.className = "section-subtitle";
        empty.textContent = "No approved schedules saved in this browser.";
        schedList.appendChild(empty);
      } else {
        approved.forEach(function (item) {
          const card = document.createElement("div");
          card.className = "schedule-item-card";

          const info = document.createElement("div");
          const title = document.createElement("strong");
          title.textContent = item.title;

          const meta = document.createElement("div");
          meta.className = "schedule-meta";
          meta.textContent =
            item.date +
            " | Section: " +
            item.section +
            (item.time ? " | Time: " + item.time : "") +
            " | Source: " +
            item.source;

          info.appendChild(title);
          info.appendChild(meta);

          const openDay = document.createElement("a");
          openDay.href = "day.html?date=" + item.date;
          openDay.className = "btn btn-secondary btn-sm";
          openDay.textContent = "Open Day";

          card.appendChild(info);
          card.appendChild(openDay);
          schedList.appendChild(card);
        });
      }
    }
  }

  function syncYearText() {
    const yr = String(new Date().getFullYear());
    document.querySelectorAll("[data-current-year]").forEach(function (el) {
      el.textContent = yr;
    });
  }

  // Expose pure helpers for browser test-runner
  window.WholesomeCalendar = {
    STORAGE_KEYS: STORAGE_KEYS,
    safeReadStorage: safeReadStorage,
    safeWriteStorage: safeWriteStorage,
    formatDateISO: formatDateISO,
    parseISODate: parseISODate,
    validateObjectiveInput: validateObjectiveInput,
    validateConsolidateInput: validateConsolidateInput
  };

  document.addEventListener("DOMContentLoaded", function () {
    syncYearText();
    const page = document.body ? document.body.getAttribute("data-page") : "";

    if (page === "index") {
      initObjectivesSection(false);
      initCalendarSection();
    } else if (page === "objectives") {
      initObjectivesSection(true);
    } else if (page === "consolidate") {
      initConsolidatePage();
    } else if (page === "day") {
      initDayPage();
    } else if (page === "planner") {
      initPlannerPage();
    } else if (page === "dashboard") {
      initDashboardPage();
    }
  });
})();
