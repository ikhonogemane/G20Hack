import { useQuery } from "@tanstack/react-query";
import Navigation from "@/components/Navigation";
import ImpactChart from "@/components/ImpactChart";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Globe, Users, DollarSign, Briefcase, TrendingUp, MapPin } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

interface ImpactMetrics {
  villageCount: number;
  entrepreneurCount: number;
  totalRevenue: number;
  jobsCreated: number;
}

export default function Impact() {
  const { data: metrics, isLoading, error } = useQuery<ImpactMetrics>({
    queryKey: ['/api/impact/metrics'],
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="font-poppins font-bold text-4xl md:text-5xl text-gray-900 mb-6">
            Our <span className="text-terracotta">Impact</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Real metrics showing how Roots to Realities is transforming rural communities through digital empowerment and sustainable tourism
          </p>
        </div>
        
        {/* Key Metrics Grid */}
        {isLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {[...Array(4)].map((_, i) => (
              <Card key={i} className="shadow-lg">
                <CardContent className="p-8 text-center">
                  <Skeleton className="w-16 h-16 rounded-2xl mx-auto mb-4" />
                  <Skeleton className="h-8 w-16 mx-auto mb-2" />
                  <Skeleton className="h-5 w-24 mx-auto mb-2" />
                  <Skeleton className="h-4 w-20 mx-auto" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : error ? (
          <div className="text-center py-16">
            <div className="text-red-500 mb-4">
              <TrendingUp className="w-16 h-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Unable to load impact metrics</h3>
            <p className="text-gray-600">Please try again later</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Globe className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-poppins font-bold text-3xl text-gray-900 mb-2">{metrics?.villageCount || 0}</h3>
                <p className="text-gray-600 font-medium">Villages Connected</p>
                <p className="text-sm text-green-600 mt-2">+12 this month</p>
              </CardContent>
            </Card>
            
            <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-terracotta to-coral rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-poppins font-bold text-3xl text-gray-900 mb-2">{metrics?.entrepreneurCount || 0}</h3>
                <p className="text-gray-600 font-medium">Entrepreneurs Supported</p>
                <p className="text-sm text-green-600 mt-2">+89 this month</p>
              </CardContent>
            </Card>
            
            <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <DollarSign className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-poppins font-bold text-3xl text-gray-900 mb-2">
                  ${metrics?.totalRevenue ? (metrics.totalRevenue / 1000000).toFixed(1) : '0'}M
                </h3>
                <p className="text-gray-600 font-medium">Generated Revenue</p>
                <p className="text-sm text-green-600 mt-2">+24% vs last year</p>
              </CardContent>
            </Card>
            
            <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Briefcase className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-poppins font-bold text-3xl text-gray-900 mb-2">{metrics?.jobsCreated || 0}</h3>
                <p className="text-gray-600 font-medium">Jobs Created</p>
                <p className="text-sm text-green-600 mt-2">+18% growth rate</p>
              </CardContent>
            </Card>
          </div>
        )}
        
        {/* Charts and Analytics */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          <Card className="shadow-lg">
            <CardContent className="p-8">
              <h3 className="font-poppins font-semibold text-xl text-gray-900 mb-6">Revenue Growth Over Time</h3>
              <ImpactChart type="revenue" data={metrics} />
            </CardContent>
          </Card>
          
          <Card className="shadow-lg">
            <CardContent className="p-8">
              <h3 className="font-poppins font-semibold text-xl text-gray-900 mb-6">Geographic Distribution</h3>
              <ImpactChart type="geographic" data={metrics} />
            </CardContent>
          </Card>
        </div>
        
        {/* Community Transformations */}
        <Card className="shadow-lg">
          <CardContent className="p-8">
            <h3 className="font-poppins font-semibold text-2xl text-gray-900 mb-8 text-center">Community Transformations</h3>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="relative mb-6">
                  <img 
                    src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300" 
                    alt="Village transformation" 
                    className="rounded-xl shadow-lg w-full h-48 object-cover"
                  />
                  <Badge className="absolute top-4 left-4 bg-green-500 hover:bg-green-500 text-white">
                    +250% Income
                  </Badge>
                </div>
                <h4 className="font-semibold text-lg text-gray-900 mb-2">Khurja Village, India</h4>
                <p className="text-gray-600">Pottery artisans increased their income by 250% through digital marketing and global sales channels.</p>
              </div>
              
              <div className="text-center">
                <div className="relative mb-6">
                  <img 
                    src="https://images.unsplash.com/photo-1531722569936-825d3dd91b15?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300" 
                    alt="Women's cooperative" 
                    className="rounded-xl shadow-lg w-full h-48 object-cover"
                  />
                  <Badge className="absolute top-4 left-4 bg-blue-500 hover:bg-blue-500 text-white">
                    30 Jobs Created
                  </Badge>
                </div>
                <h4 className="font-semibold text-lg text-gray-900 mb-2">Chinchero, Peru</h4>
                <p className="text-gray-600">Textile cooperative now employs 30 women and exports to 15 countries, preserving ancient techniques.</p>
              </div>
              
              <div className="text-center">
                <div className="relative mb-6">
                  <img 
                    src="https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300" 
                    alt="Digital learning center" 
                    className="rounded-xl shadow-lg w-full h-48 object-cover"
                  />
                  <Badge className="absolute top-4 left-4 bg-purple-500 hover:bg-purple-500 text-white">
                    95% Literacy
                  </Badge>
                </div>
                <h4 className="font-semibold text-lg text-gray-900 mb-2">Djenne, Mali</h4>
                <p className="text-gray-600">Digital literacy program achieved 95% completion rate, connecting traditional musicians to global audiences.</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
