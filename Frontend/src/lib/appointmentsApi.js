import { apiFetch } from "./api";
function statusFromCode(code) {
  const c = (code || "").toLowerCase();
  if (c === "pending" || c === "confirmed" || c === "completed" || c === "cancelled") {
    return c;
  }
  return "pending";
}
function extractPhone(comment) {
  const m = comment.match(/Тел:\s*([^\n]+)/);
  return m ? m[1].trim() : "\u2014";
}
function extractBranch(comment) {
  const m = comment.match(/Филиал:\s*([^\n]+)/);
  return m ? m[1].trim() : "\u2014";
}
function extractNotes(comment) {
  const parts = comment.split("\n\n");
  if (parts.length > 1) return parts.slice(1).join("\n\n").trim() || void 0;
  const lines = comment.split("\n").filter((l) => !l.startsWith("\u0422\u0435\u043B:") && !l.startsWith("\u0424\u0438\u043B\u0438\u0430\u043B:"));
  const rest = lines.join("\n").trim();
  return rest || void 0;
}
function appointmentToRow(a) {
  const start = a.start_datetime ? new Date(a.start_datetime) : null;
  const date = start ? start.toLocaleDateString("sv-SE") : "";
  const time = start ? start.toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit", hour12: false }) : "";
  const price = a.service?.price ? Number.parseFloat(String(a.service.price)) : 0;
  return {
    id: String(a.id),
    clientName: a.client?.full_name || "\u2014",
    clientPhone: extractPhone(a.comment || ""),
    masterName: a.master?.full_name || "\u2014",
    service: a.service?.service_name || "\u2014",
    date,
    time,
    branch: extractBranch(a.comment || ""),
    status: statusFromCode(a.status?.status_code),
    price: Number.isFinite(price) ? price : 0,
    notes: extractNotes(a.comment || "")
  };
}
async function fetchAppointments() {
  const rows = await apiFetch("/api/appointments/");
  return Array.isArray(rows) ? rows.map(appointmentToRow) : [];
}
async function confirmAppointment(id) {
  return apiFetch(`/api/appointments/${id}/confirm/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: "{}"
  });
}
async function cancelAppointment(id, comment) {
  return apiFetch(`/api/appointments/${id}/`, {
    method: "DELETE",
    body: comment ? JSON.stringify({ comment }) : void 0
  });
}
export {
  appointmentToRow,
  cancelAppointment,
  confirmAppointment,
  fetchAppointments
};
