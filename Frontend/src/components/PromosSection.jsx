import { motion } from "framer-motion";
import { Gift, Clock, Percent, Scissors } from "lucide-react";
const promos = [
  {
    icon: Percent,
    title: "\u0421\u043A\u0438\u0434\u043A\u0430 20% \u043D\u0430 \u043F\u0435\u0440\u0432\u043E\u0435 \u043F\u043E\u0441\u0435\u0449\u0435\u043D\u0438\u0435",
    description: "\u0414\u043B\u044F \u043D\u043E\u0432\u044B\u0445 \u043A\u043B\u0438\u0435\u043D\u0442\u043E\u0432 \u2014 \u0441\u043A\u0438\u0434\u043A\u0430 20% \u043D\u0430 \u043B\u044E\u0431\u0443\u044E \u0443\u0441\u043B\u0443\u0433\u0443 \u043F\u0440\u0438 \u043F\u0435\u0440\u0432\u043E\u043C \u0432\u0438\u0437\u0438\u0442\u0435 \u0432 \u043B\u044E\u0431\u043E\u0439 \u0444\u0438\u043B\u0438\u0430\u043B \u0441\u0435\u0442\u0438.",
    badge: "NEW"
  },
  {
    icon: Clock,
    title: "\u0421\u0447\u0430\u0441\u0442\u043B\u0438\u0432\u044B\u0435 \u0447\u0430\u0441\u044B",
    description: "\u041F\u043D-\u0427\u0442 \u0441 12:00 \u0434\u043E 16:00 \u2014 \u0441\u0442\u0440\u0438\u0436\u043A\u0430 \u043E\u0442 1 390 \u20BD. \u0418\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439 \u043A\u043E\u0434 HAPPY-2026.",
    badge: "HAPPY"
  },
  {
    icon: Scissors,
    title: "\u041F\u0430\u043F\u0430 + \u0421\u044B\u043D",
    description: "\u0421\u0435\u043C\u0435\u0439\u043D\u044B\u0439 \u043F\u043E\u0445\u043E\u0434 \u0432 \u0431\u0430\u0440\u0431\u0435\u0440\u0448\u043E\u043F \u0441\u043E \u0441\u043A\u0438\u0434\u043A\u043E\u0439. \u0421\u0442\u0440\u0438\u0436\u043A\u0430 \u0434\u043B\u044F \u043F\u0430\u043F\u044B \u0438 \u0440\u0435\u0431\u0451\u043D\u043A\u0430 \u0434\u043E 10 \u043B\u0435\u0442 \u0432 \u043E\u0434\u043D\u043E\u043C \u0441\u0435\u0430\u043D\u0441\u0435.",
    badge: "FAMILY"
  },
  {
    icon: Gift,
    title: "\u041F\u043E\u0434\u0430\u0440\u043E\u0447\u043D\u044B\u0435 \u0441\u0435\u0440\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u044B",
    description: "\u041F\u043E\u0434\u0430\u0440\u0438\u0442\u0435 \u0441\u0442\u0438\u043B\u044C! \u0421\u0435\u0440\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u044B \u043D\u0430 \u043B\u044E\u0431\u0443\u044E \u0441\u0443\u043C\u043C\u0443 \u2014 \u0438\u0434\u0435\u0430\u043B\u044C\u043D\u044B\u0439 \u043F\u043E\u0434\u0430\u0440\u043E\u043A \u0434\u043B\u044F \u043C\u0443\u0436\u0447\u0438\u043D\u044B.",
    badge: "GIFT"
  }
];
const PromosSection = () => {
  return <section id="promos" className="py-20 px-4 border-t border-border/20">
      <div className="container max-w-7xl">
        <motion.h2
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="font-heading text-5xl md:text-7xl font-bold text-foreground uppercase italic mb-12"
  >
          Акции
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {promos.map((promo, i) => <motion.div
    key={promo.title}
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: i * 0.1 }}
    className="group border border-border/40 p-8 hover:border-primary/40 transition-all duration-500 relative overflow-hidden"
  >
              <div className="absolute top-4 right-4 text-xs font-heading uppercase tracking-wider text-primary border border-primary/30 px-3 py-1">
                {promo.badge}
              </div>
              <promo.icon className="w-8 h-8 text-primary mb-5" strokeWidth={1.5} />
              <h3 className="font-heading text-xl uppercase text-foreground mb-3">{promo.title}</h3>
              <p className="text-muted-foreground text-sm font-body leading-relaxed">{promo.description}</p>
              <div className="absolute bottom-0 left-0 w-0 h-px bg-primary group-hover:w-full transition-all duration-700" />
            </motion.div>)}
        </div>

      </div>
    </section>;
};
var stdin_default = PromosSection;
export {
  stdin_default as default
};
