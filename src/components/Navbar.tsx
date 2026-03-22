'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Bars3Icon, 
  XMarkIcon,
  BookOpenIcon,
  BriefcaseIcon,
  HomeIcon,
  PhoneIcon,
  UserIcon,
  UserPlusIcon,
  SunIcon,
  MoonIcon
} from '@heroicons/react/24/outline';
import Link from 'next/link';
import { useTheme } from '@/providers/ThemeProvider';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { isDark, toggleTheme } = useTheme();

  const menuItems = [
    { href: "#home", text: "Главная", icon: HomeIcon },
    { href: "#courses", text: "Курсы", icon: BookOpenIcon },
    { href: "#internship", text: "Стажировка", icon: BriefcaseIcon },
    { href: "#contacts", text: "Контакты", icon: PhoneIcon },
  ];

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed w-full z-50 px-4 py-2"
    >
      <div className="max-w-7xl mx-auto bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg rounded-2xl shadow-lg">
        <div className="flex justify-between h-16 px-4">
          <div className="flex items-center">
            <Link href="/" className="flex-shrink-0 flex items-center">
              <motion.span 
                className="text-3xl font-bold bg-gradient-to-r from-primary-600 to-primary-400 dark:from-primary-400 dark:to-primary-300 bg-clip-text text-transparent"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
              >
                Okurmen
              </motion.span>
            </Link>
          </div>

          {/* Desktop menu */}
          <div className="hidden md:flex md:items-center md:space-x-6">
            {menuItems.map((item) => (
              <motion.div
                key={item.href}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
              >
                <Link 
                  href={item.href} 
                  className="flex items-center space-x-2 px-4 py-2 rounded-full text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-primary-50 dark:hover:bg-primary-900/50 transition-all duration-200"
                >
                  <item.icon className="w-5 h-5" />
                  <span>{item.text}</span>
                </Link>
              </motion.div>
            ))}

            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200"
            >
              {isDark ? (
                <SunIcon className="w-5 h-5 text-primary-400" />
              ) : (
                <MoonIcon className="w-5 h-5 text-primary-600" />
              )}
            </button>

            <div className="flex items-center space-x-4">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                className="flex items-center px-6 py-2.5 text-primary-600 dark:text-primary-400 border-2 border-primary-600 dark:border-primary-400 rounded-full hover:bg-primary-50 dark:hover:bg-primary-900/50 transition-all duration-200"
              >
                <UserIcon className="w-5 h-5 mr-2" />
                Войти
              </motion.button>
              <motion.button 
                whileHover={{ scale: 1.05 }}
                className="flex items-center px-6 py-2.5 text-white bg-gradient-to-r from-primary-600 to-primary-500 dark:from-primary-500 dark:to-primary-400 rounded-full hover:from-primary-700 hover:to-primary-600 dark:hover:from-primary-600 dark:hover:to-primary-500 transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                <UserPlusIcon className="w-5 h-5 mr-2" />
                Регистрация
              </motion.button>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-4">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200"
            >
              {isDark ? (
                <SunIcon className="w-5 h-5 text-primary-400" />
              ) : (
                <MoonIcon className="w-5 h-5 text-primary-600" />
              )}
            </button>
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-lg text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-primary-50 dark:hover:bg-primary-900/50 transition-all duration-200"
            >
              {isOpen ? (
                <XMarkIcon className="block h-6 w-6" />
              ) : (
                <Bars3Icon className="block h-6 w-6" />
              )}
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <motion.div 
        initial={{ opacity: 0, height: 0 }}
        animate={{ opacity: isOpen ? 1 : 0, height: isOpen ? 'auto' : 0 }}
        transition={{ duration: 0.3 }}
        className="md:hidden overflow-hidden bg-white dark:bg-gray-900 mt-2 rounded-xl shadow-lg"
      >
        <div className="px-2 pt-2 pb-3 space-y-1">
          {menuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center space-x-2 px-4 py-3 rounded-lg text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-primary-50 dark:hover:bg-primary-900/50 transition-all duration-200"
            >
              <item.icon className="w-5 h-5" />
              <span>{item.text}</span>
            </Link>
          ))}
          <div className="flex flex-col space-y-2 px-3 py-2">
            <button className="flex items-center justify-center px-6 py-2.5 text-primary-600 dark:text-primary-400 border-2 border-primary-600 dark:border-primary-400 rounded-full hover:bg-primary-50 dark:hover:bg-primary-900/50 transition-all duration-200">
              <UserIcon className="w-5 h-5 mr-2" />
              Войти
            </button>
            <button className="flex items-center justify-center px-6 py-2.5 text-white bg-gradient-to-r from-primary-600 to-primary-500 dark:from-primary-500 dark:to-primary-400 rounded-full hover:from-primary-700 hover:to-primary-600 dark:hover:from-primary-600 dark:hover:to-primary-500 transition-all duration-200 shadow-lg hover:shadow-xl">
              <UserPlusIcon className="w-5 h-5 mr-2" />
              Регистрация
            </button>
          </div>
        </div>
      </motion.div>
    </motion.nav>
  );
} 