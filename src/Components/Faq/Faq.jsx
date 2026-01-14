import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';

const faqs = [
  {
    question: "هل توفرون ضماناً على الأثاث المنقول؟",
    answer: "نعم، شركة الرحاب توفر ضماناً شاملاً ضد الكسر أو الخدش. وفي حال حدوث أي ضرر (لا قدر الله)، نلتزم بالتعويض الكامل أو الإصلاح الفوري."
  },
  {
    question: "هل يشمل النقل فك وتركيب المكيفات والمطابخ؟",
    answer: "بالتأكيد، لدينا فنيون متخصصون في فك وتركيب جميع أنواع المطابخ (إيكيا، ألمنيوم) ومكيفات السبلت والشباك باحترافية عالية."
  },
  {
    question: "كم يستغرق نقل عفش البيت بالكامل؟",
    answer: "تستغرق العملية عادة من 6 إلى 10 ساعات داخل نفس المدينة، اعتماداً على كمية الأثاث وعدد الغرف."
  },
  {
    question: "هل توفرون كراتين ومواد التغليف؟",
    answer: "نعم، نوفر كافة مواد التغليف من كراتين مقواة، بلاستيك فقاعات، ولباد لحماية التحف والأثاث الحساس."
  },
  {
    question: "ما هي المدن التي تغطيها خدماتكم؟",
    answer: "نغطي حالياً جميع أحياء الرياض، جدة، الدمام، مكة المكرمة، والمدينة المنورة، مع توفر خدمة النقل بين جميع مدن المملكة."
  }
];

const Faq = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="py-24 bg-white dark:bg-slate-900 transition-colors duration-300" dir="rtl">
      <div className="max-w-3xl mx-auto px-6 font-tajawal">
        
        {/* العناوين مع أنيميشن دخول */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 text-accent-500 mb-4 bg-accent-50 dark:bg-accent-900/20 px-4 py-2 rounded-full font-bold">
            <HelpCircle size={20} />
            <span>لديك استفسار؟</span>
          </div>
          <h2 className="text-4xl font-black text-primary-900 dark:text-white transition-colors">الأسئلة الشائعة</h2>
        </motion.div>

        {/* قائمة الأسئلة */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="border border-slate-100 dark:border-slate-800 rounded-2xl overflow-hidden transition-all duration-300 shadow-sm"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between p-6 text-right bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors outline-none"
              >
                <span className={`text-lg font-bold transition-colors ${activeIndex === index ? 'text-accent-600 dark:text-accent-400' : 'text-primary-900 dark:text-white'}`}>
                  {faq.question}
                </span>
                
                {/* أنيميشن دوران السهم باستخدام motion */}
                <motion.div
                  animate={{ rotate: activeIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown 
                    className={`transition-colors ${activeIndex === index ? 'text-accent-500' : 'text-slate-400'}`} 
                    size={20} 
                  />
                </motion.div>
              </button>

              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                  >
                    <div className="p-6 pt-0 bg-slate-50 dark:bg-slate-800/50 text-slate-600 dark:text-slate-400 leading-relaxed text-lg border-t border-slate-100 dark:border-slate-700 transition-colors">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* تواصل إضافي مع أنيميشن بسيط عند التمرير والضغط */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-12 text-center p-8 bg-primary-50 dark:bg-primary-900/20 rounded-[2.5rem] border border-primary-100 dark:border-primary-800 transition-colors"
        >
          <p className="text-primary-900 dark:text-white font-bold mb-4">لم تجد إجابة لسؤالك؟</p>
         <motion.a 
  href="https://wa.me/+966506611860" 
  target="_blank"
  rel="noreferrer"
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
  className="inline-block bg-primary-900 dark:bg-accent-500 text-white dark:text-primary-950 px-8 py-3 rounded-xl font-bold shadow-lg text-center cursor-pointer"
>
  تواصل معنا مباشرة
</motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Faq