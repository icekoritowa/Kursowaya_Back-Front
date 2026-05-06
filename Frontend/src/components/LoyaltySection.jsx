import { useState } from "react";
import { motion } from "framer-motion";
import { Scissors, Award, Star, TrendingUp } from "lucide-react";
const tiers = [
  {
    name: "\u0411\u0430\u0440\u0431\u0435\u0440",
    icon: Scissors,
    description: "\u0421\u0435\u0440\u0442\u0438\u0444\u0438\u0446\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u044B\u0439 \u043C\u0430\u0441\u0442\u0435\u0440 \u0441\u0435\u0442\u0438 \u0441 \u0431\u0430\u0437\u043E\u0432\u043E\u0439 \u043A\u0432\u0430\u043B\u0438\u0444\u0438\u043A\u0430\u0446\u0438\u0435\u0439",
    features: ["\u0412\u0441\u0435 \u0432\u0438\u0434\u044B \u0441\u0442\u0440\u0438\u0436\u0435\u043A", "\u041C\u043E\u0434\u0435\u043B\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u0431\u043E\u0440\u043E\u0434\u044B", "\u0411\u0430\u0437\u043E\u0432\u044B\u0439 \u0443\u0445\u043E\u0434"]
  },
  {
    name: "\u0422\u043E\u043F-\u0411\u0430\u0440\u0431\u0435\u0440",
    icon: TrendingUp,
    description: "\u0421\u043F\u0435\u0446\u0438\u0430\u043B\u0438\u0441\u0442 \u0441 \u043C\u043D\u043E\u0433\u043E\u043B\u0435\u0442\u043D\u0438\u043C \u043E\u043F\u044B\u0442\u043E\u043C, \u043F\u0440\u043E\u0448\u0435\u0434\u0448\u0438\u0439 \u0435\u0434\u0438\u043D\u0443\u044E \u0441\u0435\u0440\u0442\u0438\u0444\u0438\u043A\u0430\u0446\u0438\u044E \u0441\u0435\u0442\u0438",
    features: ["\u0412\u0441\u0451 \u043E\u0442 \u0411\u0430\u0440\u0431\u0435\u0440\u0430", "\u041F\u0440\u0435\u043C\u0438\u0430\u043B\u044C\u043D\u044B\u0435 \u0442\u0435\u0445\u043D\u0438\u043A\u0438", "\u0420\u0430\u0441\u0448\u0438\u0440\u0435\u043D\u043D\u044B\u0439 \u0443\u0445\u043E\u0434", "\u0418\u043D\u0434\u0438\u0432\u0438\u0434\u0443\u0430\u043B\u044C\u043D\u044B\u0439 \u043F\u043E\u0434\u0445\u043E\u0434"]
  },
  {
    name: "\u0411\u0440\u0435\u043D\u0434-\u0411\u0430\u0440\u0431\u0435\u0440",
    icon: Award,
    description: "\u0422\u043E\u043F\u043E\u0432\u044B\u0439 \u0431\u0430\u0440\u0431\u0435\u0440 \u0441\u0435\u0442\u0438 \u0441 \u0432\u044B\u0441\u0448\u0435\u0439 \u043F\u0440\u043E\u0444-\u043F\u043E\u0437\u0438\u0446\u0438\u0435\u0439, \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u043D\u0430 \u043F\u0440\u0435\u043C\u0438\u0430\u043B\u044C\u043D\u043E\u0439 \u043A\u043E\u0441\u043C\u0435\u0442\u0438\u043A\u0435",
    features: ["\u0412\u0441\u0451 \u043E\u0442 \u0422\u043E\u043F-\u0411\u0430\u0440\u0431\u0435\u0440\u0430", "\u041F\u0440\u0435\u043C\u0438\u0430\u043B\u044C\u043D\u0430\u044F \u043A\u043E\u0441\u043C\u0435\u0442\u0438\u043A\u0430", "Graham Hill / DEPOT", "VIP-\u043E\u0431\u0441\u043B\u0443\u0436\u0438\u0432\u0430\u043D\u0438\u0435"]
  },
  {
    name: "\u042D\u043A\u0441\u043F\u0435\u0440\u0442",
    icon: Star,
    description: "\u0421\u0435\u0440\u0442\u0438\u0444\u0438\u0446\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u044B\u0439 \u043C\u0430\u0441\u0442\u0435\u0440 \u0441 \u043C\u0435\u0436\u0434\u0443\u043D\u0430\u0440\u043E\u0434\u043D\u043E\u0439 \u043F\u0440\u043E\u043A\u0430\u0447\u043A\u043E\u0439, 3+ \u043B\u0435\u0442 \u0432 \u043F\u0440\u043E\u0444\u0435\u0441\u0441\u0438\u0438",
    features: ["\u041C\u0430\u043A\u0441\u0438\u043C\u0430\u043B\u044C\u043D\u044B\u0439 \u0443\u0440\u043E\u0432\u0435\u043D\u044C", "\u0422\u0440\u0438\u0445\u043E\u043B\u043E\u0433\u0438\u044F & \u043A\u043E\u043B\u043E\u0440\u0438\u0441\u0442\u0438\u043A\u0430", "\u042D\u043A\u0441\u043F\u0440\u0435\u0441\u0441-\u0443\u0445\u043E\u0434 \u0434\u043B\u044F \u043B\u0438\u0446\u0430", "\u041F\u0440\u0435\u043C\u0438\u0430\u043B\u044C\u043D\u043E\u0435 \u043C\u044B\u0442\u044C\u0451 \u0433\u043E\u043B\u043E\u0432\u044B"]
  }
];
const LoyaltySection = () => {
  const [activeTier, setActiveTier] = useState(0);
  return <section className="py-20 px-4 border-t border-border/20">
      <div className="container max-w-7xl">
        <motion.h2
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="font-heading text-5xl md:text-7xl font-bold text-foreground uppercase italic mb-4"
  >
          Уровни мастеров
        </motion.h2>
        <p className="text-muted-foreground font-body text-sm mb-12 max-w-xl">
          Чёткая система грейдов — каждый уровень подтверждён реальным мастерством и сертификацией
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
          {tiers.map((tier, i) => <button
    key={tier.name}
    onClick={() => setActiveTier(i)}
    className={`border p-5 text-left transition-all duration-300 ${activeTier === i ? "border-primary bg-primary/5" : "border-border/30 hover:border-border"}`}
  >
              <tier.icon
    size={24}
    className={`mb-3 ${activeTier === i ? "text-primary" : "text-muted-foreground"}`}
  />
              <p className={`font-heading text-sm uppercase ${activeTier === i ? "text-primary" : "text-foreground"}`}>
                {tier.name}
              </p>
            </button>)}
        </div>

        <motion.div
    key={activeTier}
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    className="border border-border/30 p-8 md:p-10"
  >
          <div className="flex items-center gap-3 mb-4">
            {(() => {
    const Icon = tiers[activeTier].icon;
    return <Icon size={28} className="text-primary" />;
  })()}
            <h3 className="font-heading text-2xl uppercase text-foreground">{tiers[activeTier].name}</h3>
          </div>
          <p className="text-muted-foreground font-body text-sm mb-6">{tiers[activeTier].description}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {tiers[activeTier].features.map((feature) => <div key={feature} className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 bg-primary flex-shrink-0" />
                <p className="text-foreground/80 text-sm font-body">{feature}</p>
              </div>)}
          </div>
        </motion.div>
      </div>
    </section>;
};
var stdin_default = LoyaltySection;
export {
  stdin_default as default
};
