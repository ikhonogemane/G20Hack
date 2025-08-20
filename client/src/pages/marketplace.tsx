import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Navigation from "@/components/Navigation";
import EntrepreneurCard from "@/components/EntrepreneurCard";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { type Product, type Entrepreneur } from "@shared/schema";

const categories = [
  { id: 'all', label: 'All Products' },
  { id: 'handcrafts', label: 'Handcrafts' },
  { id: 'food', label: 'Food & Spices' },
  { id: 'textiles', label: 'Textiles' },
  { id: 'experiences', label: 'Experiences' },
  { id: 'art', label: 'Art & Decor' },
];

export default function Marketplace() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const { data: products, isLoading: productsLoading } = useQuery<Product[]>({
    queryKey: ['/api/products', selectedCategory],
    queryFn: async () => {
      const params = selectedCategory && selectedCategory !== 'all' 
        ? `?category=${selectedCategory}` 
        : '';
      const response = await fetch(`/api/products${params}`);
      if (!response.ok) {
        throw new Error('Failed to fetch products');
      }
      return response.json();
    },
  });

  const { data: entrepreneurs, isLoading: entrepreneursLoading } = useQuery<Entrepreneur[]>({
    queryKey: ['/api/entrepreneurs'],
  });

  const isLoading = productsLoading || entrepreneursLoading;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="font-poppins font-bold text-4xl md:text-5xl text-gray-900 mb-6">
            Global <span className="text-terracotta">Marketplace</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Connect directly with rural entrepreneurs and artisans. Purchase authentic products and experiences while supporting sustainable community development
          </p>
        </div>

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

        {/* Products Grid */}
        {isLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-lg">
                <Skeleton className="h-48 w-full" />
                <div className="p-6">
                  <div className="flex items-center space-x-3 mb-3">
                    <Skeleton className="w-10 h-10 rounded-full" />
                    <div>
                      <Skeleton className="h-4 w-20 mb-1" />
                      <Skeleton className="h-3 w-16" />
                    </div>
                  </div>
                  <Skeleton className="h-5 w-3/4 mb-2" />
                  <Skeleton className="h-4 w-full mb-4" />
                  <div className="flex items-center justify-between">
                    <Skeleton className="h-6 w-12" />
                    <Skeleton className="h-8 w-20" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : products?.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-gray-400 mb-4">
              <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No products available</h3>
            <p className="text-gray-600">Check back soon for new products from our entrepreneurs</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {products?.map((product) => {
              const entrepreneur = entrepreneurs?.find(e => e.id === product.entrepreneurId);
              return (
                <EntrepreneurCard
                  key={product.id}
                  product={product}
                  entrepreneur={entrepreneur}
                />
              );
            })}
          </div>
        )}

        {/* Featured Entrepreneur Spotlight */}
        {entrepreneurs && entrepreneurs.length > 0 && (
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <div className="flex items-center space-x-2 mb-4">
                  <span className="px-3 py-1 bg-amber text-gray-900 text-sm rounded-full font-medium">Featured Entrepreneur</span>
                  <svg className="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                </div>
                <h3 className="font-poppins font-bold text-3xl text-gray-900 mb-4">
                  {entrepreneurs[0].name}
                </h3>
                <p className="text-lg text-gray-600 mb-6">
                  {entrepreneurs[0].biography || "A dedicated artisan preserving traditional crafts while building a sustainable business for their community."}
                </p>
                
                <div className="space-y-4 mb-6">
                  <div className="flex items-center space-x-3">
                    <svg className="w-5 h-5 text-terracotta" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                    </svg>
                    <span className="text-gray-700">{entrepreneurs[0].location}</span>
                  </div>
                  {entrepreneurs[0].monthlyIncome && (
                    <div className="flex items-center space-x-3">
                      <svg className="w-5 h-5 text-terracotta" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"/>
                      </svg>
                      <span className="text-gray-700">${entrepreneurs[0].monthlyIncome} monthly income generated</span>
                    </div>
                  )}
                  {entrepreneurs[0].familiesSupported && (
                    <div className="flex items-center space-x-3">
                      <svg className="w-5 h-5 text-terracotta" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
                      </svg>
                      <span className="text-gray-700">{entrepreneurs[0].familiesSupported} families supported</span>
                    </div>
                  )}
                </div>
                
                <div className="flex space-x-4">
                  <Button className="bg-terracotta hover:bg-terracotta/90">
                    View Products
                  </Button>
                  <Button variant="outline" className="border-terracotta text-terracotta hover:bg-terracotta hover:text-white">
                    Watch Story
                  </Button>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                {entrepreneurs[0].profileImageUrl && (
                  <img 
                    src={entrepreneurs[0].profileImageUrl} 
                    alt={entrepreneurs[0].name}
                    className="rounded-xl shadow-lg w-full h-48 object-cover col-span-2"
                  />
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
