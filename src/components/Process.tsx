import { MessageSquare, FileText, Code, Rocket } from "lucide-react";
import { motion } from "motion/react";

export function Process() {
  const steps = [
    {
      icon: MessageSquare,
      title: "1. Muloqot",
      description: "Sizning ehtiyojlaringiz va loyiha talablarini muhokama qilamiz"
    },
    {
      icon: FileText,
      title: "2. Rejalashtirish",
      description: "Texnik vazifalar tayyorlaymiz va dizayn konseptini taqdim etamiz"
    },
    {
      icon: Code,
      title: "3. Ishlab chiqish",
      description: "Loyihani zamonaviy texnologiyalar yordamida yaratamiz"
    },
    {
      icon: Rocket,
      title: "4. Ishga tushirish",
      description: "Sinovdan o'tkazib, loyihani ishga tushiramiz va qo'llab-quvvatlaymiz"
    }
  ];

  return (
    <section id="process" className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <div className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full mb-4 text-sm sm:text-base">
            Ish Jarayoni
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl text-gray-900 mb-4">
            Qanday Ishlaymiz?
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto px-4">
            Oddiy va shaffof jarayon orqali loyihangizni hayotga tatbiq etamiz
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {steps.map((step, index) => (
            <motion.div 
              key={step.title} 
              className="relative"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
            >
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <motion.div 
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.15 + 0.5 }}
                  className="hidden lg:block absolute top-16 left-[60%] w-full h-0.5 bg-blue-200 origin-left"
                ></motion.div>
              )}
              
              <motion.div 
                whileHover={{ y: -8, scale: 1.03 }}
                className="relative bg-white p-5 sm:p-6 rounded-xl sm:rounded-2xl border-2 border-gray-100 hover:border-blue-200 transition-all duration-300 hover:shadow-lg"
              >
                <motion.div 
                  initial={{ scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.15 + 0.2 }}
                  className="w-14 h-14 sm:w-16 sm:h-16 bg-blue-600 text-white rounded-2xl flex items-center justify-center mb-4 mx-auto"
                >
                  <step.icon className="w-7 h-7 sm:w-8 sm:h-8" />
                </motion.div>
                
                <h3 className="text-lg sm:text-xl text-gray-900 mb-2 sm:mb-3 text-center">
                  {step.title}
                </h3>
                
                <p className="text-sm sm:text-base text-gray-600 text-center">
                  {step.description}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 sm:mt-16 text-center"
        >
          <p className="text-base sm:text-lg text-gray-600 mb-6">
            Hoziroq boshlang va professional yechim oling!
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.open('https://t.me/manager_komilov', '_blank')}
            className="bg-blue-600 text-white px-8 sm:px-10 py-3 sm:py-4 rounded-lg hover:bg-blue-700 transition-colors text-sm sm:text-base shadow-lg"
          >
            📱 Bepul Konsultatsiya
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}