import React from 'react';
import { motion } from 'framer-motion';
import { Truck, Instagram, Twitter, Ghost, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 pt-16 pb-8 transition-colors duration-300" dir="rtl">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 text-right font-tajawal">
        
        {/* معلومات الشركة - دخول من اليمين */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-3 mb-6">
            <motion.div 
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
              className="bg-primary-900 dark:bg-accent-500 p-2 rounded-lg cursor-pointer"
            >
              <Truck className="text-accent-400 dark:text-primary-900" size={24} />
            </motion.div>
            <span className="text-2xl font-black text-primary-900 dark:text-white transition-colors">الرحاب</span>
          </div>
          <p className="text-slate-500 dark:text-slate-400 leading-relaxed transition-colors">
            الشركة الرائدة في حلول النقل واللوجستيات في المملكة العربية السعودية. أمان وسرعة واحترافية في نقل عفش المنازل والمكاتب.
          </p>
        </motion.div>

        {/* روابط سريعة - دخول من الأسفل */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <h4 className="font-bold text-primary-900 dark:text-white mb-6 text-xl transition-colors">روابط هامة</h4>
          <ul className="space-y-4 text-slate-600 dark:text-slate-400 transition-colors">
            <li><Link to="/" className="hover:text-accent-500 dark:hover:text-accent-400 transition-colors inline-block">الرئيسية</Link></li>
            <li><Link to="/services" className="hover:text-accent-500 dark:hover:text-accent-400 transition-colors inline-block">خدمات النقل</Link></li>
            <li><Link to="/booking" className="hover:text-accent-500 dark:hover:text-accent-400 transition-colors inline-block">سياسة الضمان</Link></li>
          </ul>
        </motion.div>

        {/* تواصل معنا - دخول من اليسار */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h4 className="font-bold text-primary-900 dark:text-white mb-6 text-xl transition-colors">تواصل معنا</h4>
          <p className="text-slate-600 dark:text-slate-400 mb-4 font-mono transition-colors">Elrehab@gmail.com</p>
          
          <div className="flex gap-4">
            {/* أيقونات مع تأثيرات حركية عند المرور */}
            {[
              { icon: <MessageCircle size={22}/>, color: "text-green-500", link: "wa.me/966" },
              { icon: <Ghost size={22}/>, color: "text-yellow-500", link: "snapchat" },
              { icon: <Instagram size={22}/>, color: "text-pink-600", link: "#" },
              { icon: <Twitter size={22}/>, color: "text-primary-900 dark:text-slate-200", link: "#" }
            ].map((social, i) => (
              <motion.a
                key={i}
                href={social.link}
                whileHover={{ scale: 1.2, rotate: 10 }}
                whileTap={{ scale: 0.9 }}
                className={`p-3 bg-white dark:bg-slate-800 shadow-sm rounded-full ${social.color} hover:shadow-md transition-all`}
              >
                {social.icon}
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
      
      {/* حقوق النشر مع أنيميشن ظهور هادئ */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-slate-200 dark:border-slate-800 text-center text-slate-400 dark:text-slate-500 text-sm transition-colors"
      >
        جميع الحقوق محفوظة لشركة الرحاب © 2026
      </motion.div>
    </footer>
  );
};

export default Footer;