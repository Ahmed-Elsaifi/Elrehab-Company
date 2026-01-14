import React, { useState, useEffect } from 'react';
import { Truck, Menu, X, Phone, Sun, Moon } from 'lucide-react'; // أضفنا Sun و Moon
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Navbar = () => {
  // حالة لفتح وإغلاق قائمة الموبايل
  const [isOpen, setIsOpen] = useState(false);
  
  // حالة الوضع الليلي
  const [darkMode, setDarkMode] = useState(false);

  // تأثير لتبديل الكلاس في الـ HTML tag عند تغيير الحالة
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <nav className="fixed w-full z-50 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-100 dark:border-slate-800 font-tajawal transition-colors duration-300" dir="rtl">
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center h-20">
        
        {/* اللوجو والاسم */}
        <div className="flex items-center gap-3 ">
          <div className="bg-primary-900 dark:bg-accent-500 p-2 rounded-xl shadow-lg shadow-primary-900/20">
            <Truck className="text-accent-400 dark:text-primary-900" size={28} />
          </div>
          <div className="flex flex-col">
            <span className="text-2xl font-black text-primary-900 dark:text-white leading-none">الرحاب</span>
            <span className="text-[10px] font-bold text-accent-600 tracking-[0.2em]">نقل عفش</span>
          </div>
        </div>
        
        {/* روابط التنقل للشاشات الكبيرة */}
        <div className="hidden md:flex gap-10 font-bold text-slate-600 dark:text-slate-300">
          <Link to="/" className="hover:text-primary-900 dark:hover:text-accent-400 transition-colors relative group">
            الرئيسية
            <span className="absolute -bottom-1 right-0 w-0 h-0.5 bg-accent-500 transition-all group-hover:w-full"></span>
          </Link>
          <Link to="/services" className="hover:text-primary-900 dark:hover:text-accent-400 transition-colors relative group">
            خدماتنا
            <span className="absolute -bottom-1 right-0 w-0 h-0.5 bg-accent-500 transition-all group-hover:w-full"></span>
          </Link>
          <Link to="/booking" className="hover:text-primary-900 dark:hover:text-accent-400 transition-colors relative group">
            اطلب سعراً
            <span className="absolute -bottom-1 right-0 w-0 h-0.5 bg-accent-500 transition-all group-hover:w-full"></span>
          </Link>
        </div>

        {/* زر التبديل (Dark Mode) + زر الاتصال + زر المنيو */}
        <div className="flex items-center gap-4">
          
          {/* زر تبديل الوضع الليلي الجديد */}
          <button 
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-accent-400 transition-all"
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          <motion.a 
  href="https://wa.me/+966506611860" // أضفت رقم 2 قبل الرقم ليعمل الرابط دولياً
  target="_blank"
  rel="noreferrer"
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
  className="hidden md:flex items-center gap-2 bg-accent-500 hover:bg-accent-600 text-white px-6 py-2.5 rounded-full font-bold transition-all shadow-md shadow-accent-500/20"
>
  <Phone size={18} />
  <span>اتصل بنا</span>
</motion.a>
          
          <button className="md:hidden text-primary-900 dark:text-white p-2" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={30} /> : <Menu size={30} />}
          </button>
        </div>
      </div>

      {/* قائمة الموبايل */}
      {isOpen && (
        <div className="md:hidden bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 p-6 flex flex-col gap-6 font-bold text-slate-700 dark:text-slate-200 shadow-xl">
          <Link to="/" onClick={() => setIsOpen(false)} className="hover:text-primary-900 dark:hover:text-accent-400 underline-offset-8 decoration-accent-500 decoration-2">الرئيسية</Link>
          <Link to="/services" onClick={() => setIsOpen(false)} className="hover:text-primary-900 dark:hover:text-accent-400">خدماتنا</Link>
          <Link to="/booking" onClick={() => setIsOpen(false)} className="hover:text-primary-900 dark:hover:text-accent-400">اطلب سعراً</Link>
          <button className="bg-primary-900 dark:bg-accent-500 text-white py-4 rounded-2xl flex items-center justify-center gap-2">
            <Phone size={20} />
            اتصل بنا الآن
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;