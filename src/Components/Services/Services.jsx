import React from 'react';
import { motion } from 'framer-motion';
import { Truck, Package, Hammer, Warehouse, ShieldCheck, Headphones } from 'lucide-react';

const services = [
  {
    title: "نقل عفش سكني",
    desc: "نقل الفلل والشقق السكنية بسيارات مغلقة مجهزة بالكامل لحماية الأثاث من الغبار والحرارة.",
    icon: <Truck size={36} />,
  },
  {
    title: "تغليف احترافي",
    desc: "نستخدم أفضل خامات التغليف من فقاعات، لباد، وكراتين مقواة لضمان سلامة القطع القابلة للكسر.",
    icon: <Package size={36} />,
  },
  {
    title: "فك وتركيب الأثاث",
    desc: "نجارين محترفين لفك وتركيب غرف النوم، المطابخ، والستائر بكل دقة وإتقان.",
    icon: <Hammer size={36} />,
  },
  {
    title: "تخزين آمن",
    desc: "مستودعات مؤمنة ومعزولة تماماً لتخزين عفشك لفترات طويلة مع الحفاظ على جودته.",
    icon: <Warehouse size={36} />,
  },
  {
    title: "ضمان شامل",
    desc: "نلتزم بضمان كامل على جميع المنقولات ضد الخدش أو الكسر، راحتك هي أولويتنا.",
    icon: <ShieldCheck size={36} />,
  },
  {
    title: "دعم فني 24/7",
    desc: "فريق خدمة عملاء متواجد على مدار الساعة للرد على استفساراتكم ومتابعة طلباتكم.",
    icon: <Headphones size={36} />,
  },
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-slate-50 dark:bg-slate-900 transition-colors duration-300" dir="rtl">
      <div className="max-w-7xl mx-auto px-6 font-tajawal">
        
        {/* عنوان القسم */}
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-black text-primary-900 dark:text-white mb-6"
          >
            لماذا تختار <span className="text-accent-500 font-black italic">الرحاب</span>؟
          </motion.h2>
          <div className="w-24 h-1.5 bg-accent-500 mx-auto rounded-full"></div>
          <p className="mt-6 text-slate-500 dark:text-slate-400 text-lg max-w-2xl mx-auto font-medium">
            نقدم حلولاً متكاملة لنقل العفش بأحدث الطرق والوسائل لنضمن لك تجربة نقل مريحة وآمنة.
          </p>
        </div>

        {/* شبكة الخدمات */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group p-10 rounded-[2.5rem] bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-2xl hover:shadow-primary-900/10 dark:hover:shadow-black/20 transition-all duration-300 text-right"
            >
              {/* الأيقونة */}
              <div className="w-16 h-16 bg-primary-50 dark:bg-slate-700 text-accent-500 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-accent-500 group-hover:text-white transition-colors duration-300 shadow-sm">
                {service.icon}
              </div>

              {/* المحتوى */}
              <h3 className="text-2xl font-black text-primary-900 dark:text-white mb-4 transition-colors">
                {service.title}
              </h3>
              <p className="text-slate-500 dark:text-slate-400 leading-relaxed text-lg">
                {service.desc}
              </p>

              {/* رابط "اعرف المزيد" شكلي */}
              <div className="mt-6 flex items-center gap-2 text-accent-600 dark:text-accent-400 font-bold cursor-pointer group-hover:gap-4 transition-all">
                <span>استفسر الآن</span>
                <div className="w-5 h-5 rounded-full bg-accent-100 dark:bg-slate-700 flex items-center justify-center text-[10px]">
                  ←
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;