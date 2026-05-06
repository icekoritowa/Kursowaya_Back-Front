import { motion } from "framer-motion";
import { MapPin, Phone, Clock, MessageCircle, Send } from "lucide-react";
const Footer = () => {
  return <footer id="contacts" className="border-t border-border/20 pt-20 pb-8 px-4">
      <div className="container max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-1">
            <motion.h3
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: true }}
    className="font-heading text-3xl font-bold text-foreground uppercase mb-4"
  >
              STEEL<span className="text-primary">&</span>BLADE
            </motion.h3>
            <p className="text-muted-foreground text-xs leading-relaxed font-body mb-6">
              Крупнейшая сеть барбершопов России. Стрижём и бреем с 2018 года.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors">
                <Send size={18} />
              </a>
              <a href="#" className="w-10 h-10 border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors">
                <MessageCircle size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-heading text-sm uppercase text-foreground tracking-wider mb-5">Контакты</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Phone size={14} className="text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-foreground text-sm font-body">+7 (999) 123-45-67</p>
                  <p className="text-muted-foreground text-xs font-body">Горячая линия</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin size={14} className="text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-foreground text-sm font-body">200+ филиалов</p>
                  <p className="text-muted-foreground text-xs font-body">Москва, СПб, регионы</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-heading text-sm uppercase text-foreground tracking-wider mb-5">Часы работы</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Clock size={14} className="text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-foreground text-sm font-body">Пн–Пт: 10:00 – 22:00</p>
                  <p className="text-foreground text-sm font-body">Сб–Вс: 10:00 – 21:00</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-heading text-sm uppercase text-foreground tracking-wider mb-5">Информация</h4>
            <div className="space-y-3">
              {["\u0423\u0441\u043B\u0443\u0433\u0438", "\u0424\u0440\u0430\u043D\u0448\u0438\u0437\u0430", "\u041F\u0430\u0440\u0442\u043D\u0451\u0440\u0441\u0442\u0432\u043E", "\u0412\u0430\u043A\u0430\u043D\u0441\u0438\u0438", "\u041E \u043D\u0430\u0441"].map((link) => <a
    key={link}
    href="#"
    className="block text-muted-foreground text-sm font-body hover:text-primary transition-colors"
  >
                  {link}
                </a>)}
            </div>
          </div>
        </div>

        {
    /* Running text marquee */
  }
        <div className="overflow-hidden border-t border-b border-border/20 py-4 mb-8">
          <div className="animate-slide-left whitespace-nowrap flex">
            {Array.from({ length: 8 }).map((_, i) => <span key={i} className="font-heading text-6xl md:text-8xl uppercase text-border/20 mx-8 italic">
                Steel&Blade
              </span>)}
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground/40 text-xs font-body tracking-wider">
            © 2026 Steel&Blade. Все права защищены.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-muted-foreground/40 text-xs font-body hover:text-muted-foreground transition-colors">
              Политика конфиденциальности
            </a>
            <a href="#" className="text-muted-foreground/40 text-xs font-body hover:text-muted-foreground transition-colors">
              Оферта
            </a>
          </div>
        </div>
      </div>
    </footer>;
};
var stdin_default = Footer;
export {
  stdin_default as default
};
