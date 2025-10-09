import React from 'react';
import { ArrowRight, MapPin, Star, Users, Award, Phone, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const FeaturedManufacturers = () => {
  const manufacturers = [
    {
      id: 1,
      name: "Jetpur Heritage Textiles",
      logo: "JHT",
      location: "Jetpur, Gujarat",
      established: "1985",
      speciality: "Block Print Sarees",
      productCount: "1,200+",
      rating: 4.8,
      reviews: 456,
      verified: true,
      exportReady: true,
      description: "Three generations of traditional block printing expertise",
      tags: ["Block Print", "Cotton", "Export Quality"]
    },
    {
      id: 2,
      name: "Royal Bandhani Works",
      logo: "RBW", 
      location: "Jetpur, Gujarat",
      established: "1978",
      speciality: "Bandhani & Tie-Dye",
      productCount: "950+",
      rating: 4.9,
      reviews: 328,
      verified: true,
      exportReady: true,
      description: "Master craftsmen specializing in traditional tie-dye techniques",
      tags: ["Bandhani", "Tie-Dye", "Traditional"]
    },
    {
      id: 3,
      name: "Shree Krishna Prints",
      logo: "SKP",
      location: "Jetpur, Gujarat", 
      established: "1992",
      speciality: "Digital & Screen Print",
      productCount: "2,100+",
      rating: 4.7,
      reviews: 892,
      verified: true,
      exportReady: true,
      description: "Modern printing techniques with traditional designs",
      tags: ["Digital Print", "Screen Print", "Designer"]
    },
    {
      id: 4,
      name: "Gujarati Cotton Mills",
      logo: "GCM",
      location: "Jetpur, Gujarat",
      established: "1968",
      speciality: "Pure Cotton Sarees",
      productCount: "1,800+", 
      rating: 4.6,
      reviews: 634,
      verified: true,
      exportReady: false,
      description: "Premium cotton sarees with authentic comfort",
      tags: ["Cotton", "Handloom", "Premium"]
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-cream to-warm-white geometric-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 bg-secondary/10 rounded-full px-4 py-2 text-sm font-medium text-secondary">
            <Award className="h-4 w-4" />
            <span>Trusted Partners</span>
          </div>
          
          <h2 className="heading-traditional text-3xl md:text-4xl lg:text-5xl text-foreground">
            Featured Manufacturers
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Connect directly with Jetpur's finest saree manufacturers. Each partner is verified 
            for quality, authenticity, and export standards.
          </p>
          
          <div className="section-divider mt-8"></div>
        </div>

        {/* Manufacturers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {manufacturers.map((manufacturer, index) => (
            <div 
              key={manufacturer.id}
              className="card-manufacturer fade-in-up hover:scale-[1.02] transition-all duration-300"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center space-x-4">
                  {/* Logo */}
                  <div className="w-16 h-16 bg-gradient-to-br from-secondary to-accent rounded-xl flex items-center justify-center text-secondary-foreground font-bold text-xl">
                    {manufacturer.logo}
                  </div>
                  
                  {/* Basic Info */}
                  <div>
                    <h3 className="heading-traditional text-xl text-foreground mb-1">
                      {manufacturer.name}
                    </h3>
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <MapPin className="h-3 w-3" />
                      <span>{manufacturer.location}</span>
                      <span>•</span>
                      <span>Est. {manufacturer.established}</span>
                    </div>
                  </div>
                </div>

                {/* Badges */}
                <div className="flex flex-col space-y-2">
                  {manufacturer.verified && (
                    <Badge variant="secondary" className="text-xs">
                      <Award className="h-3 w-3 mr-1" />
                      Verified
                    </Badge>
                  )}
                  {manufacturer.exportReady && (
                    <Badge variant="outline" className="text-xs border-primary text-primary">
                      Export Ready
                    </Badge>
                  )}
                </div>
              </div>

              {/* Description */}
              <p className="text-traditional mb-4">
                {manufacturer.description}
              </p>

              {/* Speciality & Stats */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-primary/5 rounded-lg p-3">
                  <div className="text-sm text-muted-foreground mb-1">Speciality</div>
                  <div className="font-semibold text-foreground">{manufacturer.speciality}</div>
                </div>
                <div className="bg-secondary/5 rounded-lg p-3">
                  <div className="text-sm text-muted-foreground mb-1">Products</div>
                  <div className="font-semibold text-foreground">{manufacturer.productCount}</div>
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {manufacturer.tags.map((tag, tagIndex) => (
                  <Badge 
                    key={tagIndex} 
                    variant="outline" 
                    className="text-xs bg-background/50 border-border/50"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>

              {/* Rating & Reviews */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-2">
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 fill-secondary text-secondary" />
                    <span className="font-semibold text-foreground">{manufacturer.rating}</span>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    ({manufacturer.reviews} reviews)
                  </span>
                </div>
                
                <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                  <Users className="h-4 w-4" />
                  <span>Trusted by 1000+ buyers</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-3">
                <Button 
                  className="flex-1 btn-traditional" 
                  asChild
                >
                  <a href={`/manufacturers/${manufacturer.id}`}>
                    View Profile
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </a>
                </Button>
                
                <Button 
                  variant="outline" 
                  size="sm"
                  className="border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground"
                  asChild
                >
                  <a href={`https://wa.me/918758093179`} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="h-4 w-4 mr-2" />
                    WhatsApp
                  </a>
                </Button>
                
                <Button 
                  variant="outline"
                  size="sm" 
                  className="border-accent text-accent hover:bg-accent hover:text-accent-foreground"
                  asChild
                >
                  <a href={`tel:+918758093179`}>
                    <Phone className="h-4 w-4" />
                  </a>
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center">
          <div className="bg-background/60 backdrop-blur-sm rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="heading-traditional text-2xl text-foreground mb-4">
              Discover More Manufacturers
            </h3>
            <p className="text-muted-foreground mb-6">
              Explore our complete directory of verified Jetpur textile manufacturers and find the perfect partner for your business needs.
            </p>
            <Button className="btn-hero" asChild>
              <a href="/manufacturers">
                View All Manufacturers
                <ArrowRight className="h-4 w-4 ml-2" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedManufacturers;