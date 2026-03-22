'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const features = [
  {
    title: 'Реальные проекты',
    description: 'Работа над действующими проектами под руководством опытных менторов',
    icon: '💼'
  },
  {
    title: 'Гибкий график',
    description: 'Возможность совмещать стажировку с учебой или работой',
    icon: '⏰'
  },
  {
    title: 'Менторство',
    description: 'Персональный ментор, который поможет и направит в нужное русло',
    icon: '👨‍🏫'
  },
  {
    title: 'Трудоустройство',
    description: 'Возможность трудоустройства после успешного прохождения стажировки',
    icon: '🎯'
  }
];

export default function Internship() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="internship" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Стажировка в Okurmen
            </h2>
            <p className="mt-4 max-w-2xl text-xl text-gray-500 lg:mx-auto">
              Получите практический опыт работы в IT-компании и начните свою карьеру уже сегодня
            </p>
          </motion.div>
        </div>

        <div className="mt-16">
          <div ref={ref} className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="relative p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300"
              >
                <div>
                  <span className="text-4xl">{feature.icon}</span>
                  <h3 className="mt-4 text-xl font-bold text-gray-900">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-base text-gray-500">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <button className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700">
            Подать заявку на стажировку
          </button>
        </motion.div>
      </div>
    </section>
  );
} 