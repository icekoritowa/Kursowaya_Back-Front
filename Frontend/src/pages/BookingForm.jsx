import { useState, useEffect, useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { addLog, useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { apiFetch } from "@/lib/api";
import { ArrowLeft } from "lucide-react";
function parseComment(comment) {
  const phoneM = comment.match(/Тел:\s*([^\n]*)/);
  const branchM = comment.match(/Филиал:\s*([^\n]*)/);
  const phone = phoneM ? phoneM[1].trim() : "";
  const branch = branchM ? branchM[1].trim() : "";
  const rest = comment.replace(/Тел:\s*[^\n]*/g, "").replace(/Филиал:\s*[^\n]*/g, "").replace(/\n\n+/g, "\n").trim();
  return { phone, branch, notes: rest };
}
function buildComment(phone, branch, notes) {
  const base = [`\u0422\u0435\u043B: ${phone}`, `\u0424\u0438\u043B\u0438\u0430\u043B: ${branch}`];
  if (notes.trim()) base.push("", notes.trim());
  return base.join("\n");
}
function splitDateTime(iso) {
  if (!iso) return { date: "", time: "" };
  const d = new Date(iso);
  return {
    date: d.toLocaleDateString("sv-SE"),
    time: `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`
  };
}
const BookingForm = () => {
  const { id } = useParams();
  const isEdit = !!id;
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useAuth();
  const [services, setServices] = useState([]);
  const [statuses, setStatuses] = useState([]);
  const [masters, setMasters] = useState([]);
  const [clients, setClients] = useState([]);
  const [catalogError, setCatalogError] = useState(null);
  const [clientId, setClientId] = useState(0);
  const [masterId, setMasterId] = useState(0);
  const [serviceId, setServiceId] = useState(0);
  const [statusId, setStatusId] = useState(0);
  const [form, setForm] = useState({
    clientName: "",
    clientPhone: "",
    masterName: "",
    service: "",
    date: "",
    time: "",
    branch: "",
    status: "pending",
    notes: ""
  });
  const selectedService = useMemo(() => services.find((s) => s.id === serviceId), [services, serviceId]);
  const displayPrice = selectedService ? Number.parseFloat(String(selectedService.price)) || 0 : 0;
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const [svc, st, mas] = await Promise.all([
          apiFetch("/api/services/"),
          apiFetch("/api/statuses/"),
          apiFetch("/api/users/?role=master")
        ]);
        if (cancelled) return;
        setServices(Array.isArray(svc) ? svc : []);
        setStatuses(Array.isArray(st) ? st : []);
        setMasters(Array.isArray(mas) ? mas : []);
        if (user?.role === "admin" || user?.role === "master") {
          const cl = await apiFetch("/api/users/?role=client");
          if (!cancelled) setClients(Array.isArray(cl) ? cl : []);
        }
      } catch (e) {
        if (!cancelled) setCatalogError(e instanceof Error ? e.message : "\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u0441\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u0438\u043A\u043E\u0432");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [user?.role]);
  useEffect(() => {
    if (!isEdit || !id) return;
    let cancelled = false;
    (async () => {
      try {
        const a = await apiFetch(`/api/appointments/${id}/`);
        if (cancelled || !a) return;
        const { date, time } = splitDateTime(a.start_datetime);
        const { phone, branch, notes } = parseComment(a.comment || "");
        setClientId(a.client?.id ?? 0);
        setMasterId(a.master?.id ?? 0);
        setServiceId(a.service?.id ?? 0);
        setStatusId(a.status?.id ?? 0);
        setForm({
          clientName: a.client?.full_name || "",
          clientPhone: phone,
          masterName: a.master?.full_name || "",
          service: a.service?.service_name || "",
          date,
          time,
          branch,
          status: a.status?.status_code?.toLowerCase() || "pending",
          notes
        });
      } catch (e) {
        if (!cancelled) {
          toast({
            title: "\u041E\u0448\u0438\u0431\u043A\u0430",
            description: e instanceof Error ? e.message : "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0437\u0430\u043F\u0438\u0441\u044C",
            variant: "destructive"
          });
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [id, isEdit, toast]);
  useEffect(() => {
    const m = masters.find((x) => x.id === masterId);
    if (m) setForm((p) => ({ ...p, masterName: m.full_name }));
  }, [masterId, masters]);
  useEffect(() => {
    const s = services.find((x) => x.id === serviceId);
    if (s) setForm((p) => ({ ...p, service: s.service_name }));
  }, [serviceId, services]);
  useEffect(() => {
    const c = clients.find((x) => x.id === clientId);
    if (c) setForm((p) => ({ ...p, clientName: c.full_name }));
  }, [clientId, clients]);
  const handleSubmit = async (e) => {
    e.preventDefault();
    const pending = statuses.find((s) => s.status_code.toLowerCase() === "pending");
    const createStatusId = isEdit ? statusId : pending?.id || statusId;
    if (!masterId || !serviceId || !createStatusId) {
      toast({ title: "\u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0444\u043E\u0440\u043C\u0443", description: "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043C\u0430\u0441\u0442\u0435\u0440\u0430, \u0443\u0441\u043B\u0443\u0433\u0443 \u0438 \u0441\u0442\u0430\u0442\u0443\u0441.", variant: "destructive" });
      return;
    }
    if ((user?.role === "admin" || user?.role === "master") && !clientId) {
      toast({ title: "\u041A\u043B\u0438\u0435\u043D\u0442", description: "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043A\u043B\u0438\u0435\u043D\u0442\u0430 \u0438\u0437 \u0441\u043F\u0438\u0441\u043A\u0430.", variant: "destructive" });
      return;
    }
    const start_datetime = `${form.date}T${form.time}:00`;
    const comment = buildComment(form.clientPhone, form.branch, form.notes);
    const body = {
      master_id: masterId,
      service_id: serviceId,
      status_id: createStatusId,
      start_datetime,
      comment
    };
    if (user?.role === "admin" || user?.role === "master") {
      body.client_id = clientId;
    }
    try {
      if (isEdit) {
        await apiFetch(`/api/appointments/${id}/`, {
          method: "PATCH",
          body: JSON.stringify({
            ...body,
            status_id: statusId || createStatusId
          })
        });
        addLog(`\u0420\u0435\u0434\u0430\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u0437\u0430\u043F\u0438\u0441\u0438 ${id}`);
        toast({ title: "\u0417\u0430\u043F\u0438\u0441\u044C \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0430" });
      } else {
        await apiFetch("/api/appointments/", {
          method: "POST",
          body: JSON.stringify(body)
        });
        addLog(`\u0421\u043E\u0437\u0434\u0430\u043D\u0438\u0435 \u043D\u043E\u0432\u043E\u0439 \u0437\u0430\u043F\u0438\u0441\u0438: ${form.clientName || user?.name}`);
        toast({ title: "\u0417\u0430\u043F\u0438\u0441\u044C \u0441\u043E\u0437\u0434\u0430\u043D\u0430" });
      }
      navigate("/dashboard");
    } catch (err) {
      toast({
        title: "\u041E\u0448\u0438\u0431\u043A\u0430",
        description: err instanceof Error ? err.message : "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C",
        variant: "destructive"
      });
    }
  };
  const set = (key, value) => setForm((p) => ({ ...p, [key]: value }));
  return <div className="max-w-2xl">
      <button
    type="button"
    onClick={() => navigate("/dashboard")}
    className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors text-sm font-body mb-6"
  >
        <ArrowLeft className="w-4 h-4" /> Назад к списку
      </button>

      <h1 className="font-heading text-3xl font-bold text-foreground uppercase italic mb-6">
        {isEdit ? "\u0420\u0435\u0434\u0430\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u0437\u0430\u043F\u0438\u0441\u0438" : "\u041D\u043E\u0432\u0430\u044F \u0437\u0430\u043F\u0438\u0441\u044C"}
      </h1>

      {catalogError && <p className="text-destructive text-sm font-body mb-4">{catalogError}</p>}

      <form onSubmit={handleSubmit} className="border border-border/40 p-8 space-y-5">
        {(user?.role === "admin" || user?.role === "master") && <div>
            <label htmlFor="clientId" className="block text-xs uppercase tracking-wider text-muted-foreground font-body mb-2">
              Клиент *
            </label>
            <select
    id="clientId"
    required
    value={clientId || ""}
    onChange={(e) => setClientId(Number(e.target.value))}
    className="w-full bg-secondary/50 border border-border/40 text-foreground font-body text-sm px-4 py-3 focus:outline-none focus:border-primary"
  >
              <option value="">Выберите клиента</option>
              {clients.map((c) => <option key={c.id} value={c.id}>
                  {c.full_name} {c.email ? `(${c.email})` : ""}
                </option>)}
            </select>
          </div>}

        {user?.role === "client" && <p className="text-muted-foreground text-sm font-body">
            Клиент: <span className="text-foreground">{user.name}</span> (вы)
          </p>}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label htmlFor="clientPhone" className="block text-xs uppercase tracking-wider text-muted-foreground font-body mb-2">
              Телефон *
            </label>
            <input
    id="clientPhone"
    required
    value={form.clientPhone}
    onChange={(e) => set("clientPhone", e.target.value)}
    className="w-full bg-secondary/50 border border-border/40 text-foreground font-body text-sm px-4 py-3 focus:outline-none focus:border-primary transition-colors"
    placeholder="+7 (999) 123-45-67"
  />
          </div>
          <div>
            <label htmlFor="branch" className="block text-xs uppercase tracking-wider text-muted-foreground font-body mb-2">
              Филиал *
            </label>
            <input
    id="branch"
    required
    value={form.branch}
    onChange={(e) => set("branch", e.target.value)}
    className="w-full bg-secondary/50 border border-border/40 text-foreground font-body text-sm px-4 py-3 focus:outline-none focus:border-primary transition-colors"
    placeholder="Например, Тверская"
  />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label htmlFor="service" className="block text-xs uppercase tracking-wider text-muted-foreground font-body mb-2">
              Услуга *
            </label>
            <select
    id="service"
    required
    value={serviceId || ""}
    onChange={(e) => setServiceId(Number(e.target.value))}
    className="w-full bg-secondary/50 border border-border/40 text-foreground font-body text-sm px-4 py-3 focus:outline-none focus:border-primary"
  >
              <option value="">Выберите услугу</option>
              {services.map((s) => <option key={s.id} value={s.id}>
                  {s.service_name} — {Number.parseFloat(String(s.price)).toLocaleString("ru-RU")} ₽
                </option>)}
            </select>
          </div>
          <div>
            <label htmlFor="master" className="block text-xs uppercase tracking-wider text-muted-foreground font-body mb-2">
              Мастер *
            </label>
            <select
    id="master"
    required
    value={masterId || ""}
    onChange={(e) => setMasterId(Number(e.target.value))}
    className="w-full bg-secondary/50 border border-border/40 text-foreground font-body text-sm px-4 py-3 focus:outline-none focus:border-primary"
  >
              <option value="">Выберите мастера</option>
              {masters.map((m) => <option key={m.id} value={m.id}>
                  {m.full_name}
                </option>)}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label htmlFor="date" className="block text-xs uppercase tracking-wider text-muted-foreground font-body mb-2">
              Дата *
            </label>
            <input
    id="date"
    type="date"
    required
    value={form.date}
    onChange={(e) => set("date", e.target.value)}
    className="w-full bg-secondary/50 border border-border/40 text-foreground font-body text-sm px-4 py-3 focus:outline-none focus:border-primary transition-colors"
  />
          </div>
          <div>
            <label htmlFor="time" className="block text-xs uppercase tracking-wider text-muted-foreground font-body mb-2">
              Время *
            </label>
            <input
    id="time"
    type="time"
    required
    value={form.time}
    onChange={(e) => set("time", e.target.value)}
    className="w-full bg-secondary/50 border border-border/40 text-foreground font-body text-sm px-4 py-3 focus:outline-none focus:border-primary transition-colors"
  />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs uppercase tracking-wider text-muted-foreground font-body mb-2">Цена (из услуги)</label>
            <p className="text-foreground font-body text-sm py-3 border border-border/20 px-4 bg-secondary/20">
              {displayPrice ? `${displayPrice.toLocaleString("ru-RU")} \u20BD` : "\u2014"}
            </p>
          </div>
          {isEdit && <div>
              <label htmlFor="status" className="block text-xs uppercase tracking-wider text-muted-foreground font-body mb-2">
                Статус
              </label>
              <select
    id="status"
    value={statusId || ""}
    onChange={(e) => {
      const sid = Number(e.target.value);
      setStatusId(sid);
      const st = statuses.find((s) => s.id === sid);
      if (st) setForm((p) => ({ ...p, status: st.status_code.toLowerCase() }));
    }}
    className="w-full bg-secondary/50 border border-border/40 text-foreground font-body text-sm px-4 py-3 focus:outline-none focus:border-primary"
  >
                {statuses.map((s) => <option key={s.id} value={s.id}>
                    {s.status_name}
                  </option>)}
              </select>
            </div>}
        </div>

        <div>
          <label htmlFor="notes" className="block text-xs uppercase tracking-wider text-muted-foreground font-body mb-2">
            Примечания
          </label>
          <textarea
    id="notes"
    rows={3}
    value={form.notes}
    onChange={(e) => set("notes", e.target.value)}
    className="w-full bg-secondary/50 border border-border/40 text-foreground font-body text-sm px-4 py-3 focus:outline-none focus:border-primary transition-colors resize-none"
  />
        </div>

        <div className="flex gap-3">
          <button
    type="submit"
    className="border border-primary text-primary font-heading text-sm uppercase tracking-[0.2em] px-8 py-3 hover:bg-primary hover:text-primary-foreground transition-all duration-300"
  >
            {isEdit ? "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C" : "\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u0437\u0430\u043F\u0438\u0441\u044C"}
          </button>
          <button
    type="button"
    onClick={() => navigate("/dashboard")}
    className="border border-border/40 text-muted-foreground font-heading text-sm uppercase tracking-[0.2em] px-8 py-3 hover:border-foreground/30 transition-all duration-300"
  >
            Отмена
          </button>
        </div>
      </form>
    </div>;
};
var stdin_default = BookingForm;
export {
  stdin_default as default
};
