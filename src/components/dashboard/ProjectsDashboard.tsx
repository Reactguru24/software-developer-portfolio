
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogFooter,
  DialogTrigger
} from "@/components/ui/dialog";
import { PlusCircle, Pencil, Trash2 } from "lucide-react";
import { toast } from "@/hooks/use-toast";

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

// This would come from your database in a real application
const initialProjects: Project[] = [
  {
    id: 1,
    title: "E-commerce Platform",
    description: "A full-featured e-commerce platform with product catalog, shopping cart, and payment integration.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80",
    category: 'fullstack',
    tags: ['React', 'Node.js', 'MongoDB', 'Express'],
    githubUrl: 'https://github.com/kelvinwalanda/ecommerce-platform',
    liveUrl: 'https://ecommerce-demo.kelvinwalanda.com'
  },
  {
    id: 2,
    title: "Personal Finance Tracker",
    description: "An application that helps users track their expenses, income, and generate budget reports.",
    image: "https://images.unsplash.com/photo-1579621970588-a35d0e7ab9b6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: 'fullstack',
    tags: ['React', 'Firebase', 'Chart.js'],
    githubUrl: 'https://github.com/kelvinwalanda/finance-tracker',
    liveUrl: 'https://finance-tracker.kelvinwalanda.com'
  },
];

const ProjectsDashboard = () => {
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [currentProject, setCurrentProject] = useState<Project | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  
  const blankProject: Project = {
    id: 0,
    title: "",
    description: "",
    image: "",
    category: 'frontend',
    tags: [],
    githubUrl: "",
    liveUrl: ""
  };

  const handleAddProject = () => {
    setCurrentProject(blankProject);
    setIsEditing(false);
    setFormOpen(true);
  };

  const handleEditProject = (project: Project) => {
    setCurrentProject(project);
    setIsEditing(true);
    setFormOpen(true);
  };

  const handleDeleteProject = (id: number) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      setProjects(projects.filter(project => project.id !== id));
      toast({
        title: "Project deleted",
        description: "Project has been deleted successfully",
      });
    }
  };

  const handleSaveProject = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!currentProject) return;

    if (isEditing) {
      // Update existing project
      setProjects(projects.map(project => 
        project.id === currentProject.id ? currentProject : project
      ));
      toast({
        title: "Project updated",
        description: "Project has been updated successfully",
      });
    } else {
      // Add new project
      const newProject = {
        ...currentProject,
        id: Date.now(),
        tags: currentProject.tags || [],
      };
      setProjects([...projects, newProject]);
      toast({
        title: "Project added",
        description: "Project has been added successfully",
      });
    }
    
    setFormOpen(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    if (!currentProject) return;
    
    const { name, value } = e.target;
    setCurrentProject({
      ...currentProject,
      [name]: value
    });
  };

  const handleTagsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!currentProject) return;
    
    const tags = e.target.value.split(',').map(tag => tag.trim());
    setCurrentProject({
      ...currentProject,
      tags
    });
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Manage Projects</h2>
        <Button onClick={handleAddProject}>
          <PlusCircle className="h-4 w-4 mr-2" />
          Add Project
        </Button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map(project => (
          <div key={project.id} className="bg-secondary p-6 rounded-lg border border-gray-700">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-xl font-bold">{project.title}</h3>
              <div className="flex space-x-2">
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={() => handleEditProject(project)}
                >
                  <Pencil className="h-4 w-4" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="text-red-500 hover:text-red-400" 
                  onClick={() => handleDeleteProject(project.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
            
            <div className="h-40 mb-4 overflow-hidden rounded-md">
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover"
              />
            </div>
            
            <p className="text-gray-400 mb-2 line-clamp-2">{project.description}</p>
            
            <div className="flex flex-wrap gap-2 mb-2">
              {project.tags.map((tag, index) => (
                <span 
                  key={index} 
                  className="text-xs px-2 py-1 bg-gray-700 text-gray-300 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
            
            <div className="text-sm text-gray-400">
              <p>Category: {project.category}</p>
            </div>
          </div>
        ))}
      </div>
      
      {/* Project Form Dialog */}
      <Dialog open={formOpen} onOpenChange={setFormOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>{isEditing ? 'Edit Project' : 'Add New Project'}</DialogTitle>
          </DialogHeader>
          
          {currentProject && (
            <form onSubmit={handleSaveProject}>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <label htmlFor="title">Project Title</label>
                  <Input 
                    id="title"
                    name="title"
                    value={currentProject.title}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                <div className="grid gap-2">
                  <label htmlFor="description">Description</label>
                  <Textarea 
                    id="description"
                    name="description"
                    value={currentProject.description}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                <div className="grid gap-2">
                  <label htmlFor="image">Image URL</label>
                  <Input 
                    id="image"
                    name="image"
                    value={currentProject.image}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                <div className="grid gap-2">
                  <label htmlFor="category">Category</label>
                  <select 
                    id="category"
                    name="category"
                    value={currentProject.category}
                    onChange={handleInputChange}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    required
                  >
                    <option value="frontend">Frontend</option>
                    <option value="backend">Backend</option>
                    <option value="fullstack">Fullstack</option>
                  </select>
                </div>
                
                <div className="grid gap-2">
                  <label htmlFor="tags">Tags (comma separated)</label>
                  <Input 
                    id="tags"
                    name="tags"
                    value={currentProject.tags.join(', ')}
                    onChange={handleTagsChange}
                  />
                </div>
                
                <div className="grid gap-2">
                  <label htmlFor="githubUrl">GitHub URL</label>
                  <Input 
                    id="githubUrl"
                    name="githubUrl"
                    value={currentProject.githubUrl}
                    onChange={handleInputChange}
                  />
                </div>
                
                <div className="grid gap-2">
                  <label htmlFor="liveUrl">Live URL</label>
                  <Input 
                    id="liveUrl"
                    name="liveUrl"
                    value={currentProject.liveUrl}
                    onChange={handleInputChange}
                  />
                </div>
              </div>
              
              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setFormOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit">
                  {isEditing ? 'Update Project' : 'Add Project'}
                </Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ProjectsDashboard;
