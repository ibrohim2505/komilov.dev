import {
  Mail,
  MessageSquare,
  Phone,
  Send,
  CheckCircle,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";

interface ContactProps {
  selectedPlan?: string;
}

export function Contact({ selectedPlan }: ContactProps = {}) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: selectedPlan || "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedPlan) {
      setFormData((prev) => ({
        ...prev,
        service: selectedPlan,
      }));
    }
  }, [selectedPlan]);

  useEffect(() => {
    const handleSelectPlan = (event: any) => {
      const planName = event.detail;
      setFormData((prev) => ({ ...prev, service: planName }));

      // Forma highlight qilish
      const formElement =
        document.getElementById("contact-form");
      if (formElement) {
        formElement.classList.add("ring-4", "ring-yellow-400");
        setTimeout(() => {
          formElement.classList.remove(
            "ring-4",
            "ring-yellow-400",
          );
        }, 2000);
      }
    };

    window.addEventListener("selectPlan", handleSelectPlan);
    return () =>
      window.removeEventListener(
        "selectPlan",
        handleSelectPlan,
      );
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // TELEGRAM BOT SOZLAMALARI
    const BOT_TOKEN =
      "7950927504:AAH8GsXmUl5NOloRjFLUir8jPDBlyr6nQ4M"; // BotFather'dan olgan tokenni shu yerga qo'ying
    const CHAT_ID = "5425876649"; // Sizning Telegram ID (pastda qanday topishni ko'rsatamiz)

    // Telegram'ga yuboriluvchi xabar
    const message = `🎯 Yangi buyurtma!\n\n👤 Ism: ${formData.name}\n📞 Telefon: ${formData.phone}\n💼 Xizmat: ${formData.service}\n📝 Xabar: ${formData.message}\n\n⏰ Sana: ${new Date().toLocaleString("uz-UZ")}`;

    try {
      // Telegram Bot API ga xabar yuborish
      const response = await fetch(
        `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            chat_id: CHAT_ID,
            text: message,
            parse_mode: "HTML",
          }),
        },
      );

      if (response.ok) {
        // Muvaffaqiyatli yuborildi
        setSubmitted(true);
        setTimeout(() => {
          setSubmitted(false);
          setFormData({
            name: "",
            phone: "",
            service: "",
            message: "",
          });
        }, 3000);
      } else {
        // Xatolik - foydalanuvchini Telegram'ga yo'naltirish
        const fallbackUrl = `https://t.me/manager_komilov?text=${encodeURIComponent(message)}`;
        window.open(fallbackUrl, "_blank");
      }
    } catch (error) {
      // Tarmoq xatoligi - foydalanuvchini Telegram'ga yo'naltirish
      const fallbackUrl = `https://t.me/manager_komilov?text=${encodeURIComponent(message)}`;
      window.open(fallbackUrl, "_blank");
    }
  };

  return (
    <section
      id="contact"
      className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-block bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-4 sm:mb-6 text-sm sm:text-base">
              Bog'lanish
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl mb-4 sm:mb-6">
              Loyihangizni Boshlaylik!
            </h2>

            <p className="text-base sm:text-lg lg:text-xl text-blue-100 mb-6 sm:mb-8">
              G'oyalaringizni bizga yuboring va birgalikda
              ajoyib loyihalar yaratamiz. Biz har doim sizga
              yordam berishga tayyormiz.
            </p>

            <div className="space-y-3 sm:space-y-4">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.2 }}
                className="flex items-center gap-3 sm:gap-4"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MessageSquare className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div>
                  <div className="text-blue-100 text-xs sm:text-sm">
                    Telegram
                  </div>
                  <a
                    href="https://t.me/manager_komilov"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-base sm:text-lg hover:underline transition-all"
                  >
                    @manager_komilov
                  </a>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.3 }}
                className="flex items-center gap-3 sm:gap-4"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div>
                  <div className="text-blue-100 text-xs sm:text-sm">
                    Email
                  </div>
                  <a
                    href="mailto:23komilov@gmail.com"
                    className="text-base sm:text-lg break-all hover:underline transition-all"
                  >
                    23komilov@gmail.com
                  </a>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.4 }}
                className="flex items-center gap-3 sm:gap-4"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div>
                  <div className="text-blue-100 text-xs sm:text-sm">
                    Telefon
                  </div>
                  <a
                    href="tel:+998950009416"
                    className="text-base sm:text-lg hover:underline transition-all"
                  >
                    +998 95 000 94 16
                  </a>
                </div>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            id="contact-form"
            className="bg-white/10 backdrop-blur-lg rounded-2xl sm:rounded-3xl p-6 sm:p-8 relative transition-all duration-300"
          >
            <AnimatePresence>
              {submitted && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="absolute inset-0 bg-green-500 rounded-2xl sm:rounded-3xl flex flex-col items-center justify-center z-10"
                >
                  <CheckCircle className="w-16 h-16 sm:w-20 sm:h-20 mb-4" />
                  <h3 className="text-xl sm:text-2xl mb-2">
                    Muvaffaqiyatli!
                  </h3>
                  <p className="text-sm sm:text-base text-center px-4">
                    Tez orada siz bilan bog'lanamiz
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            <h3 className="text-xl sm:text-2xl mb-4 sm:mb-6">
              Xabar Qoldiring
            </h3>

            <form
              onSubmit={handleSubmit}
              className="space-y-3 sm:space-y-4"
            >
              <div>
                <label className="block text-sm mb-2">
                  Ismingiz *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      name: e.target.value,
                    })
                  }
                  placeholder="Ismingizni kiriting"
                  className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-white/50 text-sm sm:text-base"
                />
              </div>

              <div>
                <label className="block text-sm mb-2">
                  Telefon raqami *
                </label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      phone: e.target.value,
                    })
                  }
                  placeholder="+998 90 123 45 67"
                  className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-white/50 text-sm sm:text-base"
                />
              </div>

              <div>
                <label className="block text-sm mb-2">
                  Xizmat turi *
                </label>
                <select
                  required
                  value={formData.service}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      service: e.target.value,
                    })
                  }
                  className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-white/50 text-sm sm:text-base"
                >
                  <option value="" className="text-gray-900">
                    Tanlang
                  </option>
                  <option
                    value="Boshlang'ich"
                    className="text-gray-900"
                  >
                    Boshlang'ich (500,000 so'm)
                  </option>
                  <option
                    value="Professional"
                    className="text-gray-900"
                  >
                    Professional (1,500,000 so'm)
                  </option>
                  <option
                    value="Enterprise"
                    className="text-gray-900"
                  >
                    Enterprise (Kelishiladi)
                  </option>
                  <option value="bot" className="text-gray-900">
                    Telegram Bot
                  </option>
                  <option
                    value="website"
                    className="text-gray-900"
                  >
                    Web Sayt
                  </option>
                  <option
                    value="both"
                    className="text-gray-900"
                  >
                    Ikkalasi ham
                  </option>
                </select>
              </div>

              <div>
                <label className="block text-sm mb-2">
                  Xabar
                </label>
                <textarea
                  rows={4}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      message: e.target.value,
                    })
                  }
                  placeholder="Loyihangiz haqida ma'lumot bering..."
                  className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-white/50 resize-none text-sm sm:text-base"
                ></textarea>
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-white text-blue-700 px-6 sm:px-8 py-3 sm:py-4 rounded-lg hover:bg-blue-50 transition-colors flex items-center justify-center gap-2 text-sm sm:text-base"
              >
                Yuborish
                <Send className="w-4 h-4 sm:w-5 sm:h-5" />
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}