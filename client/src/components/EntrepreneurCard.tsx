import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { type Product, type Entrepreneur } from "@shared/schema";
import { Heart, ShoppingCart, Calendar } from "lucide-react";
import { Link } from "wouter";

interface EntrepreneurCardProps {
  product: Product;
  entrepreneur?: Entrepreneur;
}

export default function EntrepreneurCard({ product, entrepreneur }: EntrepreneurCardProps) {
  const handleAddToCart = () => {
    // In a real app, this would add to cart and navigate to checkout
    window.location.href = `/checkout?productId=${product.id}`;
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'handcrafts': return 'bg-green-500';
      case 'food': return 'bg-orange-500';
      case 'textiles': return 'bg-blue-500';
      case 'experiences': return 'bg-purple-500';
      case 'art': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <Card className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
      {/* Product Image */}
      <div 
        className="relative h-48 bg-cover bg-center"
        style={{ backgroundImage: `url(${product.imageUrl})` }}
      >
        {/* Category Badge */}
        <div className="absolute top-4 left-4">
          <Badge className={`${getCategoryColor(product.category)} hover:${getCategoryColor(product.category)} text-white text-xs`}>
            {product.isExperience ? 'Experience' : product.category}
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
      </div>
      
      {/* Product Info */}
      <CardContent className="p-6">
        {/* Entrepreneur Info */}
        {entrepreneur && (
          <div className="flex items-center space-x-3 mb-3">
            {entrepreneur.profileImageUrl ? (
              <img 
                src={entrepreneur.profileImageUrl} 
                alt={entrepreneur.name}
                className="w-10 h-10 rounded-full object-cover"
              />
            ) : (
              <div className="w-10 h-10 bg-gradient-to-br from-terracotta to-coral rounded-full flex items-center justify-center">
                <span className="text-white font-medium text-sm">
                  {entrepreneur.name.charAt(0)}
                </span>
              </div>
            )}
            <div>
              <h3 className="font-semibold text-gray-900">{entrepreneur.name}</h3>
              <p className="text-sm text-gray-600">{entrepreneur.location}</p>
            </div>
          </div>
        )}
        
        {/* Product Details */}
        <h4 className="font-semibold text-lg text-gray-900 mb-2">{product.name}</h4>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{product.description}</p>
        
        {/* Tags */}
        {product.tags && product.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-4">
            {product.tags.slice(0, 3).map((tag, index) => (
              <Badge key={index} variant="secondary" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        )}
        
        {/* Price and Action */}
        <div className="flex items-center justify-between">
          <div>
            <span className="font-bold text-lg text-terracotta">
              ${Number(product.price).toFixed(2)}
            </span>
            {product.duration && (
              <div className="flex items-center space-x-1 mt-1">
                <Calendar className="w-3 h-3 text-gray-400" />
                <span className="text-xs text-gray-500">{product.duration} min</span>
              </div>
            )}
          </div>
          
          <Button
            size="sm"
            className="bg-terracotta hover:bg-terracotta/90 text-white"
            onClick={product.isExperience ? () => handleAddToCart() : handleAddToCart}
          >
            {product.isExperience ? (
              <>
                <Calendar className="w-4 h-4 mr-1" />
                Book Now
              </>
            ) : (
              <>
                <ShoppingCart className="w-4 h-4 mr-1" />
                Add to Cart
              </>
            )}
          </Button>
        </div>
        
        {/* Availability */}
        {product.availability !== undefined && product.availability !== null && (
          <div className="mt-2">
            <span className={`text-xs ${
              product.availability > 0 ? 'text-green-600' : 'text-red-600'
            }`}>
              {product.availability > 0 
                ? `${product.availability} available` 
                : 'Out of stock'
              }
            </span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
