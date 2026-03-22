'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  UsersIcon, 
  AcademicCapIcon, 
  TrophyIcon, 
  BookOpenIcon 
} from '@heroicons/react/24/outline';

const Stats = () => {
  const stats = [
    { 
      id: 1, 
      name: 'Студентов', 
      value: '2000+',
      description: 'активных студентов',
      icon: UsersIcon 
    },
    { 
      id: 2, 
      name: 'Курсов', 
      value: '12+',
      description: 'профессиональных курсов',
      icon: BookOpenIcon 
    },
    { 
      id: 3, 
      name: 'Выпускников', 
      value: '500+',
      description: 'успешных выпускников',
      icon: AcademicCapIcon 
    },
    { 
      id: 4, 
      name: 'Достижений', 
      value: '50+',
      description: 'наград и сертификатов',
      icon: TrophyIcon 
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <div className="bg-white dark:bg-gray-900 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.dl 
          className="grid grid-cols-1 gap-x-8 gap-y-16 text-center lg:grid-cols-4"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.id}
              variants={itemVariants}
              className="mx-auto flex max-w-xs flex-col items-center gap-y-4 bg-gray-50 dark:bg-gray-800 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="rounded-full bg-primary-100 dark:bg-primary-900/50 p-3">
                <stat.icon className="h-8 w-8 text-primary-600 dark:text-primary-400" />
              </div>
              <dt className="text-base font-semibold leading-7 text-gray-900 dark:text-gray-100">
                {stat.name}
              </dt>
              <dd className="order-first text-3xl font-bold tracking-tight text-primary-600 dark:text-primary-400 sm:text-5xl">
                {stat.value}
              </dd>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {stat.description}
              </p>
            </motion.div>
          ))}
        </motion.dl>
      </div>
    </div>
  );
};

export default Stats; 