import { useState } from "react";
import { motion } from "framer-motion";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
const reviews = [
  {
    name: "\u0410\u043B\u0435\u043A\u0441\u0435\u0439 \u041A.",
    rating: 5,
    text: "\u041B\u0443\u0447\u0448\u0438\u0439 \u0431\u0430\u0440\u0431\u0435\u0440\u0448\u043E\u043F, \u0432 \u043A\u043E\u0442\u043E\u0440\u043E\u043C \u044F \u0431\u044B\u043B. \u0421\u0442\u0440\u0438\u0436\u043A\u0430 \u043F\u0440\u043E\u0441\u0442\u043E \u043E\u0433\u043E\u043D\u044C, \u0430\u0442\u043C\u043E\u0441\u0444\u0435\u0440\u0430 \u043D\u0430 \u0432\u044B\u0441\u043E\u0442\u0435. \u041C\u0430\u0441\u0442\u0435\u0440 \u0410\u0440\u0442\u0451\u043C \u2014 \u0442\u043E\u043F!",
    service: "\u0421\u0442\u0440\u0438\u0436\u043A\u0430 + \u0431\u043E\u0440\u043E\u0434\u0430",
    date: "2 \u0434\u043D\u044F \u043D\u0430\u0437\u0430\u0434"
  },
  {
    name: "\u0414\u043C\u0438\u0442\u0440\u0438\u0439 \u0421.",
    rating: 5,
    text: "\u0425\u043E\u0436\u0443 \u0443\u0436\u0435 \u043F\u043E\u043B\u0433\u043E\u0434\u0430 \u0442\u043E\u043B\u044C\u043A\u043E \u0441\u044E\u0434\u0430. \u041A\u0430\u0447\u0435\u0441\u0442\u0432\u043E \u043D\u0435\u0438\u0437\u043C\u0435\u043D\u043D\u043E \u0432\u044B\u0441\u043E\u043A\u043E\u0435, \u0432\u0441\u0435\u0433\u0434\u0430 \u0443\u0445\u043E\u0434\u0438\u0448\u044C \u0434\u043E\u0432\u043E\u043B\u044C\u043D\u044B\u0439. \u041A\u043E\u0440\u043E\u043B\u0435\u0432\u0441\u043A\u043E\u0435 \u0431\u0440\u0438\u0442\u044C\u0451 \u2014 \u044D\u0442\u043E \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u044B\u0439 \u043A\u0430\u0439\u0444.",
    service: "\u041A\u043E\u0440\u043E\u043B\u0435\u0432\u0441\u043A\u043E\u0435 \u0431\u0440\u0438\u0442\u044C\u0451",
    date: "\u041D\u0435\u0434\u0435\u043B\u044E \u043D\u0430\u0437\u0430\u0434"
  },
  {
    name: "\u0418\u0432\u0430\u043D \u041C.",
    rating: 5,
    text: "\u0417\u0430\u043F\u0438\u0441\u0430\u043B\u0441\u044F \u0447\u0435\u0440\u0435\u0437 \u0441\u0430\u0439\u0442, \u043F\u0440\u0438\u0448\u0451\u043B \u0442\u043E\u0447\u043D\u043E \u043F\u043E \u0432\u0440\u0435\u043C\u0435\u043D\u0438 \u2014 \u043D\u0438\u043A\u0430\u043A\u043E\u0433\u043E \u043E\u0436\u0438\u0434\u0430\u043D\u0438\u044F. \u0412\u0441\u0451 \u0447\u0451\u0442\u043A\u043E, \u043F\u0440\u043E\u0444\u0435\u0441\u0441\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u043E, \u043F\u043E-\u043C\u0443\u0436\u0441\u043A\u0438.",
    service: "\u0421\u0442\u0440\u0438\u0436\u043A\u0430",
    date: "2 \u043D\u0435\u0434\u0435\u043B\u0438 \u043D\u0430\u0437\u0430\u0434"
  },
  {
    name: "\u041C\u0438\u0445\u0430\u0438\u043B \u0420.",
    rating: 4,
    text: "\u041E\u0442\u043B\u0438\u0447\u043D\u043E\u0435 \u043C\u0435\u0441\u0442\u043E. \u0421\u0442\u0440\u0438\u0436\u043A\u0430 \u043C\u0430\u0448\u0438\u043D\u043A\u043E\u0439 \u0431\u044B\u0441\u0442\u0440\u043E \u0438 \u0430\u043A\u043A\u0443\u0440\u0430\u0442\u043D\u043E. \u0415\u0434\u0438\u043D\u0441\u0442\u0432\u0435\u043D\u043D\u043E\u0435 \u2014 \u0445\u043E\u0442\u0435\u043B\u043E\u0441\u044C \u0431\u044B \u043F\u043E\u0431\u043E\u043B\u044C\u0448\u0435 \u0441\u043B\u043E\u0442\u043E\u0432 \u043F\u043E \u0432\u0435\u0447\u0435\u0440\u0430\u043C.",
    service: "\u0421\u0442\u0440\u0438\u0436\u043A\u0430 \u043C\u0430\u0448\u0438\u043D\u043A\u043E\u0439",
    date: "3 \u043D\u0435\u0434\u0435\u043B\u0438 \u043D\u0430\u0437\u0430\u0434"
  },
  {
    name: "\u0410\u043D\u0434\u0440\u0435\u0439 \u0412.",
    rating: 5,
    text: "\u041F\u0440\u0438\u0432\u0451\u043B \u0441\u044B\u043D\u0430 \u2014 \u043E\u0431\u0430 \u0434\u043E\u0432\u043E\u043B\u044C\u043D\u044B. \u0410\u043A\u0446\u0438\u044F \xAB\u041F\u0430\u043F\u0430 + \u0441\u044B\u043D\xBB \u2014 \u044D\u0442\u043E \u0433\u0435\u043D\u0438\u0430\u043B\u044C\u043D\u043E. \u0420\u0435\u0431\u0451\u043D\u043E\u043A \u0442\u0435\u043F\u0435\u0440\u044C \u0441\u0430\u043C \u043F\u0440\u043E\u0441\u0438\u0442\u0441\u044F \u0432 \u0431\u0430\u0440\u0431\u0435\u0440\u0448\u043E\u043F!",
    service: "\u041F\u0430\u043F\u0430 + \u0441\u044B\u043D",
    date: "\u041C\u0435\u0441\u044F\u0446 \u043D\u0430\u0437\u0430\u0434"
  }
];
const ReviewsSection = () => {
  const [current, setCurrent] = useState(0);
  const visibleCount = typeof window !== "undefined" && window.innerWidth >= 768 ? 3 : 1;
  const next = () => setCurrent((prev2) => (prev2 + 1) % reviews.length);
  const prev = () => setCurrent((prev2) => (prev2 - 1 + reviews.length) % reviews.length);
  const getVisibleReviews = () => {
    const result = [];
    for (let i = 0; i < Math.min(visibleCount, reviews.length); i++) {
      result.push(reviews[(current + i) % reviews.length]);
    }
    return result;
  };
  return <section className="py-20 px-4 border-t border-border/20">
      <div className="container max-w-7xl">
        <div className="flex items-end justify-between mb-12">
          <motion.h2
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="font-heading text-5xl md:text-7xl font-bold text-foreground uppercase italic"
  >
            Отзывы
          </motion.h2>
          <div className="flex gap-2">
            <button
    onClick={prev}
    className="border border-border w-12 h-12 flex items-center justify-center hover:border-primary hover:text-primary transition-colors"
  >
              <ChevronLeft size={20} />
            </button>
            <button
    onClick={next}
    className="border border-border w-12 h-12 flex items-center justify-center hover:border-primary hover:text-primary transition-colors"
  >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {getVisibleReviews().map((review, i) => <motion.div
    key={`${review.name}-${current}-${i}`}
    initial={{ opacity: 0, y: 15 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: i * 0.08 }}
    className="border border-border/30 p-7 flex flex-col justify-between"
  >
              <div>
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, j) => <Star
    key={j}
    size={14}
    className={j < review.rating ? "fill-primary text-primary" : "text-border"}
  />)}
                </div>
                <p className="text-foreground/90 text-sm font-body leading-relaxed mb-4">
                  "{review.text}"
                </p>
              </div>
              <div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-foreground font-heading text-sm uppercase">{review.name}</p>
                    <p className="text-muted-foreground text-xs font-body">{review.service}</p>
                  </div>
                  <p className="text-muted-foreground/50 text-xs font-body">{review.date}</p>
                </div>
              </div>
            </motion.div>)}
        </div>
      </div>
    </section>;
};
var stdin_default = ReviewsSection;
export {
  stdin_default as default
};
