import React from 'react';
import { ArrowRight, Star, Truck, Shield, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import cottonSarees from '@/assets/cotton-sarees.jpg';
import printedSarees from '@/assets/printed-sarees.jpg';
import dyedSarees from '@/assets/dyed-sarees.jpg';
import designerSarees from '@/assets/designer-sarees.jpg';
import exportSarees from '@/assets/export-sarees.jpg';

const CategoriesSection = () => {
  const categories = [
    {
      id: 1,
      name: "Cotton Sarees",
      image: cottonSarees,
      description: "Pure cotton sarees with traditional comfort",
      productCount: "2,500+",
      priceRange: "₹250-₹800",
      icon: Heart,
      href: "/categories/cotton-sarees"
    },
    {
      id: 2,
      name: "Printed Sarees", 
      image: printedSarees,
      description: "Block print & digital patterns",
      productCount: "3,200+",
      priceRange: "₹300-₹1,200",
      icon: Star,
      href: "/categories/printed-sarees"
    },
    {
      id: 3,
      name: "Dyed Sarees",
      image: dyedSarees,
      description: "Bandhani & tie-dye collections",
      productCount: "1,800+", 
      priceRange: "₹400-₹1,500",
      icon: Shield,
      href: "/categories/dyed-sarees"
    },
    {
      id: 4,
      name: "Designer Sarees",
      image: designerSarees,
      description: "Contemporary designs with traditional touch",
      productCount: "1,200+",
      priceRange: "₹800-₹3,000",
      icon: Truck,
      href: "/categories/designer-sarees"
    },
    {
      id: 5,
      name: "Export Collection",
      image: exportSarees,
      description: "International quality standards",
      productCount: "2,000+",
      priceRange: "₹500-₹2,500",
      icon: Star,
      href: "/categories/export-collection"
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 bg-secondary/10 rounded-full px-4 py-2 text-sm font-medium text-secondary">
            <Star className="h-4 w-4" />
            <span>Premium Collections</span>
          </div>
          
          <h2 className="heading-traditional text-3xl md:text-4xl lg:text-5xl text-foreground">
            Explore Our Saree Categories
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            From traditional cotton sarees to contemporary designer pieces, discover authentic Jetpur textiles
            crafted by heritage manufacturers with generations of expertise.
          </p>
          
          <div className="section-divider mt-8"></div>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {categories.map((category, index) => (
            <div 
              key={category.id}
              className="card-product group fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={category.image} 
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-traditional-blue/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* Category Icon */}
                <div className="absolute top-4 right-4 bg-secondary/90 backdrop-blur-sm rounded-full p-2 transform group-hover:scale-110 transition-transform">
                  <category.icon className="h-5 w-5 text-secondary-foreground" />
                </div>

                {/* Product Count Badge */}
                <div className="absolute top-4 left-4 bg-primary/90 backdrop-blur-sm text-primary-foreground rounded-full px-3 py-1 text-sm font-medium">
                  {category.productCount} Products
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <div className="space-y-2">
                  <h3 className="heading-traditional text-xl text-foreground group-hover:text-primary transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-traditional text-sm">
                    {category.description}
                  </p>
                </div>

                {/* Price Range */}
                <div className="flex items-center justify-between">
                  <div className="text-sm text-muted-foreground">
                    Price Range
                  </div>
                  <div className="font-semibold text-secondary">
                    {category.priceRange}
                  </div>
                </div>

                {/* Action Button */}
                <Button 
                  className="w-full btn-outline-gold group-hover:bg-secondary group-hover:text-secondary-foreground"
                  asChild
                >
                  <a href={category.href}>
                    Explore Collection
                    <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </a>
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Why Choose Our Categories */}
        <div className="bg-gradient-to-br from-cream to-warm-white rounded-2xl p-8 md:p-12 geometric-pattern">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <h3 className="heading-traditional text-2xl md:text-3xl text-foreground">
                Why Choose Our Saree Collections?
              </h3>
              
              <div className="space-y-4">
                {[
                  {
                    icon: Shield,
                    title: "Authentic Heritage",
                    description: "Each saree represents traditional Jetpur craftsmanship passed down through generations"
                  },
                  {
                    icon: Star,
                    title: "Quality Assured",
                    description: "Rigorous quality checks ensure every piece meets international standards"
                  },
                  {
                    icon: Truck,
                    title: "Direct from Source",
                    description: "Connect directly with manufacturers for authentic prices and guaranteed quality"
                  }
                ].map((feature, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="bg-secondary/20 rounded-full p-2 flex-shrink-0">
                      <feature.icon className="h-5 w-5 text-secondary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">{feature.title}</h4>
                      <p className="text-sm text-muted-foreground">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="text-center lg:text-right">
              <div className="bg-primary/5 rounded-2xl p-8 space-y-4">
                <div className="text-4xl font-bold text-primary">25,000+</div>
                <div className="text-lg font-medium text-foreground">Unique Saree Designs</div>
                <div className="text-muted-foreground">Across all categories</div>
                
                <Button className="btn-traditional mt-6" asChild>
                  <a href="/categories">
                    View All Categories
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;