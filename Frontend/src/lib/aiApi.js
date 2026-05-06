import { apiFetch } from "@/lib/api";
async function fetchNoShowModelInfo() {
  return apiFetch("/api/ai/model-info/");
}
async function fetchAiTrainingRuns() {
  return apiFetch("/api/ai-training-runs/");
}
async function runAiTraining(params) {
  return apiFetch("/api/ai-training-runs/run/", {
    method: "POST",
    body: JSON.stringify({
      threshold: params?.threshold ?? 0.5,
      notes: params?.notes ?? ""
    })
  });
}
async function fetchAllAiData() {
  return apiFetch("/api/ai-data/");
}
async function fetchAiDataForAppointment(appointmentId) {
  const list = await apiFetch(`/api/ai-data/?appointment_id=${appointmentId}`);
  if (!Array.isArray(list) || list.length === 0) return null;
  return list[0] ?? null;
}
async function predictNoShowForAppointment(appointmentId) {
  return apiFetch(`/api/appointments/${appointmentId}/predict-no-show/`, {
    method: "POST",
    body: "{}"
  });
}
function parsePercent(value) {
  if (value === null || value === void 0) return null;
  if (typeof value === "number") return Number.isFinite(value) ? value : null;
  const m = String(value).match(/-?\d+(\.\d+)?/);
  if (!m) return null;
  const n = Number.parseFloat(m[0]);
  return Number.isFinite(n) ? n : null;
}
export {
  fetchAiDataForAppointment,
  fetchAiTrainingRuns,
  fetchAllAiData,
  fetchNoShowModelInfo,
  parsePercent,
  predictNoShowForAppointment,
  runAiTraining
};
