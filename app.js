(() => {
  "use strict";

  const CURRENT_YEAR = new Date().getFullYear();
  const MIN_INCORP_YEAR = 1850;

  // Official MCA CIN state / UT / ROC jurisdiction codes (current + legacy)
  const STATE_CODES = {
    AN: { name: "Andaman & Nicobar Islands" },
    AP: { name: "Andhra Pradesh" },
    AD: { name: "Andhra Pradesh", note: "Legacy ROC code" },
    AR: { name: "Arunachal Pradesh" },
    AS: { name: "Assam" },
    BR: { name: "Bihar" },
    BH: { name: "Bihar", note: "Legacy ROC code" },
    CH: { name: "Chandigarh" },
    CT: { name: "Chhattisgarh" },
    CG: { name: "Chhattisgarh", note: "Alternate code" },
    DN: { name: "Dadra & Nagar Haveli and Daman & Diu" },
    DD: { name: "Daman & Diu", note: "Legacy UT code" },
    DL: { name: "Delhi" },
    GA: { name: "Goa" },
    GJ: { name: "Gujarat" },
    HR: { name: "Haryana" },
    HP: { name: "Himachal Pradesh" },
    JK: { name: "Jammu & Kashmir / Ladakh" },
    JH: { name: "Jharkhand" },
    KA: { name: "Karnataka" },
    KL: { name: "Kerala" },
    LD: { name: "Lakshadweep" },
    MP: { name: "Madhya Pradesh" },
    MH: { name: "Maharashtra" },
    PN: { name: "Maharashtra", note: "ROC Pune" },
    MR: { name: "Maharashtra", note: "Legacy ROC code" },
    MN: { name: "Manipur" },
    ML: { name: "Meghalaya" },
    ME: { name: "Meghalaya / Maharashtra", note: "Legacy ROC code" },
    MZ: { name: "Mizoram" },
    MI: { name: "Mizoram", note: "Legacy ROC code" },
    NL: { name: "Nagaland" },
    OD: { name: "Odisha" },
    OR: { name: "Odisha", note: "Legacy code" },
    PY: { name: "Puducherry" },
    PB: { name: "Punjab" },
    RJ: { name: "Rajasthan" },
    SK: { name: "Sikkim" },
    TN: { name: "Tamil Nadu" },
    TZ: { name: "Tamil Nadu", note: "ROC Coimbatore" },
    TS: { name: "Telangana" },
    TG: { name: "Telangana", note: "Legacy code" },
    TR: { name: "Tripura" },
    UP: { name: "Uttar Pradesh" },
    UW: { name: "Uttar Pradesh", note: "Legacy ROC code" },
    UT: { name: "Uttarakhand" },
    UR: { name: "Uttarakhand", note: "Legacy code" },
    WB: { name: "West Bengal" },
    WR: { name: "West Bengal", note: "Legacy ROC code" },
  };

  // Official MCA CIN 3-letter company classification codes
  const COMPANY_TYPES = {
    PLC: "Public Limited Company",
    PTC: "Private Limited Company",
    OPC: "One Person Company",
    GOI: "Government Company (Central Govt.)",
    SGC: "State Government Company",
    FTC: "Subsidiary of a Foreign Company",
    NPL: "Not-for-Profit / Section 8 Company",
    NPF: "Not-for-Profit / Section 8 Company",
    GAP: "Public Company Limited by Guarantee",
    GAT: "Private Company Limited by Guarantee",
    ULL: "Public Company with Unlimited Liability",
    ULT: "Private Company with Unlimited Liability",
  };

  // 2-digit NIC division hints (broad context for CIN chars 2-3)
  const NIC_DIVISIONS = {
    "01": "Agriculture & farming",
    "02": "Forestry & logging",
    "03": "Fishing & aquaculture",
    "05": "Coal & lignite mining",
    "06": "Crude petroleum & natural gas",
    "10": "Food products manufacturing",
    "11": "Beverages",
    "13": "Textiles",
    "14": "Apparel",
    "15": "Textiles / leather",
    "17": "Textiles / paper products",
    "18": "Printing & recorded media",
    "20": "Chemicals",
    "21": "Pharmaceuticals",
    "22": "Rubber & plastics",
    "24": "Basic metals / manufacturing",
    "27": "Electrical equipment / metals",
    "28": "Machinery & equipment",
    "29": "Motor vehicles",
    "31": "Furniture / electrical",
    "35": "Electricity, gas & steam",
    "36": "Water collection & supply",
    "40": "Energy & utilities",
    "41": "Construction of buildings",
    "42": "Civil engineering",
    "45": "Construction / motor trade",
    "46": "Wholesale trade",
    "47": "Retail trade",
    "49": "Land transport",
    "50": "Water transport / trade",
    "51": "Air transport / wholesale",
    "52": "Warehousing & support",
    "55": "Hotels & accommodation",
    "56": "Food & beverage services",
    "58": "Publishing",
    "60": "Transport / broadcasting",
    "61": "Telecommunications",
    "62": "IT & computer programming",
    "63": "Information services",
    "64": "Financial services",
    "65": "Financial services / insurance",
    "66": "Auxiliary finance & insurance",
    "68": "Real estate",
    "70": "Management consultancy",
    "72": "Computer / R&D services",
    "73": "Advertising & market research",
    "74": "Other business activities",
    "80": "Education / security",
    "85": "Education / healthcare",
    "86": "Human health activities",
    "92": "Entertainment & sports",
    "93": "Other services / recreation",
  };

  const SAMPLE_INPUT = [
    "L17110MH1973PLC019786",
    "U72200KA2018PTC114321",
    "U74999DL2020OPC365123",
    "U40100TG2015SGC099412",
    "L23209GA1959GOI000112",
    "U85300TN2016NPL112045",
    "U72900MH2019FTC321009",
    "AAA-1234",
    "aab-9087",
    "AAA1234",
    "X17110MH1973PLC019786",
    "L17110ZZ2035XYZ000000",
    "L17110MH2010OPC019786",
    "INVALID-CODE",
  ].join("\n");

  // DOM references
  const inputEl = document.getElementById("identifier-input");
  const btnCheck = document.getElementById("btn-check");
  const btnSamples = document.getElementById("btn-samples");
  const btnClear = document.getElementById("btn-clear");
  const btnExportCsv = document.getElementById("btn-export-csv");
  const btnCopyTsv = document.getElementById("btn-copy-tsv");
  const btnTheme = document.getElementById("btn-theme");
  const lineCounter = document.getElementById("line-counter");
  const resultsSection = document.getElementById("results-section");
  const tbody = document.getElementById("results-tbody");
  const tableEmpty = document.getElementById("table-empty");
  const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
  const toastEl = document.getElementById("toast");

  const statTotal = document.getElementById("stat-total");
  const statValid = document.getElementById("stat-valid");
  const statInvalid = document.getElementById("stat-invalid");
  const statCompanies = document.getElementById("stat-companies");
  const statLlps = document.getElementById("stat-llps");

  let lastResults = [];
  let activeFilter = "all";
  let toastTimer = null;

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function csvCell(value) {
    const str = String(value ?? "");
    const safe = /^[=+\-@\t\r]/.test(str) ? "'" + str : str;
    return '"' + safe.replace(/"/g, '""') + '"';
  }

  function updateLineCounter() {
    const count = inputEl.value
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean).length;
    lineCounter.innerHTML = `${count} ${count === 1 ? "line" : "lines"} ready &middot; Press <kbd>Ctrl</kbd>+<kbd>Enter</kbd> to check`;
  }

  function validateCin(normalized, raw) {
    const errors = [];
    const warnings = [];
    const notes = [];

    if (raw !== normalized) {
      notes.push("Normalized to uppercase / trimmed.");
    }

    const listingChar = normalized.slice(0, 1);
    const nicCode = normalized.slice(1, 6);
    const stateCode = normalized.slice(6, 8);
    const yearStr = normalized.slice(8, 12);
    const typeCode = normalized.slice(12, 15);
    const serial = normalized.slice(15, 21);

    let listing = "";
    if (listingChar === "L") {
      listing = "Listed";
    } else if (listingChar === "U") {
      listing = "Unlisted";
    } else {
      errors.push(`Char 1 ('${listingChar}'): must be 'L' (Listed) or 'U' (Unlisted).`);
    }

    if (!/^\d{5}$/.test(nicCode)) {
      errors.push(`Chars 2–6 ('${nicCode}'): industry/NIC code must be 5 digits.`);
    } else {
      const div = NIC_DIVISIONS[nicCode.slice(0, 2)];
      if (div) {
        notes.push(`NIC ${nicCode}: ${div}.`);
      } else {
        notes.push(`NIC code: ${nicCode}.`);
      }
    }

    let stateName = "";
    if (!/^[A-Z]{2}$/.test(stateCode)) {
      errors.push(`Chars 7–8 ('${stateCode}'): state code must be 2 letters.`);
    } else if (STATE_CODES[stateCode]) {
      const entry = STATE_CODES[stateCode];
      stateName = entry.name;
      if (entry.note) {
        notes.push(`${stateCode}: ${entry.note}.`);
      }
    } else {
      errors.push(`Chars 7–8 ('${stateCode}'): unrecognized MCA state/UT code.`);
    }

    let year = "";
    if (!/^\d{4}$/.test(yearStr)) {
      errors.push(`Chars 9–12 ('${yearStr}'): incorporation year must be 4 digits.`);
    } else {
      const y = Number(yearStr);
      if (y < MIN_INCORP_YEAR || y > CURRENT_YEAR) {
        errors.push(`Chars 9–12 ('${yearStr}'): year must be between ${MIN_INCORP_YEAR} and ${CURRENT_YEAR}.`);
      } else {
        year = yearStr;
      }
    }

    let companyType = "";
    if (!/^[A-Z]{3}$/.test(typeCode)) {
      errors.push(`Chars 13–15 ('${typeCode}'): company type code must be 3 letters.`);
    } else if (COMPANY_TYPES[typeCode]) {
      companyType = COMPANY_TYPES[typeCode];
    } else {
      errors.push(`Chars 13–15 ('${typeCode}'): unrecognized company type code (expected e.g. PLC, PTC, OPC, GOI, SGC, FTC, NPL).`);
    }

    if (!/^\d{6}$/.test(serial)) {
      errors.push(`Chars 16–21 ('${serial}'): ROC registration number must be 6 digits.`);
    } else if (serial === "000000") {
      warnings.push("Registration serial number is 000000 (unusual).");
    }

    if (typeCode === "OPC" && /^\d{4}$/.test(yearStr) && Number(yearStr) < 2014) {
      warnings.push("One Person Companies (OPC) were introduced under the Companies Act, 2013 (effective 2014).");
    }

    return {
      raw,
      value: normalized,
      valid: errors.length === 0,
      entity: "Company",
      kind: "CIN",
      listing,
      listingChar,
      nicCode,
      stateCode,
      state: stateName,
      year,
      typeCode,
      companyType,
      serial,
      errors,
      warnings,
      notes,
      duplicate: false,
    };
  }

  function validateLlpin(raw, normalized) {
    const errors = [];
    const notes = [];
    const warnings = [];

    if (raw !== normalized) {
      notes.push("Normalized to uppercase / trimmed.");
    }

    if (/^[A-Z]{3}-\d{4}$/.test(normalized)) {
      notes.push("LLPIN does not encode listing status, state, year, or industry.");
      return {
        raw,
        value: normalized,
        valid: true,
        entity: "LLP",
        kind: "LLPIN",
        listing: "N/A",
        state: "",
        year: "",
        companyType: "Limited Liability Partnership",
        typeCode: "LLP",
        errors,
        warnings,
        notes,
        duplicate: false,
      };
    }

    if (/^[A-Z]{3}\d{4}$/.test(normalized)) {
      errors.push("Missing hyphen separator — LLPIN must be formatted as AAA-1234.");
    } else if (normalized.includes("-")) {
      const parts = normalized.split("-");
      if (parts.length !== 2) {
        errors.push("LLPIN must contain exactly one hyphen (AAA-1234).");
      } else {
        const [prefix, suffix] = parts;
        if (!/^[A-Z]{3}$/.test(prefix)) {
          errors.push(`Prefix ('${prefix}'): must be exactly 3 letters (A–Z).`);
        }
        if (!/^\d{4}$/.test(suffix)) {
          errors.push(`Suffix ('${suffix}'): must be exactly 4 digits (0–9).`);
        }
      }
    } else {
      errors.push("Invalid LLPIN format — expected 3 letters, a hyphen, and 4 digits (e.g. AAA-1234).");
    }

    return {
      raw,
      value: normalized,
      valid: false,
      entity: "LLP",
      kind: "LLPIN",
      listing: "",
      state: "",
      year: "",
      companyType: "",
      typeCode: "",
      errors,
      warnings,
      notes,
      duplicate: false,
    };
  }

  function inspectIdentifier(rawLine) {
    const raw = rawLine.trim();
    const normalized = raw.toUpperCase();

    if (/[^A-Z0-9-]/.test(normalized)) {
      const badChars = Array.from(new Set(normalized.match(/[^A-Z0-9-]/g) || [])).join(" ");
      return {
        raw,
        value: normalized,
        valid: false,
        entity: "Unknown",
        kind: "Unknown",
        listing: "",
        state: "",
        year: "",
        companyType: "",
        errors: [`Contains invalid character(s): ${badChars}. CIN uses letters & digits; LLPIN uses letters, digits & one hyphen.`],
        warnings: [],
        notes: [],
        duplicate: false,
      };
    }

    // Exact 21-char CIN candidate (no hyphen)
    if (normalized.length === 21 && !normalized.includes("-")) {
      return validateCin(normalized, raw);
    }

    // Exact 8-char or 7-char LLPIN candidate, or contains hyphen near start
    if (
      normalized.length === 8 ||
      normalized.length === 7 ||
      (normalized.length <= 10 && normalized.includes("-"))
    ) {
      return validateLlpin(raw, normalized);
    }

    // Near-miss CIN (length 15-25 without hyphen) — run structural checks too
    const errors = [
      `Invalid length (${normalized.length} characters). Expected a 21-character CIN (e.g. L17110MH1973PLC019786) or an 8-character LLPIN (e.g. AAA-1234).`,
    ];

    if (normalized.length > 21) {
      errors.push(`${normalized.length - 21} extra character(s) for a CIN.`);
    } else if (normalized.length >= 15) {
      errors.push(`Missing ${21 - normalized.length} character(s) for a CIN.`);
    }

    return {
      raw,
      value: normalized,
      valid: false,
      entity: "Unknown",
      kind: "Unknown",
      listing: "",
      state: "",
      year: "",
      companyType: "",
      errors,
      warnings: [],
      notes: [],
      duplicate: false,
    };
  }

  function formatIdHtml(item) {
    if (item.kind === "CIN" && item.value.length === 21) {
      return `<div class="cin-segments" title="Listing | NIC | State | Year | Type | Serial">` +
        `<span class="seg seg-listing">${escapeHtml(item.value.slice(0, 1))}</span>` +
        `<span class="seg seg-nic">${escapeHtml(item.value.slice(1, 6))}</span>` +
        `<span class="seg seg-state">${escapeHtml(item.value.slice(6, 8))}</span>` +
        `<span class="seg seg-year">${escapeHtml(item.value.slice(8, 12))}</span>` +
        `<span class="seg seg-type">${escapeHtml(item.value.slice(12, 15))}</span>` +
        `<span class="seg seg-serial">${escapeHtml(item.value.slice(15, 21))}</span>` +
        `</div>`;
    }
    if (item.kind === "LLPIN" && item.valid) {
      const [p, s] = item.value.split("-");
      return `<div class="cin-segments">` +
        `<span class="seg seg-listing">${escapeHtml(p)}</span>` +
        `<span class="seg seg-dash">-</span>` +
        `<span class="seg seg-serial">${escapeHtml(s)}</span>` +
        `</div>`;
    }
    return `<span class="id-text">${escapeHtml(item.raw)}</span>`;
  }

  function renderResults() {
    const filtered = lastResults.filter((r) => {
      if (activeFilter === "valid") return r.valid;
      if (activeFilter === "invalid") return !r.valid;
      if (activeFilter === "company") return r.entity === "Company";
      if (activeFilter === "llp") return r.entity === "LLP";
      return true;
    });

    if (filtered.length === 0) {
      tbody.innerHTML = "";
      tableEmpty.classList.remove("hidden");
      return;
    }

    tableEmpty.classList.add("hidden");

    tbody.innerHTML = filtered
      .map((item) => {
        const statusBadge = item.valid
          ? `<span class="badge badge-valid">&#10003; Valid</span>`
          : `<span class="badge badge-invalid">&#10007; Invalid</span>`;

        const dupBadge = item.duplicate
          ? `<span class="badge badge-dup" title="Appears more than once in your input">Dup</span>`
          : "";

        let entityCell = `<span class="muted">&mdash;</span>`;
        if (item.entity === "Company") {
          entityCell = `<span class="badge badge-company">Company</span><span class="sub-code">CIN</span>`;
        } else if (item.entity === "LLP") {
          entityCell = `<span class="badge badge-llp">LLP</span><span class="sub-code">LLPIN</span>`;
        }

        let listingCell = `<span class="muted">&mdash;</span>`;
        if (item.listing === "Listed") {
          listingCell = `<span class="badge badge-listed">Listed</span>`;
        } else if (item.listing === "Unlisted") {
          listingCell = `<span class="badge badge-unlisted">Unlisted</span>`;
        } else if (item.listing === "N/A") {
          listingCell = `<span class="muted">N/A (LLP)</span>`;
        }

        const stateCell = item.state
          ? `${escapeHtml(item.state)}<span class="sub-code">${escapeHtml(item.stateCode)}</span>`
          : item.stateCode
          ? `<span class="muted">${escapeHtml(item.stateCode)}</span>`
          : `<span class="muted">&mdash;</span>`;

        const yearCell = item.year
          ? `<span class="mono">${escapeHtml(item.year)}</span>`
          : `<span class="muted">&mdash;</span>`;

        const typeCell = item.companyType
          ? `${escapeHtml(item.companyType)}${item.typeCode && item.entity === "Company" ? `<span class="sub-code">${escapeHtml(item.typeCode)}</span>` : ""}`
          : `<span class="muted">&mdash;</span>`;

        const detailsParts = [];
        if (item.errors.length > 0) {
          detailsParts.push(
            `<ul class="issue-list">${item.errors.map((e) => `<li>${escapeHtml(e)}</li>`).join("")}</ul>`
          );
        }
        if (item.warnings.length > 0) {
          detailsParts.push(
            item.warnings.map((w) => `<div class="warn-note">&#9888; ${escapeHtml(w)}</div>`).join("")
          );
        }
        if (item.notes.length > 0) {
          detailsParts.push(
            `<div class="meta-note">${item.notes.map((n) => escapeHtml(n)).join(" ")}</div>`
          );
        }

        const idSub =
          item.raw !== item.value
            ? `<span class="id-sub">Input: ${escapeHtml(item.raw)}</span>`
            : "";

        return `
          <tr class="result-row ${item.valid ? "" : "is-invalid"}">
            <td class="col-id">
              <button type="button" class="copy-id-btn" data-copy="${escapeHtml(item.value)}" title="Click to copy ${escapeHtml(item.value)}">
                ${formatIdHtml(item)}
              </button>
              ${idSub}
            </td>
            <td>${statusBadge}${dupBadge}</td>
            <td>${entityCell}</td>
            <td>${listingCell}</td>
            <td>${stateCell}</td>
            <td>${yearCell}</td>
            <td>${typeCell}</td>
            <td class="col-notes">${detailsParts.join("") || '<span class="muted">&mdash;</span>'}</td>
          </tr>
        `;
      })
      .join("");
  }

  function updateStats(results) {
    const valid = results.filter((r) => r.valid).length;
    const invalid = results.length - valid;
    const companies = results.filter((r) => r.entity === "Company").length;
    const llps = results.filter((r) => r.entity === "LLP").length;

    statTotal.textContent = results.length;
    statValid.textContent = valid;
    statInvalid.textContent = invalid;
    statCompanies.textContent = companies;
    statLlps.textContent = llps;
  }

  function runCheck() {
    const lines = inputEl.value
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean);

    if (lines.length === 0) {
      resultsSection.classList.add("hidden");
      lastResults = [];
      showToast("Paste at least one CIN or LLPIN.");
      return;
    }

    const seen = new Set();
    lastResults = lines.map((line) => {
      const result = inspectIdentifier(line);
      if (seen.has(result.value)) {
        result.duplicate = true;
      } else {
        seen.add(result.value);
      }
      return result;
    });

    resultsSection.classList.remove("hidden");
    updateStats(lastResults);
    renderResults();
  }

  function exportCsv() {
    if (lastResults.length === 0) return;
    const headers = [
      "Identifier",
      "Status",
      "Entity",
      "Format",
      "Listing",
      "State",
      "State Code",
      "Year",
      "Company Type",
      "Type Code",
      "Duplicate",
      "Errors",
      "Warnings",
      "Notes",
    ];
    const rows = lastResults.map((r) => [
      r.value,
      r.valid ? "Valid" : "Invalid",
      r.entity,
      r.kind,
      r.listing || "",
      r.state || "",
      r.stateCode || "",
      r.year || "",
      r.companyType || "",
      r.typeCode || "",
      r.duplicate ? "Yes" : "No",
      r.errors.join("; "),
      r.warnings.join("; "),
      r.notes.join("; "),
    ]);

    const csv = [headers, ...rows].map((row) => row.map(csvCell).join(",")).join("\r\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "cin-llpin-check-results.csv";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("Exported CSV file.");
  }

  async function copyTsv() {
    if (lastResults.length === 0) return;
    const headers = ["Identifier", "Status", "Entity", "Listing", "State", "Year", "Company Type", "Details"];
    const rows = lastResults.map((r) => [
      r.value,
      r.valid ? "Valid" : "Invalid",
      r.entity,
      r.listing || "",
      r.state || "",
      r.year || "",
      r.companyType || "",
      [...r.errors, ...r.warnings, ...r.notes].join(" | "),
    ]);
    const tsv = [headers, ...rows].map((row) => row.join("\t")).join("\n");
    try {
      await navigator.clipboard.writeText(tsv);
      showToast("Copied table to clipboard.");
    } catch {
      showToast("Clipboard unavailable — use Export CSV.");
    }
  }

  // Event listeners
  inputEl.addEventListener("input", updateLineCounter);
  inputEl.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      e.preventDefault();
      runCheck();
    }
  });

  btnCheck.addEventListener("click", runCheck);

  btnSamples.addEventListener("click", () => {
    inputEl.value = SAMPLE_INPUT;
    updateLineCounter();
    runCheck();
  });

  btnClear.addEventListener("click", () => {
    inputEl.value = "";
    lastResults = [];
    updateLineCounter();
    resultsSection.classList.add("hidden");
    inputEl.focus();
  });

  btnExportCsv.addEventListener("click", exportCsv);
  btnCopyTsv.addEventListener("click", copyTsv);

  // Click any identifier badge in the table to copy it
  tbody.addEventListener("click", async (e) => {
    const btn = e.target.closest(".copy-id-btn");
    if (!btn) return;
    const value = btn.dataset.copy;
    try {
      await navigator.clipboard.writeText(value);
      showToast(`Copied ${value}`);
    } catch {
      showToast("Clipboard unavailable.");
    }
  });

  // Theme toggle (persisted in localStorage)
  if (btnTheme) {
    try {
      const savedTheme = localStorage.getItem("cin-checker-theme");
      if (savedTheme === "dark" || savedTheme === "light") {
        document.documentElement.setAttribute("data-theme", savedTheme);
      }
    } catch {
      // Ignore storage errors in restricted contexts
    }

    btnTheme.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem("cin-checker-theme", next);
      } catch {
        // Ignore storage errors
      }
    });
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeFilter = btn.dataset.filter;
      renderResults();
    });
  });

  updateLineCounter();
})();
