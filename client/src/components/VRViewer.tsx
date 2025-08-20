import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { type Village, type AiStory } from "@shared/schema";
import { 
  RotateCcw, 
  RotateCw, 
  ZoomIn, 
  ZoomOut, 
  Volume2, 
  VolumeX, 
  Maximize,
  Sparkles,
  BookOpen,
  Users,
  Camera,
  X
} from "lucide-react";

interface VRViewerProps {
  village: Village;
  onClose: () => void;
}

export default function VRViewer({ village, onClose }: VRViewerProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [rotation, setRotation] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [isGeneratingStory, setIsGeneratingStory] = useState(false);
  const [currentStory, setCurrentStory] = useState<AiStory | null>(null);
  const [showStoryPanel, setShowStoryPanel] = useState(false);
  const { toast } = useToast();

  // Mock 360 images - in production these would come from village.vrImages
  const vrImages = village.vrImages?.length > 0 ? village.vrImages : [
    village.imageUrl, // Fallback to main village image
    "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080",
    "https://images.unsplash.com/photo-1531722569936-825d3dd91b15?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080",
  ];

  const generateAIStory = async () => {
    setIsGeneratingStory(true);
    try {
      const response = await apiRequest("POST", `/api/villages/${village.id}/story`, {
        interests: ['culture', 'traditions', 'crafts'],
        emotions: ['curious', 'engaged']
      });
      const story = await response.json();
      setCurrentStory(story);
      setShowStoryPanel(true);
      toast({
        title: "Story Generated",
        description: "AI has created a personalized story about this village!",
      });
    } catch (error) {
      console.error("Error generating story:", error);
      toast({
        title: "Story Generation Failed",
        description: "Unable to generate story. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsGeneratingStory(false);
    }
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % vrImages.length);
    setRotation(0);
    setZoom(1);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + vrImages.length) % vrImages.length);
    setRotation(0);
    setZoom(1);
  };

  const handleRotate = (direction: 'left' | 'right') => {
    const increment = direction === 'left' ? -15 : 15;
    setRotation(prev => prev + increment);
  };

  const handleZoom = (direction: 'in' | 'out') => {
    const increment = direction === 'in' ? 0.1 : -0.1;
    setZoom(prev => Math.max(0.5, Math.min(3, prev + increment)));
  };

  useEffect(() => {
    // Auto-rotate for immersive experience
    const interval = setInterval(() => {
      setRotation(prev => prev + 0.5);
    }, 100);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-full bg-black rounded-lg overflow-hidden">
      {/* Main VR Display */}
      <div className="relative w-full h-full">
        <div 
          className="w-full h-full bg-cover bg-center transition-all duration-300 ease-in-out"
          style={{ 
            backgroundImage: `url(${vrImages[currentImageIndex]})`,
            transform: `rotate(${rotation}deg) scale(${zoom})`,
            transformOrigin: 'center center'
          }}
        >
          {/* VR Overlay Elements */}
          <div className="absolute inset-0 bg-black bg-opacity-20" />
          
          {/* Hotspots */}
          <div className="absolute top-1/4 left-1/3 transform -translate-x-1/2 -translate-y-1/2">
            <Button
              size="sm"
              className="bg-white/20 backdrop-blur-sm border-2 border-white/50 text-white hover:bg-white/30 animate-pulse"
              onClick={() => toast({ title: "Interactive Point", description: "Discover the village pottery workshop" })}
            >
              <Camera className="w-4 h-4 mr-1" />
              Pottery Workshop
            </Button>
          </div>
          
          <div className="absolute top-2/3 right-1/4 transform translate-x-1/2 -translate-y-1/2">
            <Button
              size="sm"
              className="bg-white/20 backdrop-blur-sm border-2 border-white/50 text-white hover:bg-white/30 animate-pulse"
              onClick={() => toast({ title: "Interactive Point", description: "Meet the local artisans" })}
            >
              <Users className="w-4 h-4 mr-1" />
              Meet Artisans
            </Button>
          </div>
        </div>
      </div>

      {/* Top Controls */}
      <div className="absolute top-4 left-4 right-4 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <Badge className="bg-terracotta hover:bg-terracotta text-white">
            360° Experience
          </Badge>
          <Badge variant="secondary" className="bg-white/20 backdrop-blur-sm text-white border-white/30">
            {currentImageIndex + 1} / {vrImages.length}
          </Badge>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button
            size="sm"
            variant="secondary"
            className="bg-white/20 backdrop-blur-sm border-white/30 text-white hover:bg-white/30"
            onClick={() => setIsMuted(!isMuted)}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </Button>
          
          <Button
            size="sm"
            variant="secondary"
            className="bg-white/20 backdrop-blur-sm border-white/30 text-white hover:bg-white/30"
          >
            <Maximize className="w-4 h-4" />
          </Button>
          
          <Button
            size="sm"
            variant="secondary"
            className="bg-white/20 backdrop-blur-sm border-white/30 text-white hover:bg-white/30"
            onClick={onClose}
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Bottom Controls */}
      <div className="absolute bottom-4 left-4 right-4">
        <div className="bg-black/50 backdrop-blur-sm rounded-lg p-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-white font-poppins font-semibold text-lg">{village.name}</h3>
              <p className="text-gray-300 text-sm">{village.country} • {village.category}</p>
            </div>
            
            <Button
              onClick={generateAIStory}
              disabled={isGeneratingStory}
              className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white"
            >
              {isGeneratingStory ? (
                <>
                  <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 mr-2" />
                  Generate AI Story
                </>
              )}
            </Button>
          </div>
          
          <div className="flex items-center justify-between">
            {/* Navigation Controls */}
            <div className="flex items-center space-x-2">
              <Button
                size="sm"
                variant="secondary"
                className="bg-white/20 backdrop-blur-sm text-white border-white/30"
                onClick={prevImage}
              >
                ← Previous View
              </Button>
              <Button
                size="sm"
                variant="secondary"
                className="bg-white/20 backdrop-blur-sm text-white border-white/30"
                onClick={nextImage}
              >
                Next View →
              </Button>
            </div>
            
            {/* VR Controls */}
            <div className="flex items-center space-x-2">
              <Button
                size="sm"
                variant="secondary"
                className="bg-white/20 backdrop-blur-sm text-white border-white/30"
                onClick={() => handleRotate('left')}
              >
                <RotateCcw className="w-4 h-4" />
              </Button>
              <Button
                size="sm"
                variant="secondary"
                className="bg-white/20 backdrop-blur-sm text-white border-white/30"
                onClick={() => handleRotate('right')}
              >
                <RotateCw className="w-4 h-4" />
              </Button>
              <Button
                size="sm"
                variant="secondary"
                className="bg-white/20 backdrop-blur-sm text-white border-white/30"
                onClick={() => handleZoom('out')}
              >
                <ZoomOut className="w-4 h-4" />
              </Button>
              <Button
                size="sm"
                variant="secondary"
                className="bg-white/20 backdrop-blur-sm text-white border-white/30"
                onClick={() => handleZoom('in')}
              >
                <ZoomIn className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* AI Story Panel */}
      {showStoryPanel && currentStory && (
        <div className="absolute top-4 right-4 w-80 max-h-96 overflow-hidden">
          <Card className="bg-white/95 backdrop-blur-sm shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <BookOpen className="w-5 h-5 text-terracotta" />
                  <h4 className="font-semibold text-gray-900">AI Story</h4>
                </div>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => setShowStoryPanel(false)}
                  className="h-8 w-8 p-0"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
              
              <div className="space-y-3">
                <h5 className="font-semibold text-lg text-gray-900">{currentStory.title}</h5>
                <div className="max-h-48 overflow-y-auto">
                  <p className="text-gray-700 text-sm leading-relaxed">
                    {currentStory.content}
                  </p>
                </div>
                <Badge variant="secondary" className="text-xs">
                  {currentStory.category}
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Experience Instructions */}
      <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2">
        <div className="bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 text-white text-sm animate-bounce">
          Click hotspots to explore • Use controls to navigate
        </div>
      </div>
    </div>
  );
}
