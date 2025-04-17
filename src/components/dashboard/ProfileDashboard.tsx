
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";

interface Profile {
  name: string;
  title: string;
  profileImage: string;
  bio: string;
  cvLink: string;
  tagline: string;
}

const ProfileDashboard = () => {
  const [profile, setProfile] = useState<Profile>({
    name: "Kelvin Walanda",
    title: "FULLSTACK DEVELOPER",
    profileImage: "/lovable-uploads/a75ad7e3-c6b1-4606-90ad-521ef6af0db8.png",
    bio: "I craft responsive websites and web applications that deliver exceptional user experiences. Specializing in both frontend and backend development to create complete, scalable solutions.",
    cvLink: "#",
    tagline: "Building extraordinary web experiences"
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setProfile({
      ...profile,
      [name]: value
    });
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    
    // In a real app, this would save to a database
    toast({
      title: "Profile updated",
      description: "Your profile has been updated successfully",
    });
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Edit Profile</h2>
      
      <form onSubmit={handleSaveProfile} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className="block mb-2" htmlFor="name">Full Name</label>
              <Input 
                id="name"
                name="name"
                value={profile.name}
                onChange={handleInputChange}
                required
              />
            </div>
            
            <div>
              <label className="block mb-2" htmlFor="title">Professional Title</label>
              <Input 
                id="title"
                name="title"
                value={profile.title}
                onChange={handleInputChange}
                required
              />
            </div>
            
            <div>
              <label className="block mb-2" htmlFor="tagline">Tagline</label>
              <Input 
                id="tagline"
                name="tagline"
                value={profile.tagline}
                onChange={handleInputChange}
                required
              />
            </div>
            
            <div>
              <label className="block mb-2" htmlFor="cvLink">CV Link</label>
              <Input 
                id="cvLink"
                name="cvLink"
                value={profile.cvLink}
                onChange={handleInputChange}
                required
              />
            </div>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block mb-2" htmlFor="profileImage">Profile Image URL</label>
              <Input 
                id="profileImage"
                name="profileImage"
                value={profile.profileImage}
                onChange={handleInputChange}
                required
              />
              
              <div className="mt-4 flex justify-center">
                <img 
                  src={profile.profileImage} 
                  alt="Profile Preview" 
                  className="w-32 h-32 rounded-full object-cover border-2 border-portfolio-purple"
                />
              </div>
            </div>
            
            <div>
              <label className="block mb-2" htmlFor="bio">Bio</label>
              <Textarea 
                id="bio"
                name="bio"
                value={profile.bio}
                onChange={handleInputChange}
                rows={5}
                required
              />
            </div>
          </div>
        </div>
        
        <div className="flex justify-end">
          <Button type="submit">
            Save Changes
          </Button>
        </div>
      </form>
    </div>
  );
};

export default ProfileDashboard;
