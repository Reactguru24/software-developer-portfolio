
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
import { PlusCircle, Pencil, Trash2, Star } from "lucide-react";

interface Review {
  id: number;
  name: string;
  role: string;
  avatar: string;
  content: string;
  rating: number;
  company?: string;
}

// This would come from your database in a real application
const initialReviews: Review[] = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Marketing Director",
    company: "TechGrowth Ltd",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    content: "Kelvin created an outstanding website for our company that perfectly captures our brand identity. His technical expertise combined with an eye for design resulted in a site that not only looks great but performs exceptionally well.",
    rating: 5
  },
  {
    id: 2,
    name: "Michael Rodriguez",
    role: "Startup Founder",
    company: "InnovateLabs",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    content: "Working with Kelvin was a game-changer for our startup. He developed our web application from scratch and delivered a product that exceeded our expectations. His attention to detail and problem-solving skills are impressive.",
    rating: 5
  },
];

const ReviewsDashboard = () => {
  const [reviews, setReviews] = useState<Review[]>(initialReviews);
  const [currentReview, setCurrentReview] = useState<Review | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  
  const blankReview: Review = {
    id: 0,
    name: "",
    role: "",
    avatar: "",
    content: "",
    rating: 5,
    company: ""
  };

  const handleAddReview = () => {
    setCurrentReview(blankReview);
    setIsEditing(false);
    setFormOpen(true);
  };

  const handleEditReview = (review: Review) => {
    setCurrentReview(review);
    setIsEditing(true);
    setFormOpen(true);
  };

  const handleDeleteReview = (id: number) => {
    if (window.confirm('Are you sure you want to delete this review?')) {
      setReviews(reviews.filter(review => review.id !== id));
      toast({
        title: "Review deleted",
        description: "Review has been deleted successfully",
      });
    }
  };

  const handleSaveReview = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!currentReview) return;

    if (isEditing) {
      // Update existing review
      setReviews(reviews.map(review => 
        review.id === currentReview.id ? currentReview : review
      ));
      toast({
        title: "Review updated",
        description: "Review has been updated successfully",
      });
    } else {
      // Add new review
      const newReview = {
        ...currentReview,
        id: Date.now(),
      };
      setReviews([...reviews, newReview]);
      toast({
        title: "Review added",
        description: "Review has been added successfully",
      });
    }
    
    setFormOpen(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    if (!currentReview) return;
    
    const { name, value } = e.target;
    
    if (name === "rating") {
      setCurrentReview({
        ...currentReview,
        rating: parseInt(value)
      });
    } else {
      setCurrentReview({
        ...currentReview,
        [name]: value
      });
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Manage Reviews</h2>
        <Button onClick={handleAddReview}>
          <PlusCircle className="h-4 w-4 mr-2" />
          Add Review
        </Button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reviews.map(review => (
          <div key={review.id} className="bg-secondary p-6 rounded-lg border border-gray-700">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-start space-x-4">
                <img 
                  src={review.avatar} 
                  alt={review.name} 
                  className="w-12 h-12 rounded-full"
                />
                <div>
                  <h3 className="font-bold">{review.name}</h3>
                  <p className="text-gray-400 text-sm">{review.role}{review.company ? `, ${review.company}` : ''}</p>
                  <div className="flex mt-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${i < review.rating ? 'text-yellow-500 fill-yellow-500' : 'text-gray-500'}`}
                      />
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex space-x-2">
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={() => handleEditReview(review)}
                >
                  <Pencil className="h-4 w-4" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="text-red-500 hover:text-red-400" 
                  onClick={() => handleDeleteReview(review.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
            
            <p className="text-gray-300 italic">"{review.content}"</p>
          </div>
        ))}
      </div>
      
      {/* Review Form Dialog */}
      <Dialog open={formOpen} onOpenChange={setFormOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>{isEditing ? 'Edit Review' : 'Add New Review'}</DialogTitle>
          </DialogHeader>
          
          {currentReview && (
            <form onSubmit={handleSaveReview}>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <label htmlFor="name">Name</label>
                  <Input 
                    id="name"
                    name="name"
                    value={currentReview.name}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                <div className="grid gap-2">
                  <label htmlFor="role">Role</label>
                  <Input 
                    id="role"
                    name="role"
                    value={currentReview.role}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                <div className="grid gap-2">
                  <label htmlFor="company">Company (Optional)</label>
                  <Input 
                    id="company"
                    name="company"
                    value={currentReview.company || ""}
                    onChange={handleInputChange}
                  />
                </div>
                
                <div className="grid gap-2">
                  <label htmlFor="avatar">Avatar URL</label>
                  <Input 
                    id="avatar"
                    name="avatar"
                    value={currentReview.avatar}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                <div className="grid gap-2">
                  <label htmlFor="content">Review Content</label>
                  <Textarea 
                    id="content"
                    name="content"
                    value={currentReview.content}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                <div className="grid gap-2">
                  <label htmlFor="rating">Rating (1-5)</label>
                  <select 
                    id="rating"
                    name="rating"
                    value={currentReview.rating}
                    onChange={handleInputChange}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    required
                  >
                    <option value="1">1 Star</option>
                    <option value="2">2 Stars</option>
                    <option value="3">3 Stars</option>
                    <option value="4">4 Stars</option>
                    <option value="5">5 Stars</option>
                  </select>
                </div>
              </div>
              
              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setFormOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit">
                  {isEditing ? 'Update Review' : 'Add Review'}
                </Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ReviewsDashboard;
