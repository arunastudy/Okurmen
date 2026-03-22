export default function Footer() {
  return (
    <footer className="bg-gray-900" id="contacts">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:py-16 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-2">
            <h3 className="text-2xl font-bold text-white">Okurmen</h3>
            <p className="mt-4 text-base text-gray-300">
              Мы помогаем людям освоить современные технологии и начать карьеру в IT.
              Присоединяйтесь к нам и станьте частью растущего IT-сообщества.
            </p>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase">
              Контакты
            </h3>
            <ul className="mt-4 space-y-4">
              <li>
                <a href="tel:+996500555555" className="text-base text-gray-300 hover:text-white">
                  +996 (500) 555-555
                </a>
              </li>
              <li>
                <a href="mailto:info@okurmen.com" className="text-base text-gray-300 hover:text-white">
                  info@okurmen.com
                </a>
              </li>
              <li className="text-base text-gray-300">
                г. Бишкек, ул. Примерная 123
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase">
              Социальные сети
            </h3>
            <ul className="mt-4 space-y-4">
              <li>
                <a href="#" className="text-base text-gray-300 hover:text-white">
                  Instagram
                </a>
              </li>
              <li>
                <a href="#" className="text-base text-gray-300 hover:text-white">
                  Facebook
                </a>
              </li>
              <li>
                <a href="#" className="text-base text-gray-300 hover:text-white">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href="#" className="text-base text-gray-300 hover:text-white">
                  Telegram
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="mt-8 border-t border-gray-700 pt-8">
          <p className="text-base text-gray-400 text-center">
            © {new Date().getFullYear()} Okurmen. Все права защищены.
          </p>
        </div>
      </div>
    </footer>
  );
} 