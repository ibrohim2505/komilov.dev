import { ExternalLink, Bot, Globe } from "lucide-react";
import { motion } from "motion/react";
import konkursBot from "figma:asset/ccc4ebf35046c72b9f3aaf8c86a23bc5db2861ea.png";
import videoBot from "figma:asset/78e1266785357fc3a51647e20bd39ea2823f3e97.png";

export function Portfolio() {
  const projects = [
    {
      type: "bot",
      title: "Konkurs Builder Bot",
      description: "Foydalanuvchilar uchun konkurs botlarini avtomatik yaratib beruvchi bot. To'liq funktsional va sozlanuvchi.",
      tags: ["Telegram Bot", "Automation", "Builder"],
      link: "https://t.me/Konkurs_builderbot",
      isReal: true,
      image: konkursBot
    },
    {
      type: "bot",
      title: "Video Yuklash Bot",
      description: "Instagram va TikTok'dan video yuklab beruvchi bot. Tez va oson foydalanish.",
      tags: ["Telegram Bot", "Instagram", "TikTok"],
      link: "https://t.me/Video_yuklaabot",
      isReal: true,
      image: videoBot
    },
    {
      type: "website",
      title: "Veluna Education - O'quv Markaz",
      description: "O'quv markaz uchun zamonaviy va professional web sayt. Kurslar, o'qituvchilar va online ro'yxatdan o'tish tizimi.",
      tags: ["React", "Education", "Responsive"],
      link: "https://ibrohimkomilov001-web.github.io/velunaeducation/",
      isReal: true,
      image: "https://images.unsplash.com/photo-1762330910399-95caa55acf04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBlZHVjYXRpb24lMjBvbmxpbmUlMjBsZWFybmluZ3xlbnwxfHx8fDE3NjQxMzY1MTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      type: "bot",
      title: "E-commerce Bot",
      description: "Onlayn savdo uchun to'liq funksional Telegram bot. To'lov tizimi va admin paneli bilan.",
      tags: ["Telegram Bot", "Payments", "Admin Panel"],
      isReal: false
    },
    {
      type: "website",
      title: "Biznes Landing Page",
      description: "Zamonaviy dizaynli va SEO optimizatsiyalangan landing page. Yuqori konversiya ko'rsatkichlari.",
      tags: ["React", "Tailwind CSS", "SEO"],
      isReal: false
    },
    {
      type: "bot",
      title: "Qo'llab-quvvatlash Boti",
      description: "Mijozlar bilan muloqot uchun avtomatik javob beruvchi bot. FAQ va ticket tizimi.",
      tags: ["Support", "Automation", "Database"],
      isReal: false
    }
  ];

  return (
    <section id="portfolio" className="py-12 sm:py-16 lg:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <div className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full mb-4 text-sm sm:text-base">
            Portfolio
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl text-gray-900 mb-4">
            Bajarilgan Loyihalar
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto px-4">
            Bizning muvaffaqiyatli loyihalarimizdan namunalar
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {projects.map((project, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="bg-white rounded-xl sm:rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <motion.div 
                className={`h-40 sm:h-48 flex items-center justify-center relative overflow-hidden ${
                  project.image 
                    ? 'bg-gray-900' 
                    : project.type === 'bot' 
                      ? 'bg-gradient-to-br from-blue-500 to-blue-700' 
                      : 'bg-gradient-to-br from-purple-500 to-indigo-700'
                }`}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                {project.image ? (
                  <motion.img
                    src={project.image}
                    alt={project.title}
                    initial={{ scale: 0.8, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 + 0.2 }}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 + 0.2 }}
                  >
                    {project.type === 'bot' ? (
                      <Bot className="w-16 h-16 sm:w-20 sm:h-20 text-white" />
                    ) : (
                      <Globe className="w-16 h-16 sm:w-20 sm:h-20 text-white" />
                    )}
                  </motion.div>
                )}
              </motion.div>
              
              <div className="p-5 sm:p-6">
                <div className="flex items-center justify-between mb-3">
                  <div className="inline-block bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs sm:text-sm">
                    {project.type === 'bot' ? 'Telegram Bot' : 'Web Sayt'}
                  </div>
                  {project.isReal && (
                    <span className="bg-green-100 text-green-700 px-2 sm:px-3 py-1 rounded-full text-xs flex items-center gap-1">
                      <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                      Aktiv
                    </span>
                  )}
                </div>
                
                <h3 className="text-lg sm:text-xl text-gray-900 mb-2">
                  {project.title}
                </h3>
                
                <p className="text-sm sm:text-base text-gray-600 mb-4">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span 
                      key={tag}
                      className="bg-blue-50 text-blue-700 px-2 sm:px-3 py-1 rounded-lg text-xs sm:text-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                
                {project.link ? (
                  <motion.a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ x: 5 }}
                    className="text-blue-600 hover:text-blue-700 flex items-center gap-2 text-sm sm:text-base"
                  >
                    {project.type === 'bot' ? "Botni Sinab Ko'rish" : "Saytni Ko'rish"}
                    <ExternalLink className="w-4 h-4" />
                  </motion.a>
                ) : (
                  <motion.button 
                    whileHover={{ x: 5 }}
                    className="text-gray-400 flex items-center gap-2 text-sm sm:text-base cursor-default"
                  >
                    Namuna Loyiha
                    <ExternalLink className="w-4 h-4" />
                  </motion.button>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 sm:mt-16 text-center"
        >
          <p className="text-base sm:text-lg text-gray-600 mb-6">
            O'zingizning loyihangizni boshlashga tayyormisiz?
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.open('https://t.me/manager_komilov', '_blank')}
            className="bg-blue-600 text-white px-8 sm:px-10 py-3 sm:py-4 rounded-lg hover:bg-blue-700 transition-colors text-sm sm:text-base shadow-lg"
          >
            📱 Buyurtma Berish
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}