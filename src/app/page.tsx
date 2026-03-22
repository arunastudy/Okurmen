import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Courses from '../components/Courses';
import Internship from '../components/Internship';
import Footer from '../components/Footer';
import Stats from '@/components/Stats';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Stats />
      <Internship />
      <Footer />
    </main>
  );
}

