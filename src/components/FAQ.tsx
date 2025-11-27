import { Plus, Minus } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "Telegram bot yaratish qancha vaqt oladi?",
      answer: "Oddiy bot uchun 3-5 kun, murakkab funksional bot uchun 1-3 hafta vaqt ketadi. Bu loyihaning murakkabligiga bog'liq."
    },
    {
      question: "Web sayt yaratish narxi qancha?",
      answer: "Landing page 500,000 so'mdan, korporativ sayt 1,500,000 so'mdan, e-commerce sayt 3,000,000 so'mdan boshlanadi. Aniq narx loyiha talablariga bog'liq."
    },
    {
      question: "To'lov tizimlarini integratsiya qila olasizmi?",
      answer: "Ha, albatta! Click, Payme, Paynet, Uzum va boshqa O'zbekistonda mashhur to'lov tizimlarini integratsiya qilamiz."
    },
    {
      question: "Loyihadan keyin qo'llab-quvvatlash bormi?",
      answer: "Ha, barcha loyihalarimizga 1 oydan 3 oygacha bepul qo'llab-quvvatlash beramiz. Keyin ham kengaytirilgan qo'llab-quvvatlash xizmatlarini taklif qilamiz."
    },
    {
      question: "Mobil ilovalar ham yaratasizmi?",
      answer: "Hozircha biz Telegram botlar va web saytlarga ixtisoslashganmiz. Ammo, responsive web ilovalar yaratamiz, ular mobil qurilmalarda mukammal ishlaydi."
    },
    {
      question: "Mavjud saytimni yangilash mumkinmi?",
      answer: "Albatta! Mavjud saytingizni zamonaviy dizaynga o'tkazish, yangi funksiyalar qo'shish yoki to'liq qayta qurish xizmatlarini taklif qilamiz."
    },
    {
      question: "Loyiha bo'yicha maslahat berasizmi?",
      answer: "Ha, bepul konsultatsiya beramiz. Loyihangizning texnik jihatlarini muhokama qilib, eng yaxshi yechimni taklif qilamiz."
    },
    {
      question: "To'lovni qanday amalga oshirish mumkin?",
      answer: "Loyihani boshlashda 50% oldindan to'lov, qolgan 50% ni ishni tugatgandan so'ng to'laysiz. Bank kartasi yoki naqd pul orqali to'lash mumkin."
    }
  ];

  return (
    <section id="faq" className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <div className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full mb-4 text-sm sm:text-base">
            Savol-Javoblar
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl text-gray-900 mb-4">
            Tez-tez So'raladigan Savollar
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600">
            Eng ko'p so'raladigan savollar va ularning javoblari
          </p>
        </motion.div>

        <div className="space-y-3 sm:space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="bg-gray-50 rounded-xl sm:rounded-2xl overflow-hidden border-2 border-gray-100 hover:border-blue-200 transition-colors"
            >
              <motion.button
                whileTap={{ scale: 0.98 }}
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-4 sm:p-6 text-left"
              >
                <span className="text-base sm:text-lg text-gray-900 pr-6 sm:pr-8">
                  {faq.question}
                </span>
                <motion.div 
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-lg flex items-center justify-center"
                >
                  {openIndex === index ? (
                    <Minus className="w-5 h-5" />
                  ) : (
                    <Plus className="w-5 h-5" />
                  )}
                </motion.div>
              </motion.button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 sm:px-6 pb-4 sm:pb-6">
                      <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 text-center bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl sm:rounded-2xl p-6 sm:p-8"
        >
          <h3 className="text-xl sm:text-2xl text-gray-900 mb-2 sm:mb-3">
            Boshqa savollaringiz bormi?
          </h3>
          <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6">
            Biz bilan bog'laning, barcha savollaringizga javob beramiz
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.open('https://t.me/manager_komilov', '_blank')}
            className="bg-blue-600 text-white px-6 sm:px-8 py-2 sm:py-3 rounded-lg hover:bg-blue-700 transition-colors text-sm sm:text-base"
          >
            Bog'lanish
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}