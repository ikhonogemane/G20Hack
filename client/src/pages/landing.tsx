import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import { Play, Heart, Globe, Users, Star, ArrowDown } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080')"
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-deep-blue/80 to-forest/60" />
        
        <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
          <h1 className="font-poppins font-bold text-5xl md:text-7xl text-white mb-6 leading-tight">
            From <span className="text-amber">Roots</span> to <span className="text-coral">Realities</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto leading-relaxed">
            Discover authentic South African tribal villages - Zulu, Xhosa, Tswana, Sotho, Ndebele, and Venda communities through immersive virtual experiences while supporting traditional artisans and cultural preservation
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/explore">
              <Button size="lg" className="group bg-terracotta hover:bg-terracotta/90 text-white px-8 py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
                <Play className="w-6 h-6 mr-2" />
                Explore Virtually
              </Button>
            </Link>
            
            <Link href="/marketplace">
              <Button variant="outline" size="lg" className="bg-white/20 backdrop-blur-sm text-white border-2 border-white hover:bg-white hover:text-gray-900 px-8 py-4 text-lg font-semibold rounded-xl transition-all duration-300">
                <Heart className="w-6 h-6 mr-2" />
                Support Communities
              </Button>
            </Link>
          </div>
          
          <div className="mt-12 flex justify-center space-x-8 text-white text-sm">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-amber rounded-full" />
              <span>6 Tribal Villages</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-coral rounded-full" />
              <span>Traditional Artisans</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-sage rounded-full" />
              <span>South African Heritage</span>
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ArrowDown className="w-6 h-6 text-white" />
        </div>
      </section>

      {/* Features Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-poppins font-bold text-4xl md:text-5xl text-gray-900 mb-6">
              Preserving South African Heritage
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our platform connects global visitors with authentic South African tribal cultures while empowering traditional artisans with digital tools and Ubuntu-based business principles
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="group text-center p-8 rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 hover:shadow-lg transition-all duration-300">
              <div className="w-16 h-16 bg-gradient-to-br from-forest to-deep-blue rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Globe className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-poppins font-semibold text-xl text-gray-900 mb-4">Tribal Village Tours</h3>
              <p className="text-gray-600 leading-relaxed">Experience authentic South African tribal cultures through immersive 360° tours of Zulu, Xhosa, Tswana, Sotho, Ndebele, and Venda villages</p>
            </div>
            
            <div className="group text-center p-8 rounded-2xl bg-gradient-to-br from-orange-50 to-red-50 hover:shadow-lg transition-all duration-300">
              <div className="w-16 h-16 bg-gradient-to-br from-terracotta to-coral rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-poppins font-semibold text-xl text-gray-900 mb-4">Traditional Marketplace</h3>
              <p className="text-gray-600 leading-relaxed">Purchase authentic South African products - Zulu beadwork, Basotho blankets, traditional biltong, rooibos tea, and cultural experiences directly from artisans</p>
            </div>
            
            <div className="group text-center p-8 rounded-2xl bg-gradient-to-br from-green-50 to-emerald-50 hover:shadow-lg transition-all duration-300">
              <div className="w-16 h-16 bg-gradient-to-br from-sage to-green-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Star className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-poppins font-semibold text-xl text-gray-900 mb-4">Ubuntu Digital Training</h3>
              <p className="text-gray-600 leading-relaxed">Empower South African rural artisans with digital literacy, Ubuntu-based cooperative principles, and cultural heritage preservation training</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-deep-blue to-forest">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="font-poppins font-bold text-4xl md:text-5xl text-white mb-6">
            Join the Movement
          </h2>
          <p className="text-xl text-gray-200 mb-10 max-w-3xl mx-auto">
            Whether you're a traveler seeking authentic experiences or an entrepreneur ready to share your story, Roots to Realities connects hearts across cultures
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Link href="/explore">
              <Button size="lg" className="bg-terracotta hover:bg-terracotta/90 text-white px-8 py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
                <Globe className="w-6 h-6 mr-3" />
                Start Exploring
              </Button>
            </Link>
            
            <Button 
              size="lg" 
              variant="outline" 
              className="bg-white/20 backdrop-blur-sm text-white border-2 border-white hover:bg-white hover:text-gray-900 px-8 py-4 text-lg font-semibold rounded-xl transition-all duration-300"
              onClick={() => window.location.href = "/api/login"}
            >
              <Users className="w-6 h-6 mr-3" />
              Become an Entrepreneur
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div className="col-span-2">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-terracotta to-coral rounded-lg flex items-center justify-center">
                  <Globe className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-poppins font-bold text-2xl">Roots to Realities</h3>
              </div>
              <p className="text-gray-300 mb-6 max-w-md">
                Empowering rural communities through immersive digital experiences and sustainable economic opportunities.
              </p>
            </div>
            
            <div>
              <h4 className="font-poppins font-semibold text-lg mb-6">Explore</h4>
              <ul className="space-y-3">
                <li><Link href="/explore" className="text-gray-300 hover:text-white transition-colors">Virtual Villages</Link></li>
                <li><Link href="/marketplace" className="text-gray-300 hover:text-white transition-colors">Marketplace</Link></li>
                <li><Link href="/skills" className="text-gray-300 hover:text-white transition-colors">Digital Skills</Link></li>
                <li><Link href="/impact" className="text-gray-300 hover:text-white transition-colors">Our Impact</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-poppins font-semibold text-lg mb-6">Support</h4>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Community Guidelines</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 mb-4 md:mb-0">
              © 2024 Roots to Realities. All rights reserved.
            </p>
            <div className="flex items-center space-x-6 text-sm text-gray-400">
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Cookies</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
