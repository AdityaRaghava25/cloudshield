"use strict";

// CloudShield Security Dashboard

const severities = [
    "CRITICAL",
    "HIGH",
    "MEDIUM",
    "LOW"
];

const severityColors = {
    CRITICAL: "#ef4444",
    HIGH: "#fb923c",
    MEDIUM: "#facc15",
    LOW: "#4ade80"
};

const reports = {
    before: null,
    after: null
};

const byId = (id) => document.getElementById(id);

// Load a JSON security report

async function loadReport(path) {
    const response = await fetch(path);

    if (!response.ok) {
        throw new Error(
            `Report request failed: ${response.status}`
        );
    }

    const report = await response.json();

    if (!Array.isArray(report.Results)) {
        throw new Error("Invalid Trivy report");
    }

    return report;
}

// Extract vulnerability findings

function getVulnerabilities(report) {
    return report.Results.flatMap(
        result => result.Vulnerabilities || []
    );
}

// Calculate severity counts

function countSeverities(vulnerabilities) {
    const counts = {
        CRITICAL: 0,
        HIGH: 0,
        MEDIUM: 0,
        LOW: 0
    };

    vulnerabilities.forEach(vulnerability => {
        const severity = vulnerability.Severity;

        if (Object.hasOwn(counts, severity)) {
            counts[severity]++;
        }
    });

    return counts;
}

// Calculate operating system package count

function countPackages(report) {
    const osResults = report.Results.filter(
        result => result.Class === "os-pkgs"
    );

    const packageLists = osResults.filter(
        result => Array.isArray(result.Packages)
    );

    if (packageLists.length === 0) {
        return null;
    }

    return packageLists.reduce(
        (total, result) => total + result.Packages.length,
        0
    );
}

// Format scan date

function formatDate(value) {
    if (!value) return "Unavailable";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
        return "Unavailable";
    }

    return date.toLocaleString("en-IN", {
        timeZone: "Asia/Kolkata",
        dateStyle: "medium",
        timeStyle: "short"
    });
}

// Update dashboard metric cards

function updateMetrics() {
    const before = getVulnerabilities(reports.before);
    const after = getVulnerabilities(reports.after);

    const beforeTotal = before.length;
    const afterTotal = after.length;

    const reduction = beforeTotal > 0
        ? ((beforeTotal - afterTotal) / beforeTotal) * 100
        : null;

    byId("before-total").textContent = beforeTotal;
    byId("after-total").textContent = afterTotal;

    byId("reduction-rate").textContent =
        reduction === null
            ? "N/A"
            : `${Number(reduction.toFixed(1))}%`;

    byId("packages-scanned").textContent =
        countPackages(reports.before) ?? "N/A";

    byId("scan-date").textContent =
        `Baseline: ${formatDate(reports.before.CreatedAt)} IST | ` +
        `Patched: ${formatDate(reports.after.CreatedAt)} IST`;

    byId("data-status").textContent =
        "Both Trivy scan reports loaded successfully.";
}

// Generate severity chart

function renderSeverityChart() {
    const before = countSeverities(
        getVulnerabilities(reports.before)
    );

    const after = countSeverities(
        getVulnerabilities(reports.after)
    );

    const maxCount = Math.max(
        1,
        ...Object.values(before),
        ...Object.values(after)
    );

    const container = byId("severity-chart");
    container.replaceChildren();

    severities.forEach(severity => {
        const row = document.createElement("div");
        row.className = "chart-row";

        const label = document.createElement("span");
        label.textContent =
            severity.charAt(0) +
            severity.slice(1).toLowerCase();

        const bars = document.createElement("div");

        ["before", "after"].forEach(scan => {
            const value = scan === "before"
                ? before[severity]
                : after[severity];

            const track = document.createElement("div");
            track.className = "bar-track";
            track.style.marginBottom = "4px";

            const fill = document.createElement("div");
            fill.className = "bar-fill";
            fill.style.width =
                `${(value / maxCount) * 100}%`;

            fill.style.background =
                scan === "before"
                    ? severityColors[severity]
                    : "#38bdf8";

            track.title = `${scan}: ${value}`;
            track.appendChild(fill);
            bars.appendChild(track);
        });

        const count = document.createElement("span");
        count.textContent =
            `${before[severity]}/${after[severity]}`;

        row.append(label, bars, count);
        container.appendChild(row);
    });

    const legend = document.createElement("p");
    legend.textContent = "Counts shown as Before / After";
    legend.style.fontSize = "12px";
    legend.style.marginTop = "15px";

    container.appendChild(legend);
}

// Generate remediation comparison

function renderComparisonChart() {
    const before =
        getVulnerabilities(reports.before).length;

    const after =
        getVulnerabilities(reports.after).length;

    const container = byId("comparison-chart");

    container.innerHTML = `
        <div class="comparison-values">
            <div>
                <strong class="before-value">${before}</strong>
                <p>Before</p>
            </div>
            <div aria-hidden="true">→</div>
            <div>
                <strong class="after-value">${after}</strong>
                <p>After</p>
            </div>
        </div>
    `;

    const summary = document.createElement("p");

    summary.textContent =
        `Net reduction: ${before - after} findings`;

    summary.style.textAlign = "center";
    summary.style.fontSize = "13px";

    container.appendChild(summary);
}

// Render vulnerability inventory

function renderVulnerabilityTable() {
    const selectedScan = byId("scan-filter").value;

    if (!reports[selectedScan]) return;

    const search = byId("search-input")
        .value.trim().toLowerCase();

    const severity = byId("severity-filter").value;

    const vulnerabilities = getVulnerabilities(
        reports[selectedScan]
    );

    const filtered = vulnerabilities.filter(v => {
        const matchesSearch = [
            v.VulnerabilityID,
            v.PkgName,
            v.Title,
            v.InstalledVersion
        ].some(value =>
            String(value || "")
                .toLowerCase()
                .includes(search)
        );

        const matchesSeverity =
            severity === "ALL" ||
            v.Severity === severity;

        return matchesSearch && matchesSeverity;
    });

    filtered.sort((a, b) => {
        const rank = value => {
            const index = severities.indexOf(value);
            return index === -1 ? 99 : index;
        };

        return rank(a.Severity) - rank(b.Severity);
    });

    const table = byId("vulnerability-table");
    table.replaceChildren();

    byId("results-count").textContent =
        `Showing ${filtered.length} of ` +
        `${vulnerabilities.length} findings`;

    if (filtered.length === 0) {
        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 5;
        cell.className = "empty-state";

        cell.textContent =
            vulnerabilities.length === 0
                ? "No vulnerabilities detected in this scan."
                : "No findings match your filters.";

        row.appendChild(cell);
        table.appendChild(row);

        return;
    }

    filtered.forEach(vulnerability => {
        const row = document.createElement("tr");

        const values = [
            vulnerability.VulnerabilityID,
            vulnerability.PkgName,
            vulnerability.Severity,
            vulnerability.InstalledVersion,
            vulnerability.FixedVersion || "Not available"
        ];

        values.forEach((value, index) => {
            const cell = document.createElement("td");

            if (index === 2) {
                const badge = document.createElement("span");

                badge.className =
                    "severity " +
                    String(value || "").toLowerCase();

                badge.textContent = value || "Unknown";

                cell.appendChild(badge);
            } else {
                cell.textContent = value || "N/A";
            }

            row.appendChild(cell);
        });

        table.appendChild(row);
    });
}

// Search and filter event listeners

function setupFilters() {
    byId("search-input").addEventListener(
        "input",
        renderVulnerabilityTable
    );

    byId("severity-filter").addEventListener(
        "change",
        renderVulnerabilityTable
    );

    byId("scan-filter").addEventListener(
        "change",
        renderVulnerabilityTable
    );
}

// Sidebar navigation

function setupNavigation() {
    const links = document.querySelectorAll(".nav-link");

    function updateActiveLink() {
        const current = location.hash || "#overview";

        links.forEach(link => {
            const active =
                link.getAttribute("href") === current;

            link.classList.toggle("active", active);

            if (active) {
                link.setAttribute("aria-current", "location");
            } else {
                link.removeAttribute("aria-current");
            }
        });
    }

    window.addEventListener(
        "hashchange",
        updateActiveLink
    );

    updateActiveLink();
}

// Initialise the dashboard

async function initialiseDashboard() {
    setupNavigation();
    setupFilters();

    try {
        const [before, after] = await Promise.all([
            loadReport("../reports/nginx-before.json"),
            loadReport("../reports/nginx-after.json")
        ]);

        reports.before = before;
        reports.after = after;

        updateMetrics();
        renderSeverityChart();
        renderComparisonChart();
        renderVulnerabilityTable();

        console.log(
            "CloudShield dashboard loaded successfully."
        );

    } catch (error) {
        byId("data-status").textContent =
            `Unable to load reports: ${error.message}`;

        byId("data-status").style.color = "#f87171";

        console.error(error);
    }
}

initialiseDashboard();
