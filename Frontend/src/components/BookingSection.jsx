import { useState } from "react";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";
import { Check } from "lucide-react";
const serviceOptions = [
  "\u0421\u0442\u0440\u0438\u0436\u043A\u0430",
  "\u0421\u0442\u0440\u0438\u0436\u043A\u0430 \u043D\u043E\u0436\u043D\u0438\u0446\u0430\u043C\u0438",
  "\u041C\u043E\u0434\u0435\u043B\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u0431\u043E\u0440\u043E\u0434\u044B",
  "\u041A\u043E\u0440\u043E\u043B\u0435\u0432\u0441\u043A\u043E\u0435 \u0431\u0440\u0438\u0442\u044C\u0451",
  "\u0421\u0442\u0440\u0438\u0436\u043A\u0430 + \u0431\u043E\u0440\u043E\u0434\u0430",
  "\u041A\u043E\u043C\u043F\u043B\u0435\u043A\u0441 (\u0432\u0441\u0451 \u0432\u043A\u043B\u044E\u0447\u0435\u043D\u043E)",
  "\u0423\u0445\u043E\u0434 \u0437\u0430 \u043B\u0438\u0446\u043E\u043C",
  "\u0422\u043E\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435"
];
const branches = [
  "\u041C\u043E\u0441\u043A\u0432\u0430 \u2014 \u0410\u0432\u0438\u0430\u043C\u043E\u0442\u043E\u0440\u043D\u0430\u044F",
  "\u041C\u043E\u0441\u043A\u0432\u0430 \u2014 \u0410\u043A\u0430\u0434\u0435\u043C\u0438\u0447\u0435\u0441\u043A\u0430\u044F",
  "\u041C\u043E\u0441\u043A\u0432\u0430 \u2014 \u0414\u0438\u043D\u0430\u043C\u043E PRIME",
  "\u041C\u043E\u0441\u043A\u0432\u0430 \u2014 \u0412\u0414\u041D\u0425",
  "\u0421\u0430\u043D\u043A\u0442-\u041F\u0435\u0442\u0435\u0440\u0431\u0443\u0440\u0433 \u2014 \u041B\u0435\u0441\u043D\u0430\u044F",
  "\u0421\u0430\u043D\u043A\u0442-\u041F\u0435\u0442\u0435\u0440\u0431\u0443\u0440\u0433 \u2014 \u041F\u0438\u043E\u043D\u0435\u0440\u0441\u043A\u0430\u044F",
  "\u0415\u043A\u0430\u0442\u0435\u0440\u0438\u043D\u0431\u0443\u0440\u0433 \u2014 \u0410\u0437\u0438\u043D\u0430",
  "\u041A\u0430\u0437\u0430\u043D\u044C \u2014 \u0426\u0435\u043D\u0442\u0440"
];
const timeSlots = [
  "10:00",
  "10:30",
  "11:00",
  "11:30",
  "12:00",
  "12:30",
  "13:00",
  "13:30",
  "14:00",
  "14:30",
  "15:00",
  "15:30",
  "16:00",
  "16:30",
  "17:00",
  "17:30",
  "18:00",
  "18:30",
  "19:00",
  "19:30",
  "20:00",
  "20:30"
];
const BookingSection = () => {
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "",
    branch: "",
    date: "",
    time: ""
  });
  const update = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.service || !form.branch || !form.date || !form.time) {
      toast({ title: "\u0417\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u0435 \u0432\u0441\u0435 \u043F\u043E\u043B\u044F", variant: "destructive" });
      return;
    }
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4e3);
    setForm({ name: "", phone: "", service: "", branch: "", date: "", time: "" });
  };
  const inputClass = "w-full bg-secondary border border-border px-4 py-3.5 text-foreground font-body text-sm placeholder:text-muted-foreground/40 focus:outline-none focus:border-primary transition-colors appearance-none";
  return <section id="booking" className="py-20 px-4 border-t border-border/20">
      <div className="container max-w-4xl">
        <motion.h2
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="font-heading text-5xl md:text-7xl font-bold text-foreground uppercase italic mb-4"
  >
          Запись
        </motion.h2>
        <p className="text-muted-foreground font-body text-sm mb-12">
          Выбери филиал, услугу и удобное время — мы всё подготовим к твоему визиту
        </p>

        {submitted ? <motion.div
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    className="border border-primary/30 p-12 text-center"
  >
            <div className="w-16 h-16 border border-primary rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="w-8 h-8 text-primary" />
            </div>
            <h3 className="font-heading text-2xl uppercase text-foreground mb-2">Вы записаны!</h3>
            <p className="text-muted-foreground text-sm font-body">
              Ожидайте подтверждение по SMS
            </p>
          </motion.div> : <motion.form
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    onSubmit={handleSubmit}
    className="border border-border/40 p-8 md:p-10 space-y-5"
  >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="text-xs uppercase tracking-wider text-muted-foreground mb-2 block font-heading">
                  Имя
                </label>
                <input
    type="text"
    value={form.name}
    onChange={(e) => update("name", e.target.value)}
    placeholder="Ваше имя"
    className={inputClass}
  />
              </div>
              <div>
                <label className="text-xs uppercase tracking-wider text-muted-foreground mb-2 block font-heading">
                  Телефон
                </label>
                <input
    type="tel"
    value={form.phone}
    onChange={(e) => update("phone", e.target.value)}
    placeholder="+7 (___) ___-__-__"
    className={inputClass}
  />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="text-xs uppercase tracking-wider text-muted-foreground mb-2 block font-heading">
                  Филиал
                </label>
                <select value={form.branch} onChange={(e) => update("branch", e.target.value)} className={inputClass}>
                  <option value="">Выберите филиал</option>
                  {branches.map((b) => <option key={b} value={b}>{b}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs uppercase tracking-wider text-muted-foreground mb-2 block font-heading">
                  Услуга
                </label>
                <select value={form.service} onChange={(e) => update("service", e.target.value)} className={inputClass}>
                  <option value="">Выберите услугу</option>
                  {serviceOptions.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="text-xs uppercase tracking-wider text-muted-foreground mb-2 block font-heading">
                  Дата
                </label>
                <input
    type="date"
    value={form.date}
    onChange={(e) => update("date", e.target.value)}
    className={inputClass}
  />
              </div>
              <div>
                <label className="text-xs uppercase tracking-wider text-muted-foreground mb-2 block font-heading">
                  Время
                </label>
                <select value={form.time} onChange={(e) => update("time", e.target.value)} className={inputClass}>
                  <option value="">Выберите время</option>
                  {timeSlots.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
            </div>

            <button
    type="submit"
    className="w-full bg-primary text-primary-foreground font-heading text-base uppercase tracking-[0.2em] py-4 hover:bg-accent transition-colors duration-300 mt-2"
  >
              Записаться
            </button>

            <p className="text-muted-foreground/50 text-xs text-center font-body">
              Нажимая кнопку, вы соглашаетесь с политикой обработки персональных данных
            </p>
          </motion.form>}
      </div>
    </section>;
};
var stdin_default = BookingSection;
export {
  stdin_default as default
};
