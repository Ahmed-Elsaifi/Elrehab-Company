import Booking from "../Booking/Booking";
import Faq from "../Faq/Faq";

import Services from "../Services/Services";
import { motion } from 'framer-motion';

const Home = () => {
  return (
    <>
    
    

<section id="home" className="pt-40 pb-20 px-6 bg-gradient-to-b from-primary-50 to-white dark:from-slate-950 dark:to-slate-900 transition-colors duration-300 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16 text-right" dir="rtl">
        
        {/* الجزء النصي مع أنيميشن الدخول */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex-1"
        >
          {/* شارة التغطية */}
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 bg-primary-100 dark:bg-primary-900/30 text-primary-900 dark:text-accent-400 px-4 py-2 rounded-full text-sm font-bold mb-6"
          >
            نغطي كافة أنحاء المملكة 🇸🇦
          </motion.div>

          {/* العنوان الرئيسي */}
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-5xl lg:text-7xl font-black text-primary-900 dark:text-white leading-tight mb-8 transition-colors"
          >
            انقل أثاثك <span className="text-accent-500">بأمان</span> وبأقل التكاليف
          </motion.h1>

          {/* الوصف */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-xl text-slate-600 dark:text-slate-400 mb-10 leading-relaxed max-w-xl transition-colors"
          >
            نحن في شركة الرحاب نضمن لك نقل عفش منزلك مع الفك والتركيب والتغليف بأيدي خبراء سعوديين وفنيين محترفين.
          </motion.p>

          {/* الزر مع تأثيرات اللمس والمرور */}
          <motion.a 
                href="https://wa.me/+966506611860" // رقم الواتساب الخاص بك
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
            className="inline-block bg-primary-900 dark:bg-accent-500 text-white dark:text-primary-950 px-10 py-5 rounded-2xl font-bold shadow-xl hover:shadow-2xl hover:shadow-accent-900/30 transition-all text-lg text-center transform hover:bg-primary-950 dark:hover:bg-accent-600 cursor-pointer"
>
  اطلب عرض سعر
</motion.a>
        </motion.div>

        {/* جزء الصورة مع أنيميشن مميز */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8, x: -50 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex-1 relative"
        >
          <motion.img 
            whileHover={{ rotate: 1 }}
            src="https://images.unsplash.com/photo-1519003722824-194d4455a60c?q=80&w=1000" 
            className="rounded-[3rem] border-8 border-white dark:border-slate-800 shadow-2xl transition-all" 
          />
        </motion.div>

      </div>
    </section>
    <Services/>
    <Faq/>
    <Booking/>
    
    
    </>

  );
};

export default Home;