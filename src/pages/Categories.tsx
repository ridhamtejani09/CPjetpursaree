import React from 'react';
import { Search, Filter, Grid, List, Star, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import cottonSarees from '@/assets/cotton-sarees.jpg';
import printedSarees from '@/assets/printed-sarees.jpg';
import dyedSarees from '@/assets/dyed-sarees.jpg';
import designerSarees from '@/assets/designer-sarees.jpg';
import exportSarees from '@/assets/export-sarees.jpg';

const Categories = () => {
  const categories = [
    {
      id: 1,
      name: "Cotton Sarees",
      image: cottonSarees,
      description: "Pure cotton sarees perfect for daily wear and comfort",
      productCount: 2500,
      priceRange: "₹250-₹800",
      tags: ["Pure Cotton", "Comfortable", "Daily Wear"]
    },
    {
      id: 2,
      name: "Printed Sarees",
      image: printedSarees,
      description: "Traditional block prints and modern digital patterns",
      productCount: 3200,
      priceRange: "₹300-₹1,200",
      tags: ["Block Print", "Digital Print", "Traditional"]
    },
    {
      id: 3,
      name: "Dyed Sarees",
      image: dyedSarees,
      description: "Beautiful bandhani and tie-dye collections",
      productCount: 1800,
      priceRange: "₹400-₹1,500",
      tags: ["Bandhani", "Tie-Dye", "Colorful"]
    },
    {
      id: 4,
      name: "Designer Sarees",
      image: designerSarees,
      description: "Contemporary designs with traditional elegance",
      productCount: 1200,
      priceRange: "₹800-₹3,000",
      tags: ["Designer", "Contemporary", "Premium"]
    },
    {
      id: 5,
      name: "Export Collection",
      image: exportSarees,
      description: "International quality standards for global markets",
      productCount: 2000,
      priceRange: "₹500-₹2,500",
      tags: ["Export Quality", "International", "Premium"]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-primary to-accent paisley-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="heading-traditional text-4xl md:text-5xl text-primary-foreground mb-6">
            Saree Categories
          </h1>
          <p className="text-xl text-primary-foreground/90 max-w-3xl mx-auto">
            Discover our extensive collection of authentic Jetpur sarees across different categories, 
            each representing unique craftsmanship and traditional techniques.
          </p>
        </div>
      </section>

      {/* Search & Filter Bar */}
      <section className="py-8 bg-background border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex-1 max-w-md">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  type="text"
                  placeholder="Search categories..."
                  className="pl-10 pr-4 py-2 w-full"
                />
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filters
              </Button>
              
              <div className="flex items-center space-x-2">
                <Button variant="ghost" size="sm">
                  <Grid className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm">
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.map((category, index) => (
              <div 
                key={category.id}
                className="card-product group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={category.image} 
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-traditional-blue/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  <div className="absolute top-4 right-4 bg-secondary/90 backdrop-blur-sm rounded-full p-2">
                    <Heart className="h-4 w-4" />
                  </div>

                  <div className="absolute top-4 left-4 bg-primary/90 backdrop-blur-sm text-primary-foreground rounded-full px-3 py-1 text-sm font-medium">
                    {category.productCount}+ Products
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

                  <div className="flex items-center justify-between">
                    <div className="text-sm text-muted-foreground">Price Range</div>
                    <div className="font-semibold text-secondary">{category.priceRange}</div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {category.tags.map((tag, tagIndex) => (
                      <span 
                        key={tagIndex}
                        className="px-2 py-1 bg-secondary/10 text-secondary text-xs rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <Button className="w-full btn-traditional" asChild>
                    <a href={`/categories/${category.name.toLowerCase().replace(/\s+/g, '-').replace(/&/g,'and')}`}>
                      Explore {category.name}
                    </a>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-cream to-warm-white geometric-pattern">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <h2 className="heading-traditional text-3xl md:text-4xl text-foreground">
            Can't Find What You're Looking For?
          </h2>
          
          <p className="text-xl text-muted-foreground">
            Our manufacturers can create custom designs and fulfill special requirements. 
            Contact us to discuss your specific needs.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="btn-hero" asChild>
              <a href="/custom-order">
                <Star className="h-4 w-4 mr-2" />
                Custom Requirements
              </a>
            </Button>
            <Button variant="outline" className="btn-outline-gold" asChild>
              <a href="/contact-support">Contact Manufacturers</a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Categories;