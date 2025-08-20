import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { type Village } from "@shared/schema";
import { Play, Heart, Star, Eye, Clock } from "lucide-react";

interface VillageCardProps {
  village: Village;
  onStartVR: () => void;
}

export default function VillageCard({ village, onStartVR }: VillageCardProps) {
  return (
    <Card className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
      {/* Village Image */}
      <div 
        className="relative h-64 bg-cover bg-center"
        style={{ backgroundImage: `url(${village.imageUrl})` }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-10 transition-all" />
        
        {/* Category Badge */}
        <div className="absolute top-4 left-4">
          <Badge className="bg-terracotta hover:bg-terracotta text-white">
            {village.category}
          </Badge>
        </div>
        
        {/* Favorite Button */}
        <div className="absolute top-4 right-4">
          <Button
            size="sm"
            variant="secondary"
            className="p-2 bg-white/80 hover:bg-white transition-all rounded-full"
          >
            <Heart className="w-4 h-4 text-red-500" />
          </Button>
        </div>
        
        {/* VR Button */}
        <Button
          size="sm"
          className="absolute bottom-4 left-4 bg-white/90 hover:bg-white text-gray-900 font-medium"
          onClick={onStartVR}
        >
          <Play className="w-4 h-4 mr-2" />
          Start 360° Tour
        </Button>
      </div>
      
      {/* Village Info */}
      <CardContent className="p-6">
        <h3 className="font-poppins font-semibold text-xl text-gray-900 mb-2">
          {village.name}
        </h3>
        <p className="text-gray-600 mb-4 line-clamp-3">
          {village.description}
        </p>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <Star className="w-4 h-4 text-amber-400 fill-current" />
              <span className="text-sm text-gray-600">
                {village.rating ? Number(village.rating).toFixed(1) : '4.9'}
              </span>
            </div>
            <span className="text-sm text-gray-500">•</span>
            <div className="flex items-center space-x-1">
              <Eye className="w-4 h-4 text-gray-400" />
              <span className="text-sm text-gray-600">
                {village.visitCount || 0} visits
              </span>
            </div>
          </div>
          
          <div className="flex items-center space-x-1">
            <Clock className="w-4 h-4 text-terracotta" />
            <span className="text-sm font-medium text-terracotta">
              {village.experienceDuration} min experience
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
