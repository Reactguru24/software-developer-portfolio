
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogFooter 
} from "@/components/ui/dialog";
import { toast } from "@/hooks/use-toast";
import { PlusCircle, Pencil, Trash2 } from "lucide-react";

interface Service {
  id: number;
  title: string;
  description: string;
  iconName: string;
}

// This would come from your database in a real application
const initialServices: Service[] = [
  {
    id: 1,
    title: "Web Design",
    description: "Creating beautiful, modern, and user-friendly interfaces that engage visitors and align with your brand identity.",
    iconName: "LayoutIcon"
  },
  {
    id: 2,
    title: "Web Development",
    description: "Building custom websites and web applications with clean, efficient code that are both responsive and fast-loading.",
    iconName: "CodeIcon"
  },
];

const ServicesDashboard = () => {
  const [services, setServices] = useState<Service[]>(initialServices);
  const [currentService, setCurrentService] = useState<Service | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  
  const blankService: Service = {
    id: 0,
    title: "",
    description: "",
    iconName: ""
  };

  const handleAddService = () => {
    setCurrentService(blankService);
    setIsEditing(false);
    setFormOpen(true);
  };

  const handleEditService = (service: Service) => {
    setCurrentService(service);
    setIsEditing(true);
    setFormOpen(true);
  };

  const handleDeleteService = (id: number) => {
    if (window.confirm('Are you sure you want to delete this service?')) {
      setServices(services.filter(service => service.id !== id));
      toast({
        title: "Service deleted",
        description: "Service has been deleted successfully",
      });
    }
  };

  const handleSaveService = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!currentService) return;

    if (isEditing) {
      // Update existing service
      setServices(services.map(service => 
        service.id === currentService.id ? currentService : service
      ));
      toast({
        title: "Service updated",
        description: "Service has been updated successfully",
      });
    } else {
      // Add new service
      const newService = {
        ...currentService,
        id: Date.now(),
      };
      setServices([...services, newService]);
      toast({
        title: "Service added",
        description: "Service has been added successfully",
      });
    }
    
    setFormOpen(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    if (!currentService) return;
    
    const { name, value } = e.target;
    setCurrentService({
      ...currentService,
      [name]: value
    });
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Manage Services</h2>
        <Button onClick={handleAddService}>
          <PlusCircle className="h-4 w-4 mr-2" />
          Add Service
        </Button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {services.map(service => (
          <div key={service.id} className="bg-secondary p-6 rounded-lg border border-gray-700">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-xl font-bold">{service.title}</h3>
              <div className="flex space-x-2">
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={() => handleEditService(service)}
                >
                  <Pencil className="h-4 w-4" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="text-red-500 hover:text-red-400" 
                  onClick={() => handleDeleteService(service.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
            
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-portfolio-purple/10 mb-4">
              <div className="text-portfolio-purple text-xl">{service.iconName.replace('Icon', '')}</div>
            </div>
            
            <p className="text-gray-400">{service.description}</p>
          </div>
        ))}
      </div>
      
      {/* Service Form Dialog */}
      <Dialog open={formOpen} onOpenChange={setFormOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>{isEditing ? 'Edit Service' : 'Add New Service'}</DialogTitle>
          </DialogHeader>
          
          {currentService && (
            <form onSubmit={handleSaveService}>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <label htmlFor="title">Service Title</label>
                  <Input 
                    id="title"
                    name="title"
                    value={currentService.title}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                <div className="grid gap-2">
                  <label htmlFor="description">Description</label>
                  <Textarea 
                    id="description"
                    name="description"
                    value={currentService.description}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                <div className="grid gap-2">
                  <label htmlFor="iconName">Icon Name</label>
                  <select 
                    id="iconName"
                    name="iconName"
                    value={currentService.iconName}
                    onChange={handleInputChange}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    required
                  >
                    <option value="">Select an icon</option>
                    <option value="CodeIcon">Code</option>
                    <option value="LayoutIcon">Layout</option>
                    <option value="DatabaseIcon">Database</option>
                    <option value="MobileIcon">Mobile</option>
                  </select>
                </div>
              </div>
              
              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setFormOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit">
                  {isEditing ? 'Update Service' : 'Add Service'}
                </Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ServicesDashboard;
