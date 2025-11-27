import { Check, Star } from "lucide-react";
import { motion } from "motion/react";

export function Pricing() {
  const plans = [
    {
      name: "Boshlang'ich",
      price: "500,000",
      period: "dan boshlab",
      description: "Kichik biznes va startuplar uchun",
      features: [
        "Oddiy Telegram bot",
        "Asosiy funksiyalar",
        "1 oy qo'llab-quvvatlash",
        "Texnik hujjatlar",
        "Telegram orqali qo'llab-quvvatlash"
      ],
      popular: false
    },
    {
      name: "Professional",
      price: "1,500,000",
      period: "dan boshlab",
      description: "O'rta va katta biznes uchun",
      features: [
        "Murakkab Telegram bot / Web sayt",
        "To'lov tizimi integratsiyasi",
        "Admin panel",
        "3 oy qo'llab-quvvatlash",
        "SEO optimizatsiya",
        "Analytics va statistika",
        "24/7 qo'llab-quvvatlash"
      ],
      popular: true
    },
    {
      name: "Enterprise",
      price: "Kelishiladi",
      period: "individual",
      description: "Yirik loyihalar va korporativ mijozlar",
      features: [
        "To'liq maxsus yechim",
        "Bot + Web sayt",
        "Murakkab integratsiyalar",
        "Dedikatsiyalangan jamoa",
        "Cheksiz qo'llab-quvvatlash",
        "SLA kafolati",
        "O'qitish va trening",
        "Prioritet qo'llab-quvvatlash"
      ],
      popular: false
    }
  ];

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectPlan = (planName: string) => {
    // To'g'ridan-to'g'ri Telegram'ga xabar bilan o'tish
    const message = `Salom! Men ${planName} tarifini tanlashni xohlayman. Batafsil ma'lumot olsam bo'ladimi?`;
    const telegramUrl = `https://t.me/manager_komilov?text=${encodeURIComponent(message)}`;
    window.open(telegramUrl, '_blank');
  };

  return (
    <section id="pricing" className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <div className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full mb-4 text-sm sm:text-base">
            Narxlar
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl text-gray-900 mb-4">
            Sifatli Xizmatlar, Qulay Narxlar
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto px-4">
            O'z ehtiyojlaringizga mos paketni tanlang. Barcha narxlar UZS da ko'rsatilgan.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: plan.popular ? 0 : -8, scale: plan.popular ? 1 : 1.02 }}
              className={`relative rounded-2xl sm:rounded-3xl p-6 sm:p-8 ${
                plan.popular
                  ? 'bg-gradient-to-br from-blue-600 to-indigo-700 text-white shadow-2xl md:scale-105'
                  : 'bg-gray-50 text-gray-900'
              }`}
            >
              {plan.popular && (
                <motion.div 
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="absolute -top-3 sm:-top-4 left-1/2 -translate-x-1/2 bg-yellow-400 text-gray-900 px-4 sm:px-6 py-2 rounded-full flex items-center gap-2 shadow-lg text-sm sm:text-base"
                >
                  <Star className="w-4 h-4 fill-current" />
                  <span>Mashhur</span>
                </motion.div>
              )}

              <div className="mb-6">
                <h3 className={`text-xl sm:text-2xl mb-2 ${plan.popular ? 'text-white' : 'text-gray-900'}`}>
                  {plan.name}
                </h3>
                <p className={`text-sm sm:text-base ${plan.popular ? 'text-blue-100' : 'text-gray-600'}`}>
                  {plan.description}
                </p>
              </div>

              <div className="mb-6">
                <div className="flex items-baseline gap-2">
                  <motion.span 
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 + 0.2 }}
                    className="text-3xl sm:text-4xl"
                  >
                    {plan.price}
                  </motion.span>
                  <span className={`text-sm sm:text-base ${plan.popular ? 'text-blue-100' : 'text-gray-600'}`}>
                    {plan.period}
                  </span>
                </div>
              </div>

              <ul className="space-y-3 sm:space-y-4 mb-8">
                {plan.features.map((feature, i) => (
                  <motion.li 
                    key={feature}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 + 0.3 + i * 0.05 }}
                    className="flex items-start gap-3 text-sm sm:text-base"
                  >
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                        plan.popular ? 'bg-white/20' : 'bg-blue-100'
                      }`}
                    >
                      <Check className={`w-4 h-4 ${plan.popular ? 'text-white' : 'text-blue-600'}`} />
                    </div>
                    <span>{feature}</span>
                  </motion.li>
                ))}
              </ul>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleSelectPlan(plan.name)}
                className={`w-full py-3 sm:py-4 rounded-lg sm:rounded-xl transition-all duration-300 text-sm sm:text-base ${
                  plan.popular
                    ? 'bg-white text-blue-700 hover:bg-blue-50'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
              >
                Tanlash
              </motion.button>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <p className="text-sm sm:text-base text-gray-600">
            Maxsus talab va talablaringiz bormi?{' '}
            <button onClick={scrollToContact} className="text-blue-600 hover:underline">
              Biz bilan bog'laning
            </button>
          </p>
        </motion.div>
      </div>
    </section>
  );
}