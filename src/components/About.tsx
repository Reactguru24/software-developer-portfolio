
import React from 'react';
import { FrontendIcon, BackendIcon, CodeIcon, DatabaseIcon } from '@/assets/icons';

interface SkillItem {
  name: string;
  level: number;
}

interface TechStackItem {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const frontendSkills: SkillItem[] = [
  { name: "React", level: 90 },
  { name: "JavaScript", level: 95 },
  { name: "TypeScript", level: 85 },
  { name: "Vue.js", level: 80 },
  { name: "Next.js", level: 85 },
  { name: "HTML/CSS", level: 90 },
  { name: "Tailwind", level: 90 },
  { name: "Bootstrap", level: 85 },
 
];

const backendSkills: SkillItem[] = [
  { name: "Node.js", level: 85 },
  { name: "Python", level: 80 },
  { name: "PHP", level: 70 },
    { name: "Golang", level: 60 },
  { name: "Firebase", level: 80 },
   { name: "MongoDB", level: 85 },
  { name: "MySQL", level: 80 },
  { name: "SQLite", level: 75 },
];

const techStack: TechStackItem[] = [
  {
    icon: <FrontendIcon className="w-10 h-10 text-portfolio-purple" />,
    title: "Frontend",
    description: "Creating responsive and interactive user interfaces with modern frameworks and libraries."
  },
  {
    icon: <BackendIcon className="w-10 h-10 text-portfolio-purple" />,
    title: "Backend",
    description: "Building robust server-side applications and APIs to power your digital solutions."
  },
  {
    icon: <CodeIcon className="w-10 h-10 text-portfolio-purple" />,
    title: "Full Stack",
    description: "Bridging frontend and backend for complete, end-to-end web application development."
  },
  {
    icon: <DatabaseIcon className="w-10 h-10 text-portfolio-purple" />,
    title: "Databases",
    description: "Designing efficient database structures and implementing data storage solutions."
  },
];

const SkillBar = ({ name, level }: SkillItem) => (
  <div className="mb-4">
    <div className="flex justify-between mb-1">
      <span className="text-sm font-medium text-white">{name}</span>
      <span className="text-sm font-medium text-gray-400">{level}%</span>
    </div>
    <div className="w-full bg-gray-700 rounded-full h-2">
      <div 
        className="bg-portfolio-purple h-2 rounded-full" 
        style={{ width: `${level}%` }}
      ></div>
    </div>
  </div>
);

const About = () => {
  return (
    <section id="about" className="py-20 bg-portfolio-blue">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-portfolio-purple font-medium mb-2">ABOUT ME</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Who Am I?</h2>
          <div className="w-20 h-1 bg-portfolio-purple mx-auto"></div>
        </div>

        {/* About Content */}
        <div className="flex flex-col lg:flex-row gap-10 items-center">
          {/* Image */}
          <div className="lg:w-1/3">
            <div className="relative">
              <div className="w-full h-full absolute -left-4 -top-4 border-2 border-portfolio-purple rounded-xl"></div>
              <img 
                src="public/lovable-uploads/download.jpeg" 
                alt="Kelvin Walanda" 
                className="w-full rounded-xl object-cover relative z-10"
                style={{ height: "400px" }} 
              />
            </div>
          </div>

          {/* Text Content */}
          <div className="lg:w-2/3">
            <h3 className="text-2xl font-bold mb-4">Fullstack Developer Based in Nairobi, Kenya</h3>
            <p className="text-gray-300 mb-6">
              I am Kelvin Walanda, a passionate fullstack developer with over 3 years of experience creating web applications 
              that deliver exceptional value. My journey in web development began with a fascination for creating 
              digital experiences that solve real-world problems.
            </p>
            <p className="text-gray-300 mb-6">
              I specialize in both frontend and backend development, allowing me to build complete, scalable web solutions. 
              My approach combines technical expertise with creative problem-solving to deliver applications that are not 
              only functional but also intuitive and enjoyable to use.
            </p>

            {/* Personal Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              <div>
                <p className="text-gray-300"><span className="font-semibold text-white">Name:</span> Kelvin Walanda</p>
              </div>
              <div>
                <p className="text-gray-300"><span className="font-semibold text-white">Email:</span> kelviwalanda@gmail.com</p>
              </div>
              <div>
                <p className="text-gray-300"><span className="font-semibold text-white">From:</span> Nairobi, Kenya</p>
              </div>
              <div>
                <p className="text-gray-300"><span className="font-semibold text-white">Freelance:</span> Available</p>
              </div>
            </div>
          </div>
        </div>

        {/* Skills Section */}
        <div className="mt-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-6">My Skills</h2>
            <div className="w-20 h-1 bg-portfolio-purple mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div>
              <h3 className="text-xl font-semibold mb-6 flex items-center">
                <FrontendIcon className="w-6 h-6 mr-2 text-portfolio-purple" />
                Frontend Development
              </h3>
              {frontendSkills.map((skill) => (
                <SkillBar key={skill.name} name={skill.name} level={skill.level} />
              ))}
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-6 flex items-center">
                <BackendIcon className="w-6 h-6 mr-2 text-portfolio-purple" />
                Backend Development
              </h3>
              {backendSkills.map((skill) => (
                <SkillBar key={skill.name} name={skill.name} level={skill.level} />
              ))}
            </div>
          </div>
        </div>

        {/* Tech Stack */}
        <div className="mt-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-6">My Tech Stack</h2>
            <div className="w-20 h-1 bg-portfolio-purple mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {techStack.map((item, index) => (
              <div key={index} className="bg-secondary p-6 rounded-lg hover:bg-secondary/80 transition-colors">
                <div className="mb-4">{item.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-400">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
