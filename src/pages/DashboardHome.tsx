
import React, { useState } from 'react';
import { Navigate, Link } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PanelLeft } from "lucide-react";
import { useAuth } from '@/hooks/useAuth';
import LoginForm from '@/components/dashboard/LoginForm';
import ImageUpload from '@/components/dashboard/ImageUpload';
import ProjectsDashboard from '@/components/dashboard/ProjectsDashboard';
import ReviewsDashboard from '@/components/dashboard/ReviewsDashboard';
import ServicesDashboard from '@/components/dashboard/ServicesDashboard';
import ProfileDashboard from '@/components/dashboard/ProfileDashboard';

const DashboardHome = () => {
  const { user, isLoading, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [profileImage, setProfileImage] = useState<string | undefined>(undefined);

  if (isLoading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-portfolio-blue text-white flex items-center justify-center p-4">
        <LoginForm />
      </div>
    );
  }

  // Only admins should access the dashboard
  if (!user.isAdmin) {
    return <Navigate to="/" replace />;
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
              <Link to="/" className="block px-4 py-2 rounded hover:bg-gray-800 transition-colors">
                View Portfolio
              </Link>
              <button 
                className="block w-full text-left px-4 py-2 rounded hover:bg-gray-800 transition-colors"
                onClick={logout}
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
            <Tabs defaultValue="profile" className="w-full">
              <TabsList className="grid grid-cols-4 mb-8">
                <TabsTrigger value="profile">Profile</TabsTrigger>
                <TabsTrigger value="projects">Projects</TabsTrigger>
                <TabsTrigger value="services">Services</TabsTrigger>
                <TabsTrigger value="reviews">Reviews</TabsTrigger>
              </TabsList>
              <TabsContent value="profile">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h2 className="text-xl font-bold mb-4">Profile Image</h2>
                    <ImageUpload 
                      onImageSelect={(url) => setProfileImage(url)}
                      currentImage={profileImage}
                    />
                  </div>
                  <div>
                    <ProfileDashboard />
                  </div>
                </div>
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

export default DashboardHome;
