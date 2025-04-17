
import React from 'react';
import { CodeIcon, LayoutIcon, DatabaseIcon, MobileIcon } from '@/assets/icons';

interface Service {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const services: Service[] = [
  {
    icon: <LayoutIcon className="w-12 h-12 text-portfolio-purple" />,
    title: "Web Design",
    description: "Creating beautiful, modern, and user-friendly interfaces that engage visitors and align with your brand identity."
  },
  {
    icon: <CodeIcon className="w-12 h-12 text-portfolio-purple" />,
    title: "Web Development",
    description: "Building custom websites and web applications with clean, efficient code that are both responsive and fast-loading."
  },
  {
    icon: <DatabaseIcon className="w-12 h-12 text-portfolio-purple" />,
    title: "Backend Development",
    description: "Developing robust server-side applications, APIs, and database solutions to power your web applications."
  },
  {
    icon: <MobileIcon className="w-12 h-12 text-portfolio-purple" />,
    title: "Responsive Design",
    description: "Ensuring your website looks and works perfectly on all devices, from desktops to tablets and smartphones."
  },
];

const websiteTypes = [
  {
    title: "E-commerce Websites",
    features: ["Product catalog", "Shopping cart", "Payment integration", "Inventory management"],
    description: "Complete online shopping solutions for businesses of all sizes."
  },
  {
    title: "Business Websites",
    features: ["Company profile", "Service showcase", "Team presentation", "Contact forms"],
    description: "Professional websites to establish your online business presence."
  },
  {
    title: "Portfolio Websites",
    features: ["Project showcase", "Image galleries", "Skills presentation", "Resume/CV integration"],
    description: "Showcase your work and talent with a personalized portfolio website."
  },
  {
    title: "Web Applications",
    features: ["User authentication", "Dashboard interfaces", "Data visualization", "Real-time features"],
    description: "Custom web applications to solve specific business or customer needs."
  },
];

const Services = () => {
  return (
    <section id="services" className="py-20 bg-portfolio-blue">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-portfolio-purple font-medium mb-2">WHAT I OFFER</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">My Services</h2>
          <div className="w-20 h-1 bg-portfolio-purple mx-auto"></div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="bg-secondary rounded-xl p-8 text-center hover:bg-secondary/80 transition-colors border border-gray-800 hover:border-portfolio-purple"
            >
              <div className="mb-6 inline-flex items-center justify-center w-20 h-20 rounded-full bg-portfolio-purple/10">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold mb-4">{service.title}</h3>
              <p className="text-gray-400">{service.description}</p>
            </div>
          ))}
        </div>
        
        {/* Website Types */}
        <div className="mt-24">
          <div className="text-center mb-16">
            <p className="text-portfolio-purple font-medium mb-2">SPECIALIZATIONS</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Types of Websites</h2>
            <div className="w-20 h-1 bg-portfolio-purple mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {websiteTypes.map((type, index) => (
              <div 
                key={index} 
                className="bg-secondary rounded-xl p-8 border border-gray-800 hover:border-portfolio-purple transition-all"
              >
                <h3 className="text-xl font-bold mb-4 text-portfolio-purple">{type.title}</h3>
                <p className="text-gray-400 mb-6">{type.description}</p>
                <ul className="space-y-2">
                  {type.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-portfolio-purple mr-3" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        
        {/* Development Process */}
        <div className="mt-24">
          <div className="text-center mb-16">
            <p className="text-portfolio-purple font-medium mb-2">MY APPROACH</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Development Process</h2>
            <div className="w-20 h-1 bg-portfolio-purple mx-auto"></div>
          </div>
          
          <div className="relative">
            {/* Timeline Line */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-portfolio-purple/30"></div>
            
            {/* Timeline Items */}
            <div className="space-y-12 relative">
              {/* Step 1 */}
              <div className="flex flex-col md:flex-row items-center">
                <div className="md:w-1/2 md:pr-12 md:text-right">
                  <h3 className="text-xl font-bold mb-2">1. Discovery & Planning</h3>
                  <p className="text-gray-400">Understanding your requirements, goals, and target audience to create a detailed project plan.</p>
                </div>
                <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 items-center justify-center w-10 h-10 rounded-full bg-portfolio-blue border-4 border-portfolio-purple text-white font-bold">1</div>
                <div className="md:w-1/2 md:pl-12 mt-4 md:mt-0">
                  <img src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Discovery" className="rounded-lg shadow-lg w-full h-40 object-cover" />
                </div>
              </div>
              
              {/* Step 2 */}
              <div className="flex flex-col md:flex-row items-center">
                <div className="md:w-1/2 md:pr-12 md:text-right order-1 md:order-2">
                  <img src="https://images.unsplash.com/photo-1559028012-481c04fa702d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Design" className="rounded-lg shadow-lg w-full h-40 object-cover" />
                </div>
                <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 items-center justify-center w-10 h-10 rounded-full bg-portfolio-blue border-4 border-portfolio-purple text-white font-bold">2</div>
                <div className="md:w-1/2 md:pl-12 order-2 md:order-1 mt-4 md:mt-0">
                  <h3 className="text-xl font-bold mb-2">2. Design & Prototyping</h3>
                  <p className="text-gray-400">Creating wireframes and visual designs that align with your brand and provide optimal user experience.</p>
                </div>
              </div>
              
              {/* Step 3 */}
              <div className="flex flex-col md:flex-row items-center">
                <div className="md:w-1/2 md:pr-12 md:text-right">
                  <h3 className="text-xl font-bold mb-2">3. Development</h3>
                  <p className="text-gray-400">Writing clean, efficient code to bring the designs to life with a focus on performance and scalability.</p>
                </div>
                <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 items-center justify-center w-10 h-10 rounded-full bg-portfolio-blue border-4 border-portfolio-purple text-white font-bold">3</div>
                <div className="md:w-1/2 md:pl-12 mt-4 md:mt-0">
                  <img src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Development" className="rounded-lg shadow-lg w-full h-40 object-cover" />
                </div>
              </div>
              
              {/* Step 4 */}
              <div className="flex flex-col md:flex-row items-center">
                <div className="md:w-1/2 md:pr-12 md:text-right order-1 md:order-2">
                  <img src="https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Testing" className="rounded-lg shadow-lg w-full h-40 object-cover" />
                </div>
                <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 items-center justify-center w-10 h-10 rounded-full bg-portfolio-blue border-4 border-portfolio-purple text-white font-bold">4</div>
                <div className="md:w-1/2 md:pl-12 order-2 md:order-1 mt-4 md:mt-0">
                  <h3 className="text-xl font-bold mb-2">4. Testing & Deployment</h3>
                  <p className="text-gray-400">Thoroughly testing the application across devices and browsers before launching it to the world.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
