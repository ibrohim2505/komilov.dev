import { Zap, Shield, Headphones, DollarSign, Clock, Award } from "lucide-react";
import { motion } from "motion/react";

export function Features() {
  const features = [
    {
      icon: Zap,
      title: "Tez Ishlash",
      description: "Loyihalaringizni qisqa muddatlarda sifatli amalga oshiramiz"
    },
    {
      icon: Shield,
      title: "Ishonchlilik",
      description: "Xavfsiz va barqaror dasturiy ta'minot yaratamiz"
    },
    {
      icon: Headphones,
      title: "24/7 Qo'llab-quvvatlash",
      description: "Loyihadan keyin ham doimo yordam beramiz"
    },
    {
      icon: DollarSign,
      title: "Qulay Narxlar",
      description: "Sifatli xizmatlarni hamyonbop narxlarda taklif etamiz"
    },
    {
      icon: Clock,
      title: "O'z Vaqtida",
      description: "Belgilangan muddatlarga rioya qilamiz"
    },
    {
      icon: Award,
      title: "Tajriba",
      description: "Ko'p yillik tajriba va muvaffaqiyatli loyihalar"
    }
  ];

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <div className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full mb-4 text-sm sm:text-base">
            Afzalliklar
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl text-gray-900 mb-4">
            Nima Uchun Bizni Tanlashadi?
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto px-4">
            Bizning xizmatlarimiz mijozlarimiz ehtiyojlarini to'liq qondiradi
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {features.map((feature, index) => (
            <motion.div 
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="bg-gradient-to-br from-gray-50 to-gray-100 p-6 sm:p-8 rounded-2xl hover:shadow-xl transition-all duration-300"
            >
              <motion.div 
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 + 0.2 }}
                className="w-12 h-12 sm:w-14 sm:h-14 bg-blue-600 text-white rounded-xl flex items-center justify-center mb-4 sm:mb-6"
              >
                <feature.icon className="w-6 h-6 sm:w-7 sm:h-7" />
              </motion.div>
              
              <h3 className="text-lg sm:text-xl text-gray-900 mb-2 sm:mb-3">
                {feature.title}
              </h3>
              
              <p className="text-sm sm:text-base text-gray-600">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 sm:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 sm:p-6 rounded-xl text-center"
          >
            <div className="text-2xl sm:text-3xl lg:text-4xl text-blue-600 mb-2">✓</div>
            <div className="text-sm sm:text-base text-gray-900">24/7 Qo'llab-quvvatlash</div>
          </motion.div>
          
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-gradient-to-br from-green-50 to-green-100 p-4 sm:p-6 rounded-xl text-center"
          >
            <div className="text-2xl sm:text-3xl lg:text-4xl text-green-600 mb-2">⚡</div>
            <div className="text-sm sm:text-base text-gray-900">Tezkor Yetkazib Berish</div>
          </motion.div>
          
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 sm:p-6 rounded-xl text-center"
          >
            <div className="text-2xl sm:text-3xl lg:text-4xl text-purple-600 mb-2">🛡️</div>
            <div className="text-sm sm:text-base text-gray-900">100% Kafolat</div>
          </motion.div>
          
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-gradient-to-br from-orange-50 to-orange-100 p-4 sm:p-6 rounded-xl text-center"
          >
            <div className="text-2xl sm:text-3xl lg:text-4xl text-orange-600 mb-2">👥</div>
            <div className="text-sm sm:text-base text-gray-900">Professional Jamoa</div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}