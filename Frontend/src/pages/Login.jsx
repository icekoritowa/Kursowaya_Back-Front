import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";
const Login = () => {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { login, register, user, bootstrapping } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  useEffect(() => {
    if (!bootstrapping && user) navigate("/dashboard", { replace: true });
  }, [bootstrapping, user, navigate]);
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (isRegister) {
        await register(name, email, password);
      } else {
        await login(email, password);
      }
      navigate("/dashboard");
    } catch (err) {
      toast({
        title: "\u041E\u0448\u0438\u0431\u043A\u0430",
        description: err instanceof Error ? err.message : "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0432\u044B\u043F\u043E\u043B\u043D\u0438\u0442\u044C \u0437\u0430\u043F\u0440\u043E\u0441",
        variant: "destructive"
      });
    } finally {
      setSubmitting(false);
    }
  };
  return <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="w-full max-w-md"
  >
        <div className="text-center mb-8">
          <h1 className="font-heading text-4xl font-bold text-foreground uppercase italic">
            STEEL<span className="text-primary">&</span>BLADE
          </h1>
          <p className="text-muted-foreground text-sm font-body mt-2">
            {isRegister ? "\u0421\u043E\u0437\u0434\u0430\u043D\u0438\u0435 \u0430\u043A\u043A\u0430\u0443\u043D\u0442\u0430" : "\u0412\u0445\u043E\u0434 \u0432 \u043B\u0438\u0447\u043D\u044B\u0439 \u043A\u0430\u0431\u0438\u043D\u0435\u0442"}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="border border-border/40 p-8 space-y-5">
          {isRegister && <div>
              <label htmlFor="name" className="block text-xs uppercase tracking-wider text-muted-foreground font-body mb-2">
                Имя
              </label>
              <input
    id="name"
    type="text"
    required
    value={name}
    onChange={(e) => setName(e.target.value)}
    className="w-full bg-secondary/50 border border-border/40 text-foreground font-body text-sm px-4 py-3 focus:outline-none focus:border-primary transition-colors"
    placeholder="Ваше имя"
  />
            </div>}

          <div>
            <label htmlFor="email" className="block text-xs uppercase tracking-wider text-muted-foreground font-body mb-2">
              Email
            </label>
            <input
    id="email"
    type="email"
    required
    value={email}
    onChange={(e) => setEmail(e.target.value)}
    className="w-full bg-secondary/50 border border-border/40 text-foreground font-body text-sm px-4 py-3 focus:outline-none focus:border-primary transition-colors"
    placeholder="mail@example.com"
  />
            <p className="text-muted-foreground/70 text-xs font-body mt-2">
              {isRegister ? "\u0420\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044F \u0441\u043E\u0437\u0434\u0430\u0451\u0442 \u0443\u0447\u0451\u0442\u043D\u0443\u044E \u0437\u0430\u043F\u0438\u0441\u044C \u0441 \u0440\u043E\u043B\u044C\u044E \xAB\u043A\u043B\u0438\u0435\u043D\u0442\xBB. \u0423\u0447\u0451\u0442\u043D\u044B\u0435 \u0437\u0430\u043F\u0438\u0441\u0438 \u043C\u0430\u0441\u0442\u0435\u0440\u0430 \u0438 \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440\u0430 \u0432\u044B\u0434\u0430\u044E\u0442\u0441\u044F \u0447\u0435\u0440\u0435\u0437 \u043F\u0430\u043D\u0435\u043B\u044C Django Admin." : "\u0412 \u043F\u043E\u043B\u0435 \u0432\u0445\u043E\u0434\u0430 \u0443\u043A\u0430\u0436\u0438\u0442\u0435 \u0442\u043E\u0442 \u0436\u0435 email, \u0447\u0442\u043E \u043F\u0440\u0438 \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u0438."}
            </p>
          </div>

          <div>
            <label htmlFor="password" className="block text-xs uppercase tracking-wider text-muted-foreground font-body mb-2">
              Пароль
            </label>
            <input
    id="password"
    type="password"
    required
    value={password}
    onChange={(e) => setPassword(e.target.value)}
    className="w-full bg-secondary/50 border border-border/40 text-foreground font-body text-sm px-4 py-3 focus:outline-none focus:border-primary transition-colors"
    placeholder="••••••••"
  />
          </div>

          <button
    type="submit"
    disabled={submitting || bootstrapping}
    className="w-full border border-primary text-primary font-heading text-sm uppercase tracking-[0.2em] px-6 py-4 hover:bg-primary hover:text-primary-foreground transition-all duration-300 disabled:opacity-50"
  >
            {submitting ? "\u041F\u043E\u0434\u043E\u0436\u0434\u0438\u0442\u0435\u2026" : isRegister ? "\u0417\u0430\u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u0442\u044C\u0441\u044F" : "\u0412\u043E\u0439\u0442\u0438"}
          </button>

          <p className="text-center text-muted-foreground text-xs font-body">
            {isRegister ? "\u0423\u0436\u0435 \u0435\u0441\u0442\u044C \u0430\u043A\u043A\u0430\u0443\u043D\u0442?" : "\u041D\u0435\u0442 \u0430\u043A\u043A\u0430\u0443\u043D\u0442\u0430?"}{" "}
            <button
    type="button"
    onClick={() => setIsRegister(!isRegister)}
    className="text-primary hover:underline"
  >
              {isRegister ? "\u0412\u043E\u0439\u0442\u0438" : "\u0417\u0430\u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u0442\u044C\u0441\u044F"}
            </button>
          </p>
        </form>

        <p className="text-center text-muted-foreground/40 text-xs font-body mt-6">
          Соответствует ГОСТ Р ИСО 9241 — эргономика взаимодействия человек—система
        </p>
      </motion.div>
    </div>;
};
var stdin_default = Login;
export {
  stdin_default as default
};
