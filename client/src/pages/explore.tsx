import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Navigation from "@/components/Navigation";
import VillageCard from "@/components/VillageCard";
import VRViewer from "@/components/VRViewer";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { type Village } from "@shared/schema";
import { Skeleton } from "@/components/ui/skeleton";

const categories = [
  { id: 'all', label: 'All Villages' },
  { id: 'crafts', label: 'Crafts & Arts' },
  { id: 'music', label: 'Music & Dance' },
  { id: 'food', label: 'Food & Culture' },
  { id: 'rituals', label: 'Rituals & Festivals' },
];

export default function Explore() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedVillage, setSelectedVillage] = useState<Village | null>(null);
  const [showVR, setShowVR] = useState(false);

  const { data: villages, isLoading, error } = useQuery<Village[]>({
    queryKey: ['/api/villages', selectedCategory],
    queryFn: async () => {
      const params = selectedCategory && selectedCategory !== 'all' 
        ? `?category=${selectedCategory}` 
        : '';
      const response = await fetch(`/api/villages${params}`);
      if (!response.ok) {
        throw new Error('Failed to fetch villages');
      }
      return response.json();
    },
    enabled: true,
  });

  const openVRExperience = (village: Village) => {
    setSelectedVillage(village);
    setShowVR(true);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="font-poppins font-bold text-4xl md:text-5xl text-gray-900 mb-6">
            Explore <span className="text-terracotta">Virtual Villages</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Step into authentic rural communities through immersive 360° experiences and discover their unique stories, traditions, and crafts
          </p>
          
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                className={`px-6 py-3 rounded-full font-medium transition-colors ${
                  selectedCategory === category.id
                    ? 'bg-terracotta hover:bg-terracotta/90 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
                onClick={() => setSelectedCategory(category.id)}
              >
                {category.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Villages Grid */}
        {isLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-lg">
                <Skeleton className="h-64 w-full" />
                <div className="p-6">
                  <Skeleton className="h-6 w-3/4 mb-2" />
                  <Skeleton className="h-4 w-full mb-4" />
                  <div className="flex items-center justify-between">
                    <Skeleton className="h-4 w-1/3" />
                    <Skeleton className="h-4 w-1/4" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="text-center py-16">
            <div className="text-red-500 mb-4">
              <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Unable to load villages</h3>
            <p className="text-gray-600 mb-4">Please check your connection and try again</p>
            <Button onClick={() => window.location.reload()}>Retry</Button>
          </div>
        ) : villages?.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-gray-400 mb-4">
              <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No villages found</h3>
            <p className="text-gray-600">Try selecting a different category or check back later</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {villages?.map((village) => (
              <VillageCard
                key={village.id}
                village={village}
                onStartVR={() => openVRExperience(village)}
              />
            ))}
          </div>
        )}
      </div>

      {/* VR Experience Modal */}
      <Dialog open={showVR} onOpenChange={setShowVR}>
        <DialogContent className="max-w-4xl h-[80vh]">
          <DialogHeader>
            <DialogTitle className="text-2xl font-poppins">
              {selectedVillage?.name}, {selectedVillage?.country}
            </DialogTitle>
          </DialogHeader>
          {selectedVillage && (
            <VRViewer 
              village={selectedVillage} 
              onClose={() => setShowVR(false)}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
