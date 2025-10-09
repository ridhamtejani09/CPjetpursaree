import React from 'react';
import { ArrowRight, ShoppingBag, Users, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroBanner from '@/assets/hero-banner.jpg';

const HeroSection = () => {
  return (
    <section className="relative min-h-[70vh] flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroBanner} 
          alt="Traditional Jetpur Sarees" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-traditional-blue/80 via-traditional-blue/60 to-maroon/70"></div>
      </div>
      
      {/* Decorative Pattern Overlay */}
      <div className="absolute inset-0 paisley-pattern opacity-10"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 bg-secondary/20 backdrop-blur-sm rounded-full px-4 py-2 text-sm font-medium text-secondary">
                <Sparkles className="h-4 w-4" />
                <span>Authentic Heritage Textiles</span>
              </div>
              
              <h1 className="heading-traditional text-4xl md:text-5xl lg:text-6xl text-primary-foreground leading-tight">
                Authentic Jetpur Sarees
                <span className="block text-secondary">Direct from Manufacturers</span>
              </h1>
              
              <p className="text-xl text-primary-foreground/90 max-w-2xl leading-relaxed">
                Discover the finest collection of traditional Jetpur sarees, printed fabrics, and cotton textiles. 
                Connect directly with heritage manufacturers and export-quality craftsmen.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button size="lg" className="btn-hero group" asChild>
                <a href="/categories">
                  <ShoppingBag className="h-5 w-5 mr-2" />
                  Explore Sarees
                  <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
              
              <Button 
                size="lg" 
                variant="outline" 
                className="btn-outline-gold bg-primary-foreground/10 backdrop-blur-sm border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
                asChild
              >
                <a href="/manufacturers/join">
                  <Users className="h-5 w-5 mr-2" />
                  Join as Manufacturer
                </a>
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center lg:justify-start items-center gap-8 pt-8 text-primary-foreground/80">
              <div className="text-center">
                <div className="text-2xl font-bold text-secondary">500+</div>
                <div className="text-sm">Manufacturers</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-secondary">10K+</div>
                <div className="text-sm">Saree Designs</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-secondary">50+</div>
                <div className="text-sm">Countries Served</div>
              </div>
            </div>
          </div>

          {/* Right Content - Feature Highlights */}
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  icon: ShoppingBag,
                  title: "Direct from Makers",
                  description: "No middlemen, authentic prices"
                },
                {
                  icon: Sparkles,
                  title: "Export Quality",
                  description: "International standards"
                },
                {
                  icon: Users,
                  title: "Heritage Craftsmanship",
                  description: "Traditional techniques"
                },
                {
                  icon: ArrowRight,
                  title: "Global Shipping",
                  description: "Worldwide delivery"
                }
              ].map((feature, index) => (
                <div 
                  key={index} 
                  className="bg-primary-foreground/10 backdrop-blur-sm rounded-xl p-6 border border-primary-foreground/20 hover:bg-primary-foreground/15 transition-all duration-300"
                >
                  <feature.icon className="h-8 w-8 text-secondary mb-3" />
                  <h3 className="heading-traditional text-primary-foreground text-lg mb-2">{feature.title}</h3>
                  <p className="text-primary-foreground/80 text-sm">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-secondary rounded-full flex justify-center">
          <div className="w-1 h-3 bg-secondary rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;