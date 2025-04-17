
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";

interface ImageUploadProps {
  onImageSelect: (imageUrl: string) => void;
  currentImage?: string;
}

const ImageUpload = ({ onImageSelect, currentImage }: ImageUploadProps) => {
  const [imageUrl, setImageUrl] = useState(currentImage || '');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(currentImage || null);
  const { toast } = useToast();

  const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setImageUrl(e.target.value);
  };

  const handleUrlSubmit = () => {
    if (imageUrl) {
      setPreviewUrl(imageUrl);
      onImageSelect(imageUrl);
      toast({
        title: "Image URL set",
        description: "The image URL has been successfully set.",
      });
    } else {
      toast({
        title: "URL required",
        description: "Please enter a valid image URL.",
        variant: "destructive",
      });
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      const fileUrl = URL.createObjectURL(file);
      setPreviewUrl(fileUrl);
    }
  };

  const handleFileUpload = () => {
    if (selectedFile) {
      // In a real app, you would upload to a server/storage here
      // For this demo, we'll just use the object URL
      if (previewUrl) {
        onImageSelect(previewUrl);
        toast({
          title: "Image uploaded",
          description: "The image has been successfully uploaded.",
        });
      }
    } else {
      toast({
        title: "File required",
        description: "Please select an image file to upload.",
        variant: "destructive",
      });
    }
  };

  return (
    <Card>
      <CardContent className="p-6">
        <Tabs defaultValue="url" className="w-full">
          <TabsList className="grid grid-cols-2 mb-4">
            <TabsTrigger value="url">Image URL</TabsTrigger>
            <TabsTrigger value="upload">File Upload</TabsTrigger>
          </TabsList>
          
          <TabsContent value="url" className="space-y-4">
            <Input
              placeholder="Enter image URL"
              value={imageUrl}
              onChange={handleUrlChange}
            />
            <Button onClick={handleUrlSubmit} className="w-full">Set Image URL</Button>
          </TabsContent>
          
          <TabsContent value="upload" className="space-y-4">
            <Input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
            />
            <Button onClick={handleFileUpload} className="w-full">Upload Image</Button>
          </TabsContent>
        </Tabs>

        {previewUrl && (
          <div className="mt-6">
            <p className="text-sm font-medium mb-2">Preview:</p>
            <div className="border border-gray-200 rounded-md overflow-hidden">
              <img 
                src={previewUrl} 
                alt="Preview" 
                className="w-full h-auto max-h-64 object-contain"
              />
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ImageUpload;
