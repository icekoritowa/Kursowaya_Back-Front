import { motion } from "framer-motion";
import barber1 from "@/assets/barber-1.jpg";
import barber2 from "@/assets/barber-2.jpg";
import barber3 from "@/assets/barber-3.jpg";
const team = [
  {
    name: "\u0410\u0440\u0442\u0451\u043C \u0412\u043E\u043B\u043A\u043E\u0432",
    role: "\u0411\u0440\u0435\u043D\u0434-\u0411\u0430\u0440\u0431\u0435\u0440",
    experience: "7 \u043B\u0435\u0442 \u043E\u043F\u044B\u0442\u0430",
    image: barber1,
    speciality: "\u041A\u043B\u0430\u0441\u0441\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u0441\u0442\u0440\u0438\u0436\u043A\u0438, \u043C\u043E\u0434\u0435\u043B\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u0431\u043E\u0440\u043E\u0434\u044B"
  },
  {
    name: "\u0414\u043C\u0438\u0442\u0440\u0438\u0439 \u041A\u043E\u0437\u043B\u043E\u0432",
    role: "\u0422\u043E\u043F-\u0411\u0430\u0440\u0431\u0435\u0440",
    experience: "5 \u043B\u0435\u0442 \u043E\u043F\u044B\u0442\u0430",
    image: barber2,
    speciality: "\u0424\u0435\u0439\u0434\u044B, \u0441\u043E\u0432\u0440\u0435\u043C\u0435\u043D\u043D\u044B\u0435 \u0441\u0442\u0440\u0438\u0436\u043A\u0438"
  },
  {
    name: "\u041C\u0430\u043A\u0441\u0438\u043C \u0421\u043E\u043A\u043E\u043B\u043E\u0432",
    role: "\u042D\u043A\u0441\u043F\u0435\u0440\u0442",
    experience: "10 \u043B\u0435\u0442 \u043E\u043F\u044B\u0442\u0430",
    image: barber3,
    speciality: "\u041A\u043E\u0440\u043E\u043B\u0435\u0432\u0441\u043A\u043E\u0435 \u0431\u0440\u0438\u0442\u044C\u0451, \u043A\u0430\u043C\u0443\u0444\u043B\u044F\u0436 \u0441\u0435\u0434\u0438\u043D\u044B"
  }
];
const TeamSection = () => {
  return <section id="team" className="py-20 px-4 border-t border-border/20">
      <div className="container max-w-7xl">
        <motion.h2
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="font-heading text-5xl md:text-7xl font-bold text-foreground uppercase italic mb-12"
  >
          Команда
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {team.map((member, i) => <motion.div
    key={member.name}
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: i * 0.15 }}
    className="group relative overflow-hidden border border-border/30 hover:border-primary/30 transition-all duration-500"
  >
              <div className="relative h-80 overflow-hidden">
                <img
    src={member.image}
    alt={member.name}
    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
    loading="lazy"
    width={512}
    height={640}
  />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-heading text-xl uppercase text-foreground">{member.name}</h3>
                  <span className="text-primary text-xs font-heading uppercase tracking-wider border border-primary/30 px-2 py-1">
                    {member.role}
                  </span>
                </div>
                <p className="text-primary text-xs font-body uppercase tracking-wider mb-2">{member.experience}</p>
                <p className="text-muted-foreground text-sm font-body">{member.speciality}</p>
              </div>
            </motion.div>)}
        </div>
      </div>
    </section>;
};
var stdin_default = TeamSection;
export {
  stdin_default as default
};
