
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { GithubIcon } from '@/assets/icons';

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  category: 'frontend' | 'backend' | 'fullstack';
  tags: string[];
  githubUrl: string;
  liveUrl: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: "E-commerce Platform",
    description: "A full-featured e-commerce platform with product catalog, shopping cart, and payment integration.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80",
    category: 'fullstack',
    tags: ['React', 'Node.js', 'MongoDB', 'Express'],
    githubUrl: 'https://github.com/Reactguru24/ecommerce-platform',
    liveUrl: 'https://ecommerce-demo.kelvinwalanda.com'
  },
  {
    id: 2,
    title: "Personal Finance Tracker",
    description: "An application that helps users track their expenses, income, and generate budget reports.",
    image: "https://images.unsplash.com/photo-1579621970588-a35d0e7ab9b6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: 'fullstack',
    tags: ['React', 'Firebase', 'Chart.js'],
    githubUrl: 'https://github.com/Reactguru24/finance-tracker',
    liveUrl: 'https://finance-tracker.kelvinwalanda.com'
  },
  {
    id: 3,
    title: "Task Management API",
    description: "A RESTful API for managing tasks, projects, and team collaboration.",
    image: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: 'backend',
    tags: ['Node.js', 'Express', 'MongoDB', 'JWT'],
    githubUrl: 'https://github.com/Reactguru24/task-api',
    liveUrl: 'https://task-api.kelvinwalanda.com'
  },
  {
    id: 4,
    title: "Portfolio Website Template",
    description: "A responsive portfolio website template for developers and designers.",
    image: "https://images.unsplash.com/photo-1517292987719-0369a794ec0f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: 'frontend',
    tags: ['HTML', 'CSS', 'JavaScript', 'GSAP'],
    githubUrl: 'https://github.com/Reactguru24/portfolio-template',
    liveUrl: 'https://portfolio-template.kelvinwalanda.com'
  },
  {
    id: 5,
    title: "Weather Application",
    description: "A weather application that provides current weather and forecasts for locations worldwide.",
    image: "https://images.unsplash.com/photo-1584267385494-9fdd9a71ad75?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: 'frontend',
    tags: ['React', 'Weather API', 'Tailwind CSS'],
    githubUrl: 'https://github.com/Reactguru24/weather-app',
    liveUrl: 'https://weather.kelvinwalanda.com'
  },
  {
    id: 6,
    title: "Content Management System",
    description: "A custom CMS for managing website content, users, and permissions.",
    image: "https://images.unsplash.com/photo-1561736778-92e52a7769ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: 'fullstack',
    tags: ['React', 'Node.js', 'PostgreSQL', 'Redux'],
    githubUrl: 'https://github.com/Reactguru24/custom-cms',
    liveUrl: 'https://cms.kelvinwalanda.com'
  }
];

const Projects = () => {
  const [filter, setFilter] = useState<'all' | 'frontend' | 'backend' | 'fullstack'>('all');

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(project => project.category === filter);

  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-portfolio-purple font-medium mb-2">MY WORK</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Featured Projects</h2>
          <div className="w-20 h-1 bg-portfolio-purple mx-auto mb-8"></div>
          
          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <Button 
              variant={filter === 'all' ? 'default' : 'outline'} 
              onClick={() => setFilter('all')}
              className={filter === 'all' ? 'bg-portfolio-purple hover:bg-portfolio-darkpurple' : 'text-white border-portfolio-purple hover:bg-portfolio-purple/20'}
            >
              All Projects
            </Button>
            <Button 
              variant={filter === 'frontend' ? 'default' : 'outline'} 
              onClick={() => setFilter('frontend')}
              className={filter === 'frontend' ? 'bg-portfolio-purple hover:bg-portfolio-darkpurple' : 'text-white border-portfolio-purple hover:bg-portfolio-purple/20'}
            >
              Frontend
            </Button>
            <Button 
              variant={filter === 'backend' ? 'default' : 'outline'} 
              onClick={() => setFilter('backend')}
              className={filter === 'backend' ? 'bg-portfolio-purple hover:bg-portfolio-darkpurple' : 'text-white border-portfolio-purple hover:bg-portfolio-purple/20'}
            >
              Backend
            </Button>
            <Button 
              variant={filter === 'fullstack' ? 'default' : 'outline'} 
              onClick={() => setFilter('fullstack')}
              className={filter === 'fullstack' ? 'bg-portfolio-purple hover:bg-portfolio-darkpurple' : 'text-white border-portfolio-purple hover:bg-portfolio-purple/20'}
            >
              Fullstack
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map(project => (
            <div key={project.id} className="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
              {/* Project Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
              </div>

              {/* Project Details */}
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold">{project.title}</h3>
                  <span className="text-xs px-2 py-1 bg-portfolio-purple/20 text-portfolio-purple rounded-full">
                    {project.category}
                  </span>
                </div>
                <p className="text-gray-400 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, index) => (
                    <span 
                      key={index} 
                      className="text-xs px-2 py-1 bg-gray-700 text-gray-300 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* GitHub Link */}
        <div className="text-center mt-12">
          <a
            href="https://github.com/Reactguru24?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-portfolio-purple hover:bg-portfolio-darkpurple text-white px-6 py-3 rounded-lg transition-colors"
          >
            Check the available repos in my GitHub
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
