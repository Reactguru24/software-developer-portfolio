
import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PanelLeft } from "lucide-react";
import ProjectsDashboard from '@/components/dashboard/ProjectsDashboard';
import ReviewsDashboard from '@/components/dashboard/ReviewsDashboard';
import ServicesDashboard from '@/components/dashboard/ServicesDashboard';
import ProfileDashboard from '@/components/dashboard/ProfileDashboard';

const Dashboard = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(true); // In a real app, this would come from auth context
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Redirect if not authenticated
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="min-h-screen bg-portfolio-blue text-white">
      <div className="flex">
        {/* Sidebar */}
        <div 
          className={`bg-gray-900 min-h-screen transition-all duration-300 ${
            sidebarOpen ? 'w-64' : 'w-0 -ml-64'
          }`}
        >
          <div className="p-4">
            <div className="flex items-center justify-center mb-8 mt-6">
              <h1 className="text-xl font-bold">Portfolio Dashboard</h1>
            </div>
            <div className="space-y-2">
              <a href="/" className="block px-4 py-2 rounded hover:bg-gray-800 transition-colors">
                View Portfolio
              </a>
              <button 
                className="block w-full text-left px-4 py-2 rounded hover:bg-gray-800 transition-colors"
                onClick={() => setIsAuthenticated(false)}
              >
                Logout
              </button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1">
          <div className="p-4 border-b border-gray-800 flex items-center">
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="mr-2"
            >
              <PanelLeft className="h-5 w-5" />
              <span className="sr-only">Toggle Sidebar</span>
            </Button>
            <h1 className="text-xl font-bold">Dashboard</h1>
          </div>

          <div className="p-6">
            <Tabs defaultValue="projects" className="w-full">
              <TabsList className="grid grid-cols-4 mb-8">
                <TabsTrigger value="profile">Profile</TabsTrigger>
                <TabsTrigger value="projects">Projects</TabsTrigger>
                <TabsTrigger value="services">Services</TabsTrigger>
                <TabsTrigger value="reviews">Reviews</TabsTrigger>
              </TabsList>
              <TabsContent value="profile">
                <ProfileDashboard />
              </TabsContent>
              <TabsContent value="projects">
                <ProjectsDashboard />
              </TabsContent>
              <TabsContent value="services">
                <ServicesDashboard />
              </TabsContent>
              <TabsContent value="reviews">
                <ReviewsDashboard />
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
