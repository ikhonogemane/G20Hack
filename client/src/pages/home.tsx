import { useAuth } from "@/hooks/useAuth";
import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import { Globe, Users, Star, TrendingUp } from "lucide-react";

export default function Home() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24">
        {/* Welcome Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-6">
            {user?.profileImageUrl && (
              <img 
                src={user.profileImageUrl} 
                alt="Profile" 
                className="w-16 h-16 rounded-full object-cover mr-4"
              />
            )}
            <div>
              <h1 className="font-poppins font-bold text-4xl text-gray-900">
                Welcome back, {user?.firstName || "Explorer"}!
              </h1>
              <p className="text-xl text-gray-600 mt-2">
                Continue your journey through rural communities
              </p>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-4 gap-6 mb-16">
          <Link href="/explore">
            <Card className="group hover:shadow-lg transition-all duration-300 cursor-pointer">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-gradient-to-br from-forest to-deep-blue rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Globe className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Explore Villages</h3>
                <p className="text-sm text-gray-600">Discover new communities</p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/marketplace">
            <Card className="group hover:shadow-lg transition-all duration-300 cursor-pointer">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-gradient-to-br from-terracotta to-coral rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Marketplace</h3>
                <p className="text-sm text-gray-600">Support entrepreneurs</p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/skills">
            <Card className="group hover:shadow-lg transition-all duration-300 cursor-pointer">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-gradient-to-br from-sage to-green-500 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Star className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Learn Skills</h3>
                <p className="text-sm text-gray-600">Digital training</p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/impact">
            <Card className="group hover:shadow-lg transition-all duration-300 cursor-pointer">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Our Impact</h3>
                <p className="text-sm text-gray-600">See the difference</p>
              </CardContent>
            </Card>
          </Link>
        </div>

        {/* Featured Content */}
        <div className="grid lg:grid-cols-2 gap-8">
          <Card>
            <CardContent className="p-8">
              <h3 className="font-poppins font-bold text-2xl text-gray-900 mb-4">
                Recently Visited Villages
              </h3>
              <p className="text-gray-600 mb-6">
                Your virtual travel history and saved experiences
              </p>
              <Link href="/explore">
                <Button className="bg-terracotta hover:bg-terracotta/90">
                  View All Villages
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-8">
              <h3 className="font-poppins font-bold text-2xl text-gray-900 mb-4">
                Support Impact
              </h3>
              <p className="text-gray-600 mb-6">
                Track how your purchases and interactions support rural communities
              </p>
              <Link href="/impact">
                <Button className="bg-forest hover:bg-forest/90">
                  View Impact Dashboard
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
