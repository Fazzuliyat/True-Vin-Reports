document.getElementById("year").textContent = new Date().getFullYear();

const params = new URLSearchParams(window.location.search);
const vin = (params.get("vin") || sessionStorage.getItem("tvr_vin") || "").toUpperCase();
document.getElementById("reportVin").textContent = vin || "NO VIN PROVIDED";

/**
 * MVP payment check — see the security note in app.js and README.md.
 * This only checks a flag in the current browser's sessionStorage,
 * which is NOT tamper-proof. Replace this block with a call to your
 * backend (e.g. GET /api/orders/:orderId) that confirms the PayPal
 * order was actually captured server-side before rendering data.
 */
const paid = sessionStorage.getItem("tvr_paid") === "true";

const lockedNotice = document.getElementById("lockedNotice");
const reportBody = document.getElementById("reportBody");

if (!paid || !isValidVin(vin)) {
  lockedNotice.classList.remove("hidden");
} else {
  reportBody.classList.remove("hidden");
  loadReport(vin);
}

async function loadReport(vin) {
  try {
    const decoded = JSON.parse(sessionStorage.getItem("tvr_decoded") || "null") || await decodeVin(vin);
    renderSpecTable(decoded);

    const [recalls, complaints] = await Promise.all([
      getRecalls(decoded.Make, decoded.Model, decoded.ModelYear),
      getComplaints(decoded.Make, decoded.Model, decoded.ModelYear),
    ]);
    renderRecalls(recalls);
    renderComplaints(complaints);
  } catch (err) {
    console.error(err);
    reportBody.insertAdjacentHTML("beforeend", `<p style="color:var(--red)">Something went wrong loading live data. Please refresh.</p>`);
  }
}

function renderSpecTable(d) {
  const rows = [
    ["Year", d.ModelYear], ["Make", d.Make], ["Model", d.Model], ["Trim", d.Trim],
    ["Body class", d.BodyClass], ["Engine cylinders", d.EngineCylinders],
    ["Fuel type", d.FuelTypePrimary], ["Drive type", d.DriveType],
    ["Plant country", d.PlantCountry], ["Plant city", d.PlantCity],
    ["GVWR", d.GVWR], ["Manufacturer", d.Manufacturer],
  ].filter(([, v]) => v);

  const table = document.getElementById("specTable");
  table.innerHTML = "<tr><th>Field</th><th>Value</th></tr>" +
    rows.map(([k, v]) => `<tr><td>${k}</td><td>${v}</td></tr>`).join("");
}

function renderRecalls(recalls) {
  const el = document.getElementById("recallsList");
  if (!recalls.length) {
    el.innerHTML = `<p><span class="status-pill status-clear">No open recalls found</span></p>`;
    return;
  }
  el.innerHTML = `<p><span class="status-pill status-flag">${recalls.length} recall(s) on file</span></p>` +
    recalls.map(r => `
      <div class="recall-item">
        <h4>${r.Component || "Component not specified"}</h4>
        <p>${r.Summary || "No summary provided."}</p>
      </div>
    `).join("");
}

function renderComplaints(complaints) {
  document.getElementById("complaintsSummary").textContent =
    `${complaints.length} complaint(s) reported to NHTSA for this make/model/year`;
  const table = document.getElementById("complaintsTable");
  if (!complaints.length) {
    table.innerHTML = "";
    return;
  }
  const rows = complaints.slice(0, 15);
  table.innerHTML = "<tr><th>Component</th><th>Date filed</th><th>Summary</th></tr>" +
    rows.map(c => `
      <tr>
        <td>${c.components || "—"}</td>
        <td>${c.dateComplaintFiled || "—"}</td>
        <td>${(c.summary || "").slice(0, 160)}${(c.summary || "").length > 160 ? "…" : ""}</td>
      </tr>
    `).join("");
}
