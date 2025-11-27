import { Star, Quote } from "lucide-react";
import { motion } from "motion/react";

export function Testimonials() {
  const testimonials = [
    {
      name: "Aziz Karimov",
      role: "Do'kon egasi",
      company: "OnlineMart",
      rating: 5,
      text: "Telegram bot orqali savdoni avtomatlashtirdik. Eng zo'r xizmat! Mijozlarimiz juda mamnun va savdolarimiz 40% oshdi.",
      avatar: "AK"
    },
    {
      name: "Nodira Ahmadova",
      role: "Marketing Director",
      company: "BeautyStyle",
      rating: 5,
      text: "Web saytimiz professional darajada tayyorlandi. Dizayni juda chiroyli va tez ishlaydi. Har bir kishiga tavsiya qilaman!",
      avatar: "NA"
    },
    {
      name: "Javohir Umarov",
      role: "Startup asoschisi",
      company: "TechStart",
      rating: 5,
      text: "Murakkab botni tez va sifatli qilib berishdi. Qo'llab-quvvatlash ham a'lo darajada. Hamma narsadan mamnunman.",
      avatar: "JU"
    },
    {
      name: "Malika Yusupova",
      role: "Restoran menejeri",
      company: "Osh Markazi",
      rating: 5,
      text: "Buyurtma qabul qilish uchun bot yaratdik. Endi telefon qo'ng'iroqlar kamaydi va jarayon ancha oson bo'ldi. Rahmat!",
      avatar: "MY"
    },
    {
      name: "Sardor Rustamov",
      role: "IT kompaniya rahbari",
      company: "DigitalSoft",
      rating: 5,
      text: "Korporativ saytimizni yangiladik. Natijadan juda mamnunmiz. Professional jamoa va sifatli ish!",
      avatar: "SR"
    },
    {
      name: "Dilnoza Sharipova",
      role: "Onlayn maktab asoschisi",
      company: "EduOnline",
      rating: 5,
      text: "O'quv platformamiz uchun bot va sayt yaratdik. Talabalarimiz uchun qulay va biz uchun oson boshqaruv. Ajoyib!",
      avatar: "DS"
    }
  ];

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <div className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full mb-4 text-sm sm:text-base">
            Mijozlar Fikri
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl text-gray-900 mb-4">
            Mijozlarimiz Biz Haqimizda
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto px-4">
            Mamnun mijozlarimizning sharhlari bizning ishimizning eng yaxshi isboti
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="bg-white rounded-xl sm:rounded-2xl p-6 sm:p-8 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
                <motion.div 
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 + 0.2 }}
                  className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white text-lg sm:text-xl flex-shrink-0"
                >
                  {testimonial.avatar}
                </motion.div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-base sm:text-lg text-gray-900 truncate">{testimonial.name}</h4>
                  <p className="text-xs sm:text-sm text-gray-600 truncate">{testimonial.role}</p>
                  <p className="text-xs sm:text-sm text-blue-600 truncate">{testimonial.company}</p>
                </div>
              </div>

              <div className="flex gap-1 mb-3 sm:mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ scale: 0, rotate: -180 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.1 + 0.3 + i * 0.05 }}
                  >
                    <Star className="w-4 h-4 sm:w-5 sm:h-5 fill-yellow-400 text-yellow-400" />
                  </motion.div>
                ))}
              </div>

              <div className="relative">
                <Quote className="absolute -top-2 -left-2 w-6 h-6 sm:w-8 sm:h-8 text-blue-100" />
                <p className="text-sm sm:text-base text-gray-700 relative z-10 pl-4 sm:pl-6">
                  "{testimonial.text}"
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-4 sm:px-6 py-2 sm:py-3 rounded-full text-sm sm:text-base">
            <Star className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />
            <span>4.9/5.0 o'rtacha baho (50+ sharh)</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
