'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const courses = [
  {
    title: 'Python',
    description: 'Изучите один из самых популярных языков программирования. Backend разработка, Data Science и автоматизация.',
    duration: '6 месяцев',
    level: 'Начинающий - Продвинутый',
    icon: '🐍'
  },
  {
    title: 'JavaScript',
    description: 'Станьте Frontend разработчиком. Создавайте современные веб-приложения с использованием React и Node.js.',
    duration: '6 месяцев',
    level: 'Начинающий - Продвинутый',
    icon: '⚡'
  },
  {
    title: 'Java',
    description: 'Освойте enterprise разработку. Создавайте надежные и масштабируемые приложения.',
    duration: '8 месяцев',
    level: 'Начинающий - Продвинутый',
    icon: '☕'
  },
  {
    title: 'UI/UX Design',
    description: 'Научитесь создавать красивые и удобные интерфейсы. Работайте с современными инструментами дизайна.',
    duration: '4 месяца',
    level: 'Начинающий - Средний',
    icon: '🎨'
  }
];

export default function Courses() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="courses" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Наши курсы
          </h2>
          <p className="mt-4 text-xl text-gray-600">
            Выберите направление и начните свой путь в IT
          </p>
        </div>

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-12 grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-4"
        >
          {courses.map((course, index) => (
            <motion.div
              key={course.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              <div className="p-6">
                <div className="text-4xl mb-4">{course.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {course.title}
                </h3>
                <p className="text-gray-600 mb-4">
                  {course.description}
                </p>
                <div className="border-t border-gray-200 pt-4">
                  <div className="flex items-center text-sm text-gray-500">
                    <span className="mr-2">⏱</span>
                    {course.duration}
                  </div>
                  <div className="flex items-center text-sm text-gray-500 mt-2">
                    <span className="mr-2">📚</span>
                    {course.level}
                  </div>
                </div>
                <button className="mt-6 w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors duration-300">
                  Подробнее
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
} 