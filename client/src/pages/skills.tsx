import { useQuery } from "@tanstack/react-query";
import Navigation from "@/components/Navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/hooks/useAuth";
import { type TrainingModule, type UserTrainingProgress } from "@shared/schema";
import { CheckCircle, Clock, Users, TrendingUp, Calendar } from "lucide-react";

export default function Skills() {
  const { user, isAuthenticated } = useAuth();

  const { data: modules, isLoading: modulesLoading } = useQuery<TrainingModule[]>({
    queryKey: ['/api/training/modules'],
  });

  const { data: progress, isLoading: progressLoading } = useQuery<UserTrainingProgress[]>({
    queryKey: ['/api/training/progress'],
    enabled: isAuthenticated,
  });

  const getModuleProgress = (moduleId: string) => {
    if (!progress) return { progress: 0, completed: false };
    const moduleProgress = progress.find(p => p.moduleId === moduleId);
    return {
      progress: moduleProgress?.progress || 0,
      completed: moduleProgress?.completed || false,
    };
  };

  const getStatusBadge = (moduleId: string) => {
    const { progress: progressPercent, completed } = getModuleProgress(moduleId);
    
    if (completed) {
      return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Completed</Badge>;
    } else if (progressPercent > 0) {
      return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">In Progress</Badge>;
    } else {
      return <Badge variant="secondary">Coming Soon</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="font-poppins font-bold text-4xl md:text-5xl text-gray-900 mb-6">
            Digital <span className="text-terracotta">Upskilling</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Empowering rural communities with essential digital skills, e-commerce training, and online marketing knowledge for sustainable economic growth
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {/* Training Modules */}
          <div className="lg:col-span-2">
            <Card className="bg-gradient-to-br from-blue-50 to-indigo-100">
              <CardContent className="p-8">
                <h3 className="font-poppins font-bold text-2xl text-gray-900 mb-6">Training Modules</h3>
                
                <div className="space-y-4">
                  {modulesLoading ? (
                    [...Array(3)].map((_, i) => (
                      <div key={i} className="bg-white rounded-xl p-6 shadow-sm animate-pulse">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 bg-gray-200 rounded-lg" />
                            <div>
                              <div className="h-5 bg-gray-200 rounded w-48 mb-2" />
                              <div className="h-4 bg-gray-200 rounded w-32" />
                            </div>
                          </div>
                          <div className="h-6 bg-gray-200 rounded w-20" />
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2" />
                      </div>
                    ))
                  ) : modules?.length === 0 ? (
                    <div className="text-center py-8">
                      <div className="text-gray-400 mb-4">
                        <svg className="w-12 h-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                        </svg>
                      </div>
                      <h3 className="text-lg font-medium text-gray-900 mb-2">No modules available</h3>
                      <p className="text-gray-600">Training modules will be available soon</p>
                    </div>
                  ) : (
                    modules?.map((module) => {
                      const { progress: progressPercent, completed } = getModuleProgress(module.id);
                      
                      return (
                        <Card key={module.id} className="bg-white shadow-sm">
                          <CardContent className="p-6">
                            <div className="flex items-center justify-between mb-4">
                              <div className="flex items-center space-x-4">
                                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                                  completed 
                                    ? 'bg-gradient-to-br from-green-500 to-green-600'
                                    : progressPercent > 0
                                    ? 'bg-gradient-to-br from-blue-500 to-blue-600'
                                    : 'bg-gradient-to-br from-gray-400 to-gray-500'
                                }`}>
                                  {completed ? (
                                    <CheckCircle className="w-6 h-6 text-white" />
                                  ) : (
                                    <Clock className="w-6 h-6 text-white" />
                                  )}
                                </div>
                                <div>
                                  <h4 className="font-semibold text-lg text-gray-900">{module.title}</h4>
                                  <p className="text-gray-600">{module.description}</p>
                                </div>
                              </div>
                              {getStatusBadge(module.id)}
                            </div>
                            <Progress value={progressPercent} className="w-full" />
                            <div className="flex justify-between items-center mt-2 text-sm text-gray-500">
                              <span>{module.duration} minutes</span>
                              <span>{module.difficulty}</span>
                            </div>
                          </CardContent>
                        </Card>
                      );
                    })
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
          
          {/* Sidebar */}
          <div className="space-y-8">
            {/* Impact Stats */}
            <Card className="bg-gradient-to-br from-orange-50 to-red-50">
              <CardContent className="p-6">
                <h4 className="font-poppins font-semibold text-xl text-gray-900 mb-4">Training Impact</h4>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Entrepreneurs Trained</span>
                    <span className="font-bold text-2xl text-terracotta">1,247</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Average Income Increase</span>
                    <span className="font-bold text-2xl text-green-600">+156%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Completion Rate</span>
                    <span className="font-bold text-2xl text-blue-600">87%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            {/* Upcoming Workshops */}
            <Card className="bg-gradient-to-br from-green-50 to-emerald-50">
              <CardContent className="p-6">
                <h4 className="font-poppins font-semibold text-xl text-gray-900 mb-4">Upcoming Workshops</h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full" />
                    <div>
                      <p className="font-medium text-gray-900">Photography for Products</p>
                      <p className="text-sm text-gray-600">March 15, 2024</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full" />
                    <div>
                      <p className="font-medium text-gray-900">Customer Service Excellence</p>
                      <p className="text-sm text-gray-600">March 22, 2024</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-purple-500 rounded-full" />
                    <div>
                      <p className="font-medium text-gray-900">Social Media Strategy</p>
                      <p className="text-sm text-gray-600">March 29, 2024</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
        
        {/* Success Stories */}
        <Card className="bg-gray-50 border-0">
          <CardContent className="p-8">
            <h3 className="font-poppins font-bold text-2xl text-gray-900 mb-8 text-center">Success Stories</h3>
            
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="bg-white shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4 mb-4">
                    <img 
                      src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=80&h=80&q=80" 
                      alt="José Martinez" 
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <h4 className="font-semibold text-gray-900">José Martinez</h4>
                      <p className="text-sm text-gray-600">Oaxaca, Mexico</p>
                    </div>
                  </div>
                  <p className="text-gray-700 mb-4">"After the digital marketing course, my online sales increased by 300%. I can now reach customers around the world with my wood carvings."</p>
                  <div className="flex items-center space-x-2">
                    <span className="font-semibold text-terracotta">Revenue Growth:</span>
                    <span className="text-green-600 font-bold">+300%</span>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-white shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center">
                      <Users className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Fatima Al-Zahra</h4>
                      <p className="text-sm text-gray-600">Fez, Morocco</p>
                    </div>
                  </div>
                  <p className="text-gray-700 mb-4">"The e-commerce training helped me create my own online store. Now I employ 8 other women from my community."</p>
                  <div className="flex items-center space-x-2">
                    <span className="font-semibold text-terracotta">Jobs Created:</span>
                    <span className="text-blue-600 font-bold">8 positions</span>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-white shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4 mb-4">
                    <img 
                      src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=80&h=80&q=80" 
                      alt="Arjun Patel" 
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <h4 className="font-semibold text-gray-900">Arjun Patel</h4>
                      <p className="text-sm text-gray-600">Gujarat, India</p>
                    </div>
                  </div>
                  <p className="text-gray-700 mb-4">"Learning photography and product presentation transformed my business. My handloom products now sell internationally."</p>
                  <div className="flex items-center space-x-2">
                    <span className="font-semibold text-terracotta">Market Reach:</span>
                    <span className="text-purple-600 font-bold">12 countries</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
