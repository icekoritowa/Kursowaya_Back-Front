import { useState } from "react";
import { motion } from "framer-motion";
const categories = [
  { id: "haircut", label: "\u0421\u0442\u0440\u0438\u0436\u043A\u0430" },
  { id: "beard", label: "\u0411\u043E\u0440\u043E\u0434\u0430 / \u0411\u0440\u0438\u0442\u044C\u0451" },
  { id: "complex", label: "\u041A\u043E\u043C\u043F\u043B\u0435\u043A\u0441\u044B" },
  { id: "face", label: "\u0423\u0445\u043E\u0434 \u0437\u0430 \u043B\u0438\u0446\u043E\u043C" },
  { id: "other", label: "\u0410 \u0435\u0449\u0451" }
];
const tiers = ["\u0411\u0430\u0440\u0431\u0435\u0440", "\u0422\u043E\u043F-\u0411\u0430\u0440\u0431\u0435\u0440", "\u0411\u0440\u0435\u043D\u0434-\u0411\u0430\u0440\u0431\u0435\u0440", "\u042D\u043A\u0441\u043F\u0435\u0440\u0442"];
const services = [
  { name: "\u0421\u0442\u0440\u0438\u0436\u043A\u0430", prices: [1690, 2290, 2900, 4e3], category: "haircut" },
  { name: "\u0421\u0442\u0440\u0438\u0436\u043A\u0430 \u043D\u043E\u0436\u043D\u0438\u0446\u0430\u043C\u0438", prices: [2290, 2290, 2900, 4e3], category: "haircut" },
  { name: "\u0421\u0442\u0443\u0434\u0435\u043D\u0447\u0435\u0441\u043A\u0430\u044F \u0441\u0442\u0440\u0438\u0436\u043A\u0430 (\u043F\u043D-\u0447\u0442 12:00-18:00)", prices: [1490, 1990, 2500, null], category: "haircut" },
  { name: "\u0414\u0435\u0442\u0441\u043A\u0430\u044F \u0441\u0442\u0440\u0438\u0436\u043A\u0430", prices: [1490, 2290, 2900, 4e3], category: "haircut" },
  { name: "\u0421\u0442\u0440\u0438\u0436\u043A\u0430 \u043C\u0430\u0448\u0438\u043D\u043A\u043E\u0439 (1-2 \u043D\u0430\u0441\u0430\u0434\u043A\u0438)", prices: [1090, 1390, 1800, 2400], category: "haircut" },
  { name: "\u0411\u0440\u0438\u0442\u044C\u0451 \u043D\u0430\u0447\u0438\u0441\u0442\u043E \u0448\u0435\u0439\u0432\u0435\u0440\u043E\u043C", prices: [1390, 1690, 2e3, 2400], category: "haircut" },
  { name: "\u0421\u0442\u0440\u0438\u0436\u043A\u0430 \xAB\u0421\u0447\u0430\u0441\u0442\u043B\u0438\u0432\u044B\u0435 \u0427\u0430\u0441\u044B\xBB (\u043F\u043D-\u0447\u0442 12:00-16:00)", prices: [1390, 1890, 2400, null], category: "haircut" },
  { name: "\u041F\u0430\u043F\u0430 + \u0441\u044B\u043D", prices: [3080, 4480, 5600, 7800], category: "haircut" },
  { name: "\u041C\u043E\u0434\u0435\u043B\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u0431\u043E\u0440\u043E\u0434\u044B", prices: [1590, 1890, 2900, 3500], category: "beard" },
  { name: "\u0421\u0442\u0440\u0438\u0436\u043A\u0430 \u0431\u043E\u0440\u043E\u0434\u044B \u0438 \u0443\u0441\u043E\u0432", prices: [1090, 1390, 1800, 2400], category: "beard" },
  { name: "\u0411\u0440\u0438\u0442\u044C\u0451 \u0433\u043E\u043B\u043E\u0432\u044B (\u043E\u043F\u0430\u0441\u043D\u043E\u0439 \u0431\u0440\u0438\u0442\u0432\u043E\u0439)", prices: [1790, 2290, 2900, null], category: "beard" },
  { name: "\u041A\u043E\u0440\u043E\u043B\u0435\u0432\u0441\u043A\u043E\u0435 \u0431\u0440\u0438\u0442\u044C\u0451 (\u043E\u043F\u0430\u0441\u043D\u043E\u0439 \u0431\u0440\u0438\u0442\u0432\u043E\u0439)", prices: [1790, 2290, 2900, 4e3], category: "beard" },
  { name: "\u041F\u0440\u0435\u043C\u0438\u0430\u043B\u044C\u043D\u043E\u0435 \u0431\u0440\u0438\u0442\u044C\u0451 Graham Hill", prices: [1890, 2290, null, null], category: "beard" },
  { name: "\u041F\u0440\u0435\u043C\u0438\u0430\u043B\u044C\u043D\u043E\u0435 \u043C\u043E\u0434\u0435\u043B\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u0431\u043E\u0440\u043E\u0434\u044B Graham Hill", prices: [1990, 2290, null, null], category: "beard" },
  { name: "\u0421\u0442\u0440\u0438\u0436\u043A\u0430 + \u043C\u043E\u0434\u0435\u043B\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u0431\u043E\u0440\u043E\u0434\u044B", prices: [3280, 4180, 5800, 7500], category: "complex" },
  { name: "\u0421\u0442\u0440\u0438\u0436\u043A\u0430 + \u043C\u043E\u0434\u0435\u043B\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u0431\u043E\u0440\u043E\u0434\u044B + \u0432\u043E\u0441\u043A", prices: [3980, 4880, 6500, 8200], category: "complex" },
  { name: "\u0421\u0442\u0440\u0438\u0436\u043A\u0430 + \u0431\u043E\u0440\u043E\u0434\u0430 + \u0443\u0445\u043E\u0434 + \u0432\u043E\u0441\u043A", prices: [5580, 6480, 8100, null], category: "complex" },
  { name: "\u0421\u0442\u0440\u0438\u0436\u043A\u0430 \u043C\u0430\u0448\u0438\u043D\u043A\u043E\u0439 + \u0441\u0442\u0440\u0438\u0436\u043A\u0430 \u0431\u043E\u0440\u043E\u0434\u044B", prices: [2380, 2780, 3600, 4800], category: "complex" },
  { name: "\u041A\u043E\u043C\u043F\u043B\u0435\u043A\u0441 \u043F\u043E \u0443\u0445\u043E\u0434\u0443 \u0437\u0430 \u043A\u043E\u0436\u0435\u0439 \u043B\u0438\u0446\u0430 VOLCARE", prices: [1800, 1800, 1800, 1800], category: "face" },
  { name: "\u0423\u0445\u043E\u0434 \u0432\u043E\u043A\u0440\u0443\u0433 \u0433\u043B\u0430\u0437 RHEA", prices: [1700, 1700, 1700, 1700], category: "face" },
  { name: "\u041A\u043E\u043C\u043F\u043B\u0435\u043A\u0441 London Grooming + \u0441\u043A\u0440\u0430\u0431", prices: [2900, 2900, 2900, 2900], category: "face" },
  { name: "\u041A\u043E\u043C\u043F\u043B\u0435\u043A\u0441 \u043F\u043E \u0443\u0445\u043E\u0434\u0443 DEPOT", prices: [4e3, 4e3, 4e3, 4e3], category: "face" },
  { name: "\u0412\u043E\u0441\u0441\u0442\u0430\u043D\u0430\u0432\u043B\u0438\u0432\u0430\u044E\u0449\u0430\u044F \u0442\u0435\u0440\u0430\u043F\u0438\u044F RHEA + \u043F\u0430\u0442\u0447\u0438", prices: [8e3, 8e3, 8e3, 8e3], category: "face" },
  { name: "\u0423\u043A\u043B\u0430\u0434\u043A\u0430 \u0431\u0435\u0437 \u0441\u0442\u0440\u0438\u0436\u043A\u0438", prices: [800, 800, 800, 800], category: "other" },
  { name: "\u041E\u043A\u0430\u043D\u0442\u043E\u0432\u043A\u0430 \u0433\u043E\u043B\u043E\u0432\u044B \u0438 \u0443\u043A\u043B\u0430\u0434\u043A\u0430", prices: [1e3, 1e3, 1e3, 1e3], category: "other" },
  { name: "\u0422\u043E\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u0433\u043E\u043B\u043E\u0432\u044B", prices: [2e3, 2e3, 2e3, 2e3], category: "other" },
  { name: "\u0414\u0435\u0442\u043E\u043A\u0441 \u043A\u043E\u0436\u0438 \u0433\u043E\u043B\u043E\u0432\u044B Graham Hill", prices: [700, 700, 700, 700], category: "other" },
  { name: "\u0423\u0445\u043E\u0434 \u0437\u0430 \u043A\u043E\u0436\u0435\u0439 \u0433\u043E\u043B\u043E\u0432\u044B Solomon's", prices: [1800, 1800, 1800, 1800], category: "other" }
];
const ServicesSection = () => {
  const [activeCategory, setActiveCategory] = useState("haircut");
  const filtered = services.filter((s) => s.category === activeCategory);
  return <section id="services" className="py-20 px-4">
      <div className="container max-w-7xl">
        <motion.h2
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="font-heading text-5xl md:text-7xl font-bold text-foreground uppercase italic mb-12"
  >
          Услуги
        </motion.h2>

        {
    /* Category tabs like britva */
  }
        <div className="flex flex-wrap gap-3 mb-10">
          {categories.map((cat) => <button
    key={cat.id}
    onClick={() => setActiveCategory(cat.id)}
    className={`font-heading text-sm uppercase tracking-wider px-6 py-3 border transition-all duration-300 ${activeCategory === cat.id ? "border-foreground text-foreground bg-foreground/5" : "border-border text-muted-foreground hover:border-foreground/50 hover:text-foreground"}`}
  >
              {cat.label}
            </button>)}
        </div>

        {
    /* Price table */
  }
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-4 pr-4 w-1/2" />
                {tiers.map((tier) => <th
    key={tier}
    className="text-center py-4 px-3 font-heading text-xs uppercase tracking-wider text-muted-foreground"
  >
                    {tier}
                  </th>)}
              </tr>
            </thead>
            <tbody>
              {filtered.map((service, i) => <motion.tr
    key={service.name}
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: i * 0.03 }}
    className="border-b border-border/30 hover:bg-secondary/30 transition-colors"
  >
                  <td className="py-5 pr-4 font-body text-sm text-foreground">
                    {service.name}
                  </td>
                  {service.prices.map((price, j) => <td key={j} className="py-5 px-3 text-center font-body text-sm text-foreground">
                      {price ? price.toLocaleString() : "\u2014"}
                    </td>)}
                </motion.tr>)}
            </tbody>
          </table>
        </div>
      </div>
    </section>;
};
var stdin_default = ServicesSection;
export {
  stdin_default as default
};
