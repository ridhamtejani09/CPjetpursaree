import React from 'react';
import { MapPin, Star, Users, Award, Phone, MessageCircle, Filter, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';

const Manufacturers = () => {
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
      description: "Three generations of traditional block printing expertise with modern quality standards.",
      tags: ["Block Print", "Cotton", "Export Quality"],
      contact: {
        phone: "+91 98765 43210",
        whatsapp: "+91 98765 43210"
      }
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
      description: "Master craftsmen specializing in traditional tie-dye techniques and bandhani patterns.",
      tags: ["Bandhani", "Tie-Dye", "Traditional"],
      contact: {
        phone: "+91 98765 43211",
        whatsapp: "+91 98765 43211"
      }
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
      description: "Modern printing techniques combined with traditional designs for contemporary appeal.",
      tags: ["Digital Print", "Screen Print", "Designer"],
      contact: {
        phone: "+91 98765 43212",
        whatsapp: "+91 98765 43212"
      }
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
      description: "Premium cotton sarees with authentic comfort and traditional weaving techniques.",
      tags: ["Cotton", "Handloom", "Premium"],
      contact: {
        phone: "+91 98765 43213",
        whatsapp: "+91 98765 43213"
      }
    },
    {
      id: 5,
      name: "Modern Textile Hub",
      logo: "MTH",
      location: "Jetpur, Gujarat",
      established: "2001",
      speciality: "Contemporary Designs",
      productCount: "1,500+",
      rating: 4.5,
      reviews: 287,
      verified: true,
      exportReady: true,
      description: "Bridging traditional craftsmanship with modern fashion trends and contemporary designs.",
      tags: ["Contemporary", "Fashion", "Modern"],
      contact: {
        phone: "+91 98765 43214",
        whatsapp: "+91 98765 43214"
      }
    },
    {
      id: 6,
      name: "Heritage Silk Weavers",
      logo: "HSW",
      location: "Jetpur, Gujarat",
      established: "1955",
      speciality: "Silk Blend Sarees",
      productCount: "800+",
      rating: 4.9,
      reviews: 445,
      verified: true,
      exportReady: true,
      description: "Luxury silk blend sarees with intricate patterns and premium finishing for special occasions.",
      tags: ["Silk Blend", "Luxury", "Premium"],
      contact: {
        phone: "+91 98765 43215",
        whatsapp: "+91 98765 43215"
      }
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-primary to-accent paisley-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="heading-traditional text-4xl md:text-5xl text-primary-foreground mb-6">
            Verified Manufacturers
          </h1>
          <p className="text-xl text-primary-foreground/90 max-w-3xl mx-auto">
            Connect directly with Jetpur's finest saree manufacturers. Each partner is verified 
            for quality, authenticity, and professional standards.
          </p>
        </div>
      </section>

      {/* Search & Filter */}
      <section className="py-8 bg-background border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex-1 max-w-md">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  type="text"
                  placeholder="Search manufacturers..."
                  className="pl-10 pr-4 py-2 w-full"
                />
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filter by Speciality
              </Button>
              
              <Button variant="outline" size="sm">
                Export Ready Only
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Manufacturers Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {manufacturers.map((manufacturer, index) => (
              <div 
                key={manufacturer.id}
                className="card-manufacturer fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-secondary to-accent rounded-xl flex items-center justify-center text-secondary-foreground font-bold text-xl">
                      {manufacturer.logo}
                    </div>
                    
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

                {/* Stats */}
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
                      className="text-xs bg-background/50"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>

                {/* Rating */}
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
                    <span>Trusted seller</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-3">
                  <Button className="flex-1 btn-traditional" asChild>
                    <a href={`/manufacturers/${manufacturer.id}`}>View Profile</a>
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
        </div>
      </section>

      {/* Become a Manufacturer CTA */}
      <section className="py-16 bg-gradient-to-br from-cream to-warm-white geometric-pattern">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <h2 className="heading-traditional text-3xl md:text-4xl text-foreground">
            Are You a Manufacturer?
          </h2>
          
          <p className="text-xl text-muted-foreground">
            Join our verified network of manufacturers and connect with customers worldwide. 
            Showcase your products and grow your business with our platform.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="btn-hero" asChild>
              <a href="/manufacturers/join">
                <Users className="h-4 w-4 mr-2" />
                Join as Manufacturer
              </a>
            </Button>
            <Button variant="outline" className="btn-outline-gold border-primary text-primary hover:bg-primary hover:text-primary-foreground" asChild>
              <a href="/manufacturers/learn">Learn More</a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Manufacturers;