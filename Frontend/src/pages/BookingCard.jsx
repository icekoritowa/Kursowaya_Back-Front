import { useParams, useNavigate, Link } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api";
import { appointmentToRow } from "@/lib/appointmentsApi";
import { ArrowLeft, Edit, User, Phone, Scissors, MapPin, CalendarDays, Clock, CreditCard, FileText } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { Progress } from "@/components/ui/progress";
import {
  fetchAiDataForAppointment,
  fetchNoShowModelInfo,
  parsePercent,
  predictNoShowForAppointment
} from "@/lib/aiApi";
const statusLabels = {
  pending: { label: "\u041E\u0436\u0438\u0434\u0430\u0435\u0442 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u044F", color: "text-yellow-500 border-yellow-500/30 bg-yellow-500/5" },
  confirmed: { label: "\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0430", color: "text-primary border-primary/30 bg-primary/5" },
  completed: { label: "\u0417\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u0430", color: "text-green-500 border-green-500/30 bg-green-500/5" },
  cancelled: { label: "\u041E\u0442\u043C\u0435\u043D\u0435\u043D\u0430", color: "text-destructive border-destructive/30 bg-destructive/5" }
};
const riskLabel = {
  green: { label: "\u041D\u0438\u0437\u043A\u0438\u0439 \u0440\u0438\u0441\u043A", cls: "text-green-500 border-green-500/30 bg-green-500/5" },
  yellow: { label: "\u0421\u0440\u0435\u0434\u043D\u0438\u0439 \u0440\u0438\u0441\u043A", cls: "text-yellow-500 border-yellow-500/30 bg-yellow-500/5" },
  red: { label: "\u0412\u044B\u0441\u043E\u043A\u0438\u0439 \u0440\u0438\u0441\u043A", cls: "text-destructive border-destructive/30 bg-destructive/5" }
};
const BookingCard = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { user } = useAuth();
  const canSeeAi = user?.role === "admin" || user?.role === "master";
  const { data: raw, isLoading, isError } = useQuery({
    queryKey: ["appointment", id],
    queryFn: () => apiFetch(`/api/appointments/${id}/`),
    enabled: !!id
  });
  const { data: modelInfo } = useQuery({
    queryKey: ["ai", "model-info"],
    queryFn: fetchNoShowModelInfo,
    enabled: canSeeAi,
    staleTime: 6e4
  });
  const { data: aiData, isLoading: aiLoading, isError: aiIsError, error: aiError } = useQuery({
    queryKey: ["ai", "ai-data", id],
    queryFn: () => fetchAiDataForAppointment(id),
    enabled: canSeeAi && !!id
  });
  const predictMutation = useMutation({
    mutationFn: () => predictNoShowForAppointment(id),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["ai", "ai-data", id] });
    }
  });
  const booking = raw ? appointmentToRow(raw) : null;
  if (isLoading) {
    return <p className="text-muted-foreground font-body text-sm py-12 text-center">Загрузка…</p>;
  }
  if (isError || !booking) {
    return <div className="text-center py-20">
        <p className="text-muted-foreground font-body">Запись не найдена</p>
        <button type="button" onClick={() => navigate("/dashboard")} className="text-primary hover:underline text-sm mt-2">
          Вернуться
        </button>
      </div>;
  }
  const st = statusLabels[booking.status] || statusLabels.pending;
  const fields = [
    { icon: User, label: "\u041A\u043B\u0438\u0435\u043D\u0442", value: booking.clientName },
    { icon: Phone, label: "\u0422\u0435\u043B\u0435\u0444\u043E\u043D", value: booking.clientPhone },
    { icon: Scissors, label: "\u0423\u0441\u043B\u0443\u0433\u0430", value: booking.service },
    { icon: User, label: "\u041C\u0430\u0441\u0442\u0435\u0440", value: booking.masterName },
    { icon: MapPin, label: "\u0424\u0438\u043B\u0438\u0430\u043B", value: booking.branch },
    { icon: CalendarDays, label: "\u0414\u0430\u0442\u0430", value: booking.date },
    { icon: Clock, label: "\u0412\u0440\u0435\u043C\u044F", value: booking.time },
    { icon: CreditCard, label: "\u0421\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u044C", value: `${booking.price.toLocaleString("ru-RU")} \u20BD` }
  ];
  const probability = parsePercent(aiData?.prediction_probability);
  const risk = aiData?.master_risk_color ? riskLabel[aiData.master_risk_color] : void 0;
  return <div className="max-w-2xl">
      <button
    type="button"
    onClick={() => navigate("/dashboard")}
    className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors text-sm font-body mb-6"
  >
        <ArrowLeft className="w-4 h-4" /> Назад к списку
      </button>

      <div className="flex items-center justify-between mb-6">
        <h1 className="font-heading text-3xl font-bold text-foreground uppercase italic">
          Карточка записи
        </h1>
        <Link
    to={`/dashboard/edit/${booking.id}`}
    className="flex items-center gap-2 border border-primary/50 text-primary text-xs font-heading uppercase tracking-wider px-4 py-2 hover:bg-primary hover:text-primary-foreground transition-all"
  >
          <Edit className="w-3 h-3" /> Редактировать
        </Link>
      </div>

      <div className="border border-border/40">
        <div className={`px-8 py-4 border-b border-border/20 ${st.color}`}>
          <span className="text-sm font-heading uppercase tracking-wider">
            {st.label}
          </span>
        </div>

        <div className="p-8 space-y-5">
          {fields.map((f) => <div key={f.label} className="flex items-start gap-4">
              <f.icon className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-muted-foreground text-xs uppercase tracking-wider font-body">{f.label}</p>
                <p className="text-foreground font-body text-sm mt-0.5">{f.value}</p>
              </div>
            </div>)}

          {booking.notes && <div className="flex items-start gap-4">
              <FileText className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-muted-foreground text-xs uppercase tracking-wider font-body">Примечания</p>
                <p className="text-foreground font-body text-sm mt-0.5">{booking.notes}</p>
              </div>
            </div>}

          {canSeeAi && <div className="pt-2">
              <div className="border border-border/40">
                <div className="px-6 py-4 border-b border-border/20 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-foreground font-heading uppercase tracking-wider text-sm">AI-анализ (риск неявки)</p>
                    <p className="text-muted-foreground text-xs font-body mt-1">
                      Модель: {modelInfo?.model_version || "\u2014"} • {modelInfo?.model_type || "\u2014"} •{" "}
                      {modelInfo?.is_trained ? "\u043E\u0431\u0443\u0447\u0435\u043D\u0430" : "\u043D\u0435 \u043E\u0431\u0443\u0447\u0435\u043D\u0430/\u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u0430"}
                    </p>
                  </div>
                  <button
    type="button"
    onClick={() => predictMutation.mutate()}
    disabled={predictMutation.isPending}
    className="border border-primary/50 text-primary text-xs font-heading uppercase tracking-wider px-4 py-2 hover:bg-primary hover:text-primary-foreground transition-all disabled:opacity-50"
    title="Рассчитать прогноз и сохранить в AI-данные"
  >
                    {predictMutation.isPending ? "\u0420\u0430\u0441\u0447\u0451\u0442\u2026" : "\u0420\u0430\u0441\u0441\u0447\u0438\u0442\u0430\u0442\u044C"}
                  </button>
                </div>

                <div className="px-6 py-5 space-y-4">
                  {aiLoading && <p className="text-muted-foreground text-sm font-body">Загрузка AI-данных…</p>}

                  {aiIsError && <p className="text-destructive text-sm font-body">
                      {aiError instanceof Error ? aiError.message : "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C AI-\u0434\u0430\u043D\u043D\u044B\u0435"}
                    </p>}

                  {!aiLoading && !aiIsError && !aiData && <p className="text-muted-foreground text-sm font-body">
                      AI-данных ещё нет. Нажмите «Рассчитать», чтобы получить прогноз.
                    </p>}

                  {aiData && <>
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2">
                          <span className={`text-xs border px-2 py-1 ${risk?.cls || "text-muted-foreground border-border/40"}`}>
                            {risk?.label || "\u2014"}
                          </span>
                          <span className="text-muted-foreground text-xs font-body">
                            Вероятность: <span className="text-foreground">{aiData.prediction_probability}</span>
                          </span>
                        </div>
                        <span className="text-muted-foreground text-xs font-body">
                          {aiData.inference_time_ms ? `\u0438\u043D\u0444\u0435\u0440\u0435\u043D\u0441: ${aiData.inference_time_ms} \u043C\u0441` : ""}
                        </span>
                      </div>

                      <Progress value={probability ?? 0} className="h-3" />

                      <div className="bg-secondary/40 border border-border/30 p-4">
                        <p className="text-muted-foreground text-xs uppercase tracking-wider font-body">Рекомендация</p>
                        <p className="text-foreground font-body text-sm mt-1">{aiData.admin_recommendation || "\u2014"}</p>
                      </div>
                    </>}

                  {predictMutation.isError && <p className="text-destructive text-sm font-body">
                      {predictMutation.error instanceof Error ? predictMutation.error.message : "\u041E\u0448\u0438\u0431\u043A\u0430 \u0440\u0430\u0441\u0447\u0451\u0442\u0430 AI"}
                    </p>}
                </div>
              </div>
            </div>}
        </div>

        <div className="px-8 py-4 border-t border-border/20">
          <p className="text-muted-foreground/40 text-xs font-body">
            ID: {booking.id} • ГОСТ Р ИСО 9241 — карточка объекта
          </p>
        </div>
      </div>
    </div>;
};
var stdin_default = BookingCard;
export {
  stdin_default as default
};
