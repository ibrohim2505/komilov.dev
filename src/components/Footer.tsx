import { Bot, Globe, Mail, MessageSquare, Instagram, Facebook, Linkedin, Github } from "lucide-react";
import { motion } from "motion/react";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="col-span-2 sm:col-span-1"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <Bot className="w-6 h-6 text-white" />
              </div>
              <span className="text-lg sm:text-xl text-white">DevService</span>
            </div>
            <p className="text-sm sm:text-base text-gray-400 mb-4">
              Professional Telegram botlar va web saytlar yaratish xizmati
            </p>
            <div className="flex gap-3 mt-4">
              <motion.a
                href="https://instagram.com/webcraft_hub_"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                className="w-9 h-9 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-gradient-to-br hover:from-purple-600 hover:to-pink-600 transition-all duration-300"
              >
                <Instagram className="w-5 h-5" />
              </motion.a>
              <motion.a
                href="https://t.me/manager_komilov"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                className="w-9 h-9 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-500 transition-all duration-300"
              >
                <MessageSquare className="w-5 h-5" />
              </motion.a>
              <motion.a
                href="mailto:23komilov@gmail.com"
                whileHover={{ scale: 1.1, y: -2 }}
                className="w-9 h-9 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-red-500 transition-all duration-300"
              >
                <Mail className="w-5 h-5" />
              </motion.a>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="text-white mb-3 sm:mb-4 text-sm sm:text-base">Xizmatlar</h4>
            <ul className="space-y-2 text-sm sm:text-base">
              <li><a href="#" className="hover:text-white transition-colors">Telegram Botlar</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Web Saytlar</a></li>
              <li><a href="#" className="hover:text-white transition-colors">E-commerce</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Qo'llab-quvvatlash</a></li>
            </ul>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="text-white mb-3 sm:mb-4 text-sm sm:text-base">Kompaniya</h4>
            <ul className="space-y-2 text-sm sm:text-base">
              <li><a href="#" className="hover:text-white transition-colors">Biz haqimizda</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Portfolio</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Narxlar</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Bog'lanish</a></li>
            </ul>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="col-span-2 sm:col-span-1"
          >
            <h4 className="text-white mb-3 sm:mb-4 text-sm sm:text-base">Bog'lanish</h4>
            <ul className="space-y-3 text-sm sm:text-base">
              <li className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5 text-blue-500 flex-shrink-0" />
                <a href="https://t.me/manager_komilov" target="_blank" rel="noopener noreferrer" className="break-all hover:text-white transition-colors">
                  @manager_komilov
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-blue-500 flex-shrink-0" />
                <a href="mailto:23komilov@gmail.com" className="break-all hover:text-white transition-colors">
                  23komilov@gmail.com
                </a>
              </li>
            </ul>
          </motion.div>
        </div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="border-t border-gray-800 pt-6 sm:pt-8 flex flex-col sm:flex-row justify-between items-center gap-4"
        >
          <p className="text-gray-400 text-xs sm:text-sm text-center sm:text-left">
            © 2025 DevService. Barcha huquqlar himoyalangan.
          </p>
          <div className="flex gap-4 sm:gap-6 text-xs sm:text-sm">
            <a href="#" className="hover:text-white transition-colors">Maxfiylik</a>
            <a href="#" className="hover:text-white transition-colors">Shartlar</a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}