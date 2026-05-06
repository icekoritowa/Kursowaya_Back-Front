import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { CalendarDays, Clock, CheckCircle2, XCircle, Search, Eye, Edit, Trash2 } from "lucide-react";
import { addLog, useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { fetchAppointments, confirmAppointment, cancelAppointment } from "@/lib/appointmentsApi";
const statusLabels = {
  pending: { label: "\u041E\u0436\u0438\u0434\u0430\u0435\u0442", color: "text-yellow-500 border-yellow-500/30" },
  confirmed: { label: "\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0430", color: "text-primary border-primary/30" },
  completed: { label: "\u0417\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u0430", color: "text-green-500 border-green-500/30" },
  cancelled: { label: "\u041E\u0442\u043C\u0435\u043D\u0435\u043D\u0430", color: "text-destructive border-destructive/30" }
};
const Dashboard = () => {
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const { toast } = useToast();
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const canStaffActions = user?.role === "admin" || user?.role === "master";
  const { data: bookings = [], isLoading, isError, error } = useQuery({
    queryKey: ["appointments"],
    queryFn: fetchAppointments
  });
  const today = useMemo(() => (/* @__PURE__ */ new Date()).toLocaleDateString("sv-SE"), []);
  const filtered = useMemo(() => {
    return bookings.filter((b) => {
      const matchSearch = b.clientName.toLowerCase().includes(search.toLowerCase()) || b.masterName.toLowerCase().includes(search.toLowerCase()) || b.service.toLowerCase().includes(search.toLowerCase());
      const matchStatus = filterStatus === "all" || b.status === filterStatus;
      return matchSearch && matchStatus;
    });
  }, [bookings, search, filterStatus]);
  const stats = useMemo(() => {
    return {
      total: bookings.length,
      today: bookings.filter((b) => b.date === today).length,
      confirmed: bookings.filter((b) => b.status === "confirmed").length,
      cancelled: bookings.filter((b) => b.status === "cancelled").length
    };
  }, [bookings, today]);
  const invalidate = () => queryClient.invalidateQueries({ queryKey: ["appointments"] });
  const handleDelete = async (id) => {
    try {
      await cancelAppointment(id);
      await invalidate();
      addLog(`\u041E\u0442\u043C\u0435\u043D\u0430 \u0437\u0430\u043F\u0438\u0441\u0438 ${id}`);
      toast({ title: "\u0417\u0430\u043F\u0438\u0441\u044C \u043E\u0442\u043C\u0435\u043D\u0435\u043D\u0430" });
    } catch (e) {
      toast({
        title: "\u041E\u0448\u0438\u0431\u043A\u0430",
        description: e instanceof Error ? e.message : "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043C\u0435\u043D\u0438\u0442\u044C",
        variant: "destructive"
      });
    }
  };
  const handleConfirm = async (id) => {
    try {
      await confirmAppointment(id);
      await invalidate();
      addLog(`\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u0435 \u0437\u0430\u043F\u0438\u0441\u0438 ${id}`);
      toast({ title: "\u0417\u0430\u043F\u0438\u0441\u044C \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0430" });
    } catch (e) {
      toast({
        title: "\u041E\u0448\u0438\u0431\u043A\u0430",
        description: e instanceof Error ? e.message : "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u044C",
        variant: "destructive"
      });
    }
  };
  const handleStatusChange = async (id, status) => {
    if (status === "confirmed") {
      await handleConfirm(id);
      return;
    }
    toast({ title: "\u0421\u043C\u0435\u043D\u0430 \u0441\u0442\u0430\u0442\u0443\u0441\u0430", description: "\u0418\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439\u0442\u0435 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0443 \u0437\u0430\u043F\u0438\u0441\u0438 \u0438\u043B\u0438 API \u0434\u043B\u044F \u0434\u0440\u0443\u0433\u0438\u0445 \u0441\u0442\u0430\u0442\u0443\u0441\u043E\u0432." });
  };
  return <div className="space-y-6">
      <div>
        <h1 className="font-heading text-3xl font-bold text-foreground uppercase italic">
          Панель управления
        </h1>
        <p className="text-muted-foreground text-sm font-body mt-1">
          Записи из сервера (REST API)
        </p>
      </div>

      {isLoading && <p className="text-muted-foreground text-sm font-body">Загрузка записей…</p>}
      {isError && <p className="text-destructive text-sm font-body">
          {error instanceof Error ? error.message : "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0437\u0430\u043F\u0438\u0441\u0438"}
        </p>}

      {
    /* Stats */
  }
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
    { icon: CalendarDays, label: "\u0412\u0441\u0435\u0433\u043E \u0437\u0430\u043F\u0438\u0441\u0435\u0439", value: stats.total },
    { icon: Clock, label: "\u0421\u0435\u0433\u043E\u0434\u043D\u044F", value: stats.today },
    { icon: CheckCircle2, label: "\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u043E", value: stats.confirmed },
    { icon: XCircle, label: "\u041E\u0442\u043C\u0435\u043D\u0435\u043D\u043E", value: stats.cancelled }
  ].map((s, i) => <motion.div
    key={s.label}
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: i * 0.05 }}
    className="border border-border/30 p-4"
  >
            <s.icon className="w-5 h-5 text-primary mb-2" />
            <p className="font-heading text-2xl font-bold text-foreground">{s.value}</p>
            <p className="text-muted-foreground text-xs font-body">{s.label}</p>
          </motion.div>)}
      </div>

      {
    /* Filters */
  }
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
    type="text"
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    placeholder="Поиск по имени, мастеру, услуге..."
    className="w-full bg-secondary/50 border border-border/40 text-foreground font-body text-sm pl-10 pr-4 py-3 focus:outline-none focus:border-primary transition-colors"
    aria-label="Поиск записей"
  />
        </div>
        <select
    value={filterStatus}
    onChange={(e) => setFilterStatus(e.target.value)}
    className="bg-secondary/50 border border-border/40 text-foreground font-body text-sm px-4 py-3 focus:outline-none focus:border-primary"
    aria-label="Фильтр по статусу"
  >
          <option value="all">Все статусы</option>
          <option value="pending">Ожидает</option>
          <option value="confirmed">Подтверждена</option>
          <option value="completed">Завершена</option>
          <option value="cancelled">Отменена</option>
        </select>
      </div>

      {
    /* Table */
  }
      <div className="border border-border/30 overflow-x-auto">
        <table className="w-full text-sm font-body" role="table">
          <thead>
            <tr className="border-b border-border/30 text-muted-foreground text-xs uppercase tracking-wider">
              <th className="text-left p-4">Клиент</th>
              <th className="text-left p-4 hidden md:table-cell">Услуга</th>
              <th className="text-left p-4 hidden md:table-cell">Мастер</th>
              <th className="text-left p-4">Дата</th>
              <th className="text-left p-4">Статус</th>
              <th className="text-left p-4">Действия</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((b) => <tr key={b.id} className="border-b border-border/10 hover:bg-secondary/30 transition-colors">
                <td className="p-4 text-foreground">{b.clientName}</td>
                <td className="p-4 text-muted-foreground hidden md:table-cell">{b.service}</td>
                <td className="p-4 text-muted-foreground hidden md:table-cell">{b.masterName}</td>
                <td className="p-4 text-muted-foreground">
                  {b.date} {b.time}
                </td>
                <td className="p-4">
                  <span className={`text-xs border px-2 py-1 ${statusLabels[b.status].color}`}>
                    {statusLabels[b.status].label}
                  </span>
                </td>
                <td className="p-4">
                  <div className="flex gap-2">
                    <Link to={`/dashboard/booking/${b.id}`} className="text-muted-foreground hover:text-primary transition-colors" title="Просмотр">
                      <Eye className="w-4 h-4" />
                    </Link>
                    <Link to={`/dashboard/edit/${b.id}`} className="text-muted-foreground hover:text-primary transition-colors" title="Редактировать">
                      <Edit className="w-4 h-4" />
                    </Link>
                    {canStaffActions && b.status === "pending" && <button
    type="button"
    onClick={() => handleStatusChange(b.id, "confirmed")}
    className="text-muted-foreground hover:text-green-500 transition-colors"
    title="Подтвердить"
  >
                        <CheckCircle2 className="w-4 h-4" />
                      </button>}
                    {canStaffActions && b.status !== "cancelled" && <button type="button" onClick={() => handleDelete(b.id)} className="text-muted-foreground hover:text-destructive transition-colors" title="Отменить">
                        <Trash2 className="w-4 h-4" />
                      </button>}
                  </div>
                </td>
              </tr>)}
            {filtered.length === 0 && !isLoading && <tr>
                <td colSpan={6} className="p-8 text-center text-muted-foreground">
                  Записи не найдены
                </td>
              </tr>}
          </tbody>
        </table>
      </div>

      <p className="text-muted-foreground/40 text-xs font-body text-right">
        ГОСТ Р ИСО 9241 — табличное представление данных
      </p>
    </div>;
};
var stdin_default = Dashboard;
export {
  stdin_default as default
};
