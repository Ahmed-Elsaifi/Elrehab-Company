import React from 'react';
import { motion } from 'framer-motion';


const Booking = () => {
  return (

<section id="booking" className="py-20 bg-primary-900 dark:bg-slate-950 text-white relative overflow-hidden transition-colors duration-300" dir="rtl">
  <div className="max-w-4xl mx-auto px-6 relative z-10 text-right">
    
    {/* العنوان والنص الفرعي مع أنيميشن بسيط */}
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <h2 className="text-4xl font-black mb-4 text-center">احصل على سعر تقديري الآن 💰</h2>
      <p className="text-center text-primary-100 dark:text-slate-400 mb-12">أدخل بياناتك وسنقوم بالرد عليك خلال دقائق</p>
    </motion.div>
    
    {/* الحاوية الرئيسية للنموذج مع أنيميشن الظهور */}
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="bg-white dark:bg-slate-900 p-8 md:p-12 rounded-[2.5rem] shadow-2xl text-slate-800 dark:text-white grid grid-cols-1 md:grid-cols-2 gap-8 transition-colors duration-300"
    >
      
      {/* الحقول مع تأثير ظهور متدرج (Stagger) */}
      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
        className="flex flex-col gap-3"
      >
        <label className="font-bold pr-2">الاسم بالكامل</label>
        <input type="text" placeholder="مثال: خالد بن محمد" className="bg-slate-100 dark:bg-slate-800 dark:text-white p-4 rounded-2xl border-none focus:ring-2 focus:ring-accent-500 text-right outline-none transition-colors" />
      </motion.div>
      
      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2 }}
        className="flex flex-col gap-3"
      >
        <label className="font-bold pr-2">رقم الجوال (واتساب)</label>
        <input type="tel" placeholder="05xxxxxxxx" className="bg-slate-100 dark:bg-slate-800 dark:text-white p-4 rounded-2xl border-none focus:ring-2 focus:ring-accent-500 text-right outline-none transition-colors" />
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3 }}
        className="flex flex-col gap-3"
      >
        <label className="font-bold pr-2">من مدينة</label>
        <select className="bg-slate-100 dark:bg-slate-800 dark:text-white p-4 rounded-2xl border-none focus:ring-2 focus:ring-accent-500 text-right outline-none appearance-none transition-colors">
          <option>الرياض</option>
          <option>جدة</option>
          <option>الدمام</option>
          <option>مكة المكرمة</option>
        </select>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.4 }}
        className="flex flex-col gap-3"
      >
        <label className="font-bold pr-2">نوع الخدمة</label>
        <select className="bg-slate-100 dark:bg-slate-800 dark:text-white p-4 rounded-2xl border-none focus:ring-2 focus:ring-accent-500 text-right outline-none appearance-none transition-colors">
          <option>نقل عفش منزلي</option>
          <option>نقل مكاتب</option>
          <option>فك وتركيب فقط</option>
        </select>
      </motion.div>

      {/* الزر مع تأثيرات motion للتفاعل */}
      <motion.a 
  href="https://wa.me/+966506611860" // رقم الواتساب الخاص بك
  target="_blank"
  rel="noreferrer"
  whileHover={{ scale: 1.02 }}
  whileTap={{ scale: 0.98 }}
  className="md:col-span-2 bg-accent-500 hover:bg-accent-600 text-white dark:text-primary-950 font-black py-5 rounded-2xl transition-all text-xl shadow-xl shadow-accent-900/20 text-center cursor-pointer inline-block"
>
  إرسال طلب التسعيرة
</motion.a>

    </motion.div>
  </div>
</section>
  );
};

export default Booking;