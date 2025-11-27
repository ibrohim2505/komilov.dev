import { Bot, Globe, Zap, Code, MessageSquare, Palette } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { motion, useInView } from "motion/react";
import { useRef } from "react";

export function Services() {
  const services = [
    {
      icon: Bot,
      title: "Telegram Botlar",
      description: "Biznesingiz uchun maxsus Telegram botlar yaratamiz. Avtomatlashtirish, savdo, ma'lumot to'plash va boshqa vazifalar uchun.",
      features: [
        "Avtomatik javob berish",
        "To'lov tizimlarini integratsiya",
        "Ma'lumotlar bazasi boshqaruvi",
        "Admin panel"
      ],
      image: "https://images.unsplash.com/photo-1633354998322-415842c7ee11?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWxlZ3JhbSUyMGNoYXQlMjBhcHB8ZW58MXx8fHwxNzY0MTI2NjUzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      icon: Globe,
      title: "Web Saytlar",
      description: "Zamonaviy, responsiv va SEO-optimizatsiyalangan web saytlar yaratamiz. Landing page'dan to'liq e-commerce saytlargacha.",
      features: [
        "Responsive dizayn",
        "SEO optimizatsiya",
        "Tez yuklanish",
        "Zamonaviy texnologiyalar"
      ],
      image: "https://images.unsplash.com/photo-1637937459053-c788742455be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXZlbG9wbWVudCUyMHNjcmVlbnxlbnwxfHx8fDE3NjQxMTc4NTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    }
  ];

  return (
    <section id="services" className="py-12 sm:py-16 lg:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <div className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full mb-4 text-sm sm:text-base">
            Xizmatlarimiz
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl text-gray-900 mb-4">
            Biz Nima Qilamiz?
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto px-4">
            Professional darajada Telegram botlar va web saytlar yaratish xizmatlarini taklif etamiz
          </p>
        </motion.div>

        <div className="space-y-16 sm:space-y-20">
          {services.map((service, index) => {
            const ref = useRef(null);
            const isInView = useInView(ref, { once: true, margin: "-100px" });
            
            return (
              <motion.div 
                key={service.title}
                ref={ref}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.2 }}
                className={`grid md:grid-cols-2 gap-8 sm:gap-12 items-center ${
                  index % 2 === 1 ? 'md:flex-row-reverse' : ''
                }`}
              >
                <div className={index % 2 === 1 ? 'md:order-2' : ''}>
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : {}}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 bg-blue-600 text-white rounded-2xl mb-4 sm:mb-6"
                  >
                    <service.icon className="w-6 h-6 sm:w-8 sm:h-8" />
                  </motion.div>
                  
                  <h3 className="text-2xl sm:text-3xl text-gray-900 mb-3 sm:mb-4">
                    {service.title}
                  </h3>
                  
                  <p className="text-base sm:text-lg text-gray-600 mb-4 sm:mb-6">
                    {service.description}
                  </p>
                  
                  <ul className="space-y-3">
                    {service.features.map((feature, i) => (
                      <motion.li 
                        key={feature}
                        initial={{ opacity: 0, x: -20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                        className="flex items-center gap-3 text-sm sm:text-base text-gray-700"
                      >
                        <div className="w-6 h-6 bg-green-100 text-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                        {feature}
                      </motion.li>
                    ))}
                  </ul>
                  
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => window.open('https://t.me/manager_komilov', '_blank')}
                    className="mt-6 sm:mt-8 bg-blue-600 text-white px-6 sm:px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors text-sm sm:text-base w-full sm:w-auto"
                  >
                    Buyurtma Berish
                  </motion.button>
                </div>
                
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  className={index % 2 === 1 ? 'md:order-1' : ''}
                >
                  <ImageWithFallback 
                    src={service.image}
                    alt={service.title}
                    className="rounded-xl sm:rounded-2xl shadow-2xl w-full object-cover aspect-square hover:scale-105 transition-transform duration-500"
                  />
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}