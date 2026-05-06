import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Shield, Users, Clock, Trash2 } from "lucide-react";
import { Navigate } from "react-router-dom";
import { getLogs, useAuth } from "@/contexts/AuthContext";
import { apiFetch } from "@/lib/api";
import { fetchAppointments } from "@/lib/appointmentsApi";
function roleLabel(roleName) {
  const r = roleName.toLowerCase();
  if (r === "client") return "\u041A\u043B\u0438\u0435\u043D\u0442";
  if (r === "master") return "\u041C\u0430\u0441\u0442\u0435\u0440";
  if (r === "admin") return "\u0410\u0434\u043C\u0438\u043D";
  return roleName || "\u2014";
}
const AdminPanel = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("users");
  const { data: apiUsers = [], isError: usersError } = useQuery({
    queryKey: ["admin-users"],
    queryFn: () => apiFetch("/api/users/"),
    enabled: user?.role === "admin"
  });
  const { data: auditLogs = [], isError: auditError } = useQuery({
    queryKey: ["admin-audit"],
    queryFn: () => apiFetch("/api/audit-logs/"),
    enabled: user?.role === "admin"
  });
  const { data: bookings = [] } = useQuery({
    queryKey: ["appointments"],
    queryFn: fetchAppointments,
    enabled: user?.role === "admin"
  });
  const localLogs = activeTab === "local" ? getLogs() : [];
  const stats = {
    users: user?.role === "admin" ? apiUsers.length : 0,
    bookings: bookings.length,
    revenue: bookings.filter((b) => b.status === "completed").reduce((sum, b) => sum + b.price, 0)
  };
  if (user?.role !== "admin") {
    return <Navigate to="/dashboard" replace />;
  }
  return <div className="space-y-6">
      <div>
        <h1 className="font-heading text-3xl font-bold text-foreground uppercase italic flex items-center gap-3">
          <Shield className="w-7 h-7 text-primary" />
          Администрирование
        </h1>
        <p className="text-muted-foreground text-sm font-body mt-1">
          Пользователи, журнал сервера и локальные события интерфейса
        </p>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {[
    { label: "\u041F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0438 (API)", value: stats.users },
    { label: "\u0417\u0430\u043F\u0438\u0441\u0438", value: stats.bookings },
    { label: "\u0412\u044B\u0440\u0443\u0447\u043A\u0430 (\u0437\u0430\u0432\u0435\u0440\u0448\u0451\u043D\u043D\u044B\u0435)", value: `${stats.revenue.toLocaleString("ru-RU")} \u20BD` }
  ].map((s, i) => <motion.div
    key={s.label}
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: i * 0.05 }}
    className="border border-border/30 p-4"
  >
            <p className="font-heading text-2xl font-bold text-primary">{s.value}</p>
            <p className="text-muted-foreground text-xs font-body">{s.label}</p>
          </motion.div>)}
      </div>

      <div className="flex gap-1 border-b border-border/20 flex-wrap">
        {[
    { key: "users", label: "\u041F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0438", icon: Users },
    { key: "logs", label: "\u0416\u0443\u0440\u043D\u0430\u043B \u0441\u0435\u0440\u0432\u0435\u0440\u0430", icon: Clock },
    { key: "local", label: "\u041B\u043E\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0436\u0443\u0440\u043D\u0430\u043B UI", icon: Clock }
  ].map((tab) => <button
    key={tab.key}
    type="button"
    onClick={() => setActiveTab(tab.key)}
    className={`flex items-center gap-2 px-6 py-3 text-sm font-heading uppercase tracking-wider transition-colors border-b-2 -mb-px ${activeTab === tab.key ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"}`}
  >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>)}
      </div>

      {usersError && <p className="text-destructive text-sm">Не удалось загрузить пользователей.</p>}
      {auditError && <p className="text-destructive text-sm">Не удалось загрузить журнал аудита.</p>}

      {activeTab === "users" && <div className="border border-border/30 overflow-x-auto">
          <table className="w-full text-sm font-body" role="table">
            <thead>
              <tr className="border-b border-border/30 text-muted-foreground text-xs uppercase tracking-wider">
                <th className="text-left p-4">Имя</th>
                <th className="text-left p-4">Email</th>
                <th className="text-left p-4">Роль</th>
                <th className="text-left p-4 hidden md:table-cell">Регистрация</th>
                <th className="text-left p-4">Действия</th>
              </tr>
            </thead>
            <tbody>
              {apiUsers.map((u) => <tr key={u.id} className="border-b border-border/10 hover:bg-secondary/30 transition-colors">
                  <td className="p-4 text-foreground">{u.full_name}</td>
                  <td className="p-4 text-muted-foreground">{u.email}</td>
                  <td className="p-4">
                    <span
    className={`text-xs border px-2 py-1 ${u.role?.role_name?.toLowerCase() === "admin" ? "text-primary border-primary/30" : u.role?.role_name?.toLowerCase() === "master" ? "text-blue-400 border-blue-400/30" : "text-muted-foreground border-border/30"}`}
  >
                      {roleLabel(u.role?.role_name || "")}
                    </span>
                  </td>
                  <td className="p-4 text-muted-foreground hidden md:table-cell">
                    {u.registration_date ? new Date(u.registration_date).toLocaleString("ru-RU") : "\u2014"}
                  </td>
                  <td className="p-4">
                    <button type="button" className="text-muted-foreground hover:text-destructive transition-colors opacity-40 cursor-not-allowed" title="Удаление только через Django Admin">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>)}
            </tbody>
          </table>
        </div>}

      {activeTab === "logs" && <div className="border border-border/30">
          {auditLogs.length === 0 ? <p className="p-8 text-center text-muted-foreground text-sm">Журнал аудита пуст или недоступен</p> : <div className="divide-y divide-border/10 max-h-[500px] overflow-y-auto">
              {auditLogs.map((log) => <div key={log.id} className="flex items-start gap-4 p-4 hover:bg-secondary/20 transition-colors">
                  <Clock className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-foreground text-sm font-body">
                      {log.action_type} · {log.action_object} · {log.result}
                    </p>
                    <p className="text-muted-foreground text-xs font-body mt-0.5">
                      {new Date(log.action_datetime).toLocaleString("ru-RU")}
                    </p>
                  </div>
                </div>)}
            </div>}
        </div>}

      {activeTab === "local" && <div className="border border-border/30">
          {localLogs.length === 0 ? <p className="p-8 text-center text-muted-foreground text-sm">Локальный журнал пуст</p> : <div className="divide-y divide-border/10 max-h-[500px] overflow-y-auto">
              {localLogs.map((log, i) => <div key={i} className="flex items-start gap-4 p-4 hover:bg-secondary/20 transition-colors">
                  <Clock className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-foreground text-sm font-body">{log.action}</p>
                    <p className="text-muted-foreground text-xs font-body mt-0.5">
                      {new Date(log.timestamp).toLocaleString("ru-RU")}
                    </p>
                  </div>
                </div>)}
            </div>}
        </div>}

      <p className="text-muted-foreground/40 text-xs font-body text-right">
        ГОСТ Р ИСО 9241 — экран администратора и журнал действий
      </p>
    </div>;
};
var stdin_default = AdminPanel;
export {
  stdin_default as default
};
