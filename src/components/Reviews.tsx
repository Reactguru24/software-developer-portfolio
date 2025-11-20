
import React from 'react';
import { StarIcon } from '@/assets/icons';

interface Review {
  id: number;
  name: string;
  role: string;
  avatar: string;
  content: string;
  rating: number;
  company?: string;
}

const reviews: Review[] = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Marketing Director",
    company: "ThriveWave Solution Ltd",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    content: "Kelvin created an outstanding website for our company that perfectly captures our brand identity. His technical expertise combined with an eye for design resulted in a site that not only looks great but performs exceptionally well.",
    rating: 5
  },
  {
    id: 2,
    name: "Michael Opondo",
    role: "Startup Founder",
    company: "InnovateLabs",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    content: "Working with Kelvin was a game-changer for our startup. He developed our web application from scratch and delivered a product that exceeded our expectations. His attention to detail and problem-solving skills are impressive.",
    rating: 5
  },
  {
    id: 3,
    name: "Emily Wekesa",
    role: "E-commerce Manager",
    company: "StyleHouse",
    avatar: "https://randomuser.me/api/portraits/women/26.jpg",
    content: "Our e-commerce platform needed a complete overhaul, and Kelvin delivered brilliantly. The new site is faster, more user-friendly, and has significantly improved our conversion rates. His expertise in both frontend and backend development was exactly what we needed.",
    rating: 4
  },
  {
    id: 4,
    name: "David Miller",
    role: "Creative Director",
    company: "DesignWorks",
    avatar: "https://randomuser.me/api/portraits/men/75.jpg",
    content: "Kelvin has a rare combination of technical skill and creative vision. He transformed our outdated website into a modern, responsive showcase that perfectly represents our creative agency. His communication throughout the project was excellent.",
    rating: 5
  },
];

const Reviews = () => {
  return (
    <section id="reviews" className="py-20 bg-portfolio-blue relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-portfolio-purple/5 to-transparent pointer-events-none"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <p className="text-portfolio-purple font-medium mb-2">TESTIMONIALS</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">What Clients Say</h2>
          <div className="w-20 h-1 bg-portfolio-purple mx-auto"></div>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {reviews.map((review) => (
            <div 
              key={review.id} 
              className="bg-secondary rounded-xl p-8 border border-gray-800 hover:border-portfolio-purple transition-all"
            >
              {/* Rating */}
              <div className="flex mb-6">
                {[...Array(5)].map((_, i) => (
                  <StarIcon 
                    key={i} 
                    className={`w-5 h-5 ${i < review.rating ? 'text-yellow-500' : 'text-gray-600'}`}
                  />
                ))}
              </div>
              
              {/* Review Content */}
              <p className="text-gray-300 mb-6 italic">"{review.content}"</p>
              
              {/* Reviewer */}
              <div className="flex items-center">
                <img 
                  src={review.avatar} 
                  alt={review.name} 
                  className="w-12 h-12 rounded-full object-cover mr-4"
                />
                <div>
                  <h4 className="font-bold">{review.name}</h4>
                  <p className="text-sm text-gray-400">{review.role}{review.company ? `, ${review.company}` : ''}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Call to Action */}
        <div className="mt-16 text-center bg-gradient-to-r from-portfolio-purple/20 to-portfolio-darkpurple/20 rounded-xl py-12 px-6">
          <h3 className="text-2xl font-bold mb-4">Ready to Start Your Project?</h3>
          <p className="text-gray-300 max-w-2xl mx-auto mb-8">
            Let's work together to create a web solution that meets your needs and exceeds your expectations.
          </p>
          <a 
            href="#contact" 
            className="inline-block bg-portfolio-purple hover:bg-portfolio-darkpurple text-white font-medium py-3 px-8 rounded-lg transition-colors"
          >
            Get in Touch
          </a>
        </div>
        
        {/* Stats */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-4xl font-bold text-portfolio-purple mb-2">50+</div>
            <p className="text-gray-400">Projects Completed</p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-portfolio-purple mb-2">30+</div>
            <p className="text-gray-400">Happy Clients</p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-portfolio-purple mb-2">5+</div>
            <p className="text-gray-400">Years Experience</p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-portfolio-purple mb-2">100%</div>
            <p className="text-gray-400">Client Satisfaction</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
