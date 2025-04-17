
import React from 'react';
import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Projects from '@/components/Projects';
import Services from '@/components/Services';
import Reviews from '@/components/Reviews';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import { useAuth } from '@/hooks/useAuth';

const Index = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-portfolio-blue text-white">
      <Header />
      <main>
        <Hero />
        <About />
        <Projects />
        <Services />
        <Reviews />
        <Contact />
        {user?.isAdmin && (
          <div className="container mx-auto py-4 text-center">
            <Link 
              to="/dashboard/home" 
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded transition-colors"
            >
              Go to Dashboard
            </Link>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default Index;
