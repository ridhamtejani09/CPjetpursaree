import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const TestimonialsSection = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "Priya Sharma",
      location: "Mumbai, India", 
      rating: 5,
      text: "The quality of Jetpur sarees is exceptional! I ordered 50 pieces for my boutique and every single saree exceeded my expectations. The traditional printing and vibrant colors are exactly what my customers love.",
      purchaseType: "Wholesale",
      category: "Block Print Sarees",
      verified: true
    },
    {
      id: 2,
      name: "Sarah Johnson",
      location: "London, UK",
      rating: 5,
      text: "As an international buyer, I was amazed by the export quality and packaging. The manufacturer was incredibly helpful throughout the process. These sarees are now bestsellers in our London store!",
      purchaseType: "Export",
      category: "Designer Collection",
      verified: true
    },
    {
      id: 3,
      name: "Meera Patel",
      location: "Ahmedabad, Gujarat",
      rating: 5,
      text: "Being from Gujarat, I know good quality textiles. Jetpur sarees maintain the authentic traditional feel while offering modern designs. Perfect for both daily wear and special occasions.",
      purchaseType: "Retail",
      category: "Cotton Sarees", 
      verified: true
    },
    {
      id: 4,
      name: "Ahmed Al-Rashid",
      location: "Dubai, UAE",
      rating: 5,
      text: "We've been importing Indian textiles for 15 years, but Jetpur sarees stand out for their consistency and craftsmanship. Our Middle Eastern customers absolutely love the intricate patterns and quality fabric.",
      purchaseType: "Import",
      category: "Export Quality",
      verified: true
    },
    {
      id: 5,
      name: "Lisa Chen",
      location: "California, USA",
      rating: 5,
      text: "The manufacturer was so patient with my questions and provided detailed photos before shipping. The sarees arrived perfectly packaged and the colors are even more beautiful in person!",
      purchaseType: "International",
      category: "Bandhani Collection",
      verified: true
    }
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const current = testimonials[currentTestimonial];

  return (
    <section className="py-20 bg-gradient-to-br from-cream to-warm-white paisley-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 bg-secondary/10 rounded-full px-4 py-2 text-sm font-medium text-secondary">
            <Star className="h-4 w-4" />
            <span>Customer Stories</span>
          </div>
          
          <h2 className="heading-traditional text-3xl md:text-4xl lg:text-5xl text-foreground">
            What Our Customers Say
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Hear from buyers around the world who have experienced the quality and authenticity 
            of Jetpur sarees and the professionalism of our manufacturers.
          </p>
          
          <div className="section-divider mt-8"></div>
        </div>

        {/* Main Testimonial */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="card-traditional p-8 md:p-12 relative overflow-hidden">
            {/* Quote Icon */}
            <div className="absolute top-6 right-6 text-secondary/20">
              <Quote className="h-16 w-16" />
            </div>

            {/* Content */}
            <div className="relative z-10 space-y-6">
              {/* Rating */}
              <div className="flex items-center justify-center space-x-1">
                {[...Array(current.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-secondary text-secondary" />
                ))}
              </div>

              {/* Testimonial Text */}
              <blockquote className="text-xl md:text-2xl text-foreground text-center leading-relaxed font-medium">
                "{current.text}"
              </blockquote>

              {/* Customer Info */}
              <div className="text-center space-y-3">
                <div className="space-y-1">
                  <h4 className="heading-traditional text-lg text-foreground">{current.name}</h4>
                  <p className="text-muted-foreground">{current.location}</p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap justify-center gap-2">
                  <Badge variant="secondary" className="text-xs">
                    {current.purchaseType}
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    {current.category}
                  </Badge>
                  {current.verified && (
                    <Badge variant="outline" className="text-xs border-primary text-primary">
                      Verified Purchase
                    </Badge>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center space-x-4 mt-8">
            <Button
              variant="outline"
              size="sm"
              onClick={prevTestimonial}
              className="rounded-full border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>

            {/* Dots Indicator */}
            <div className="flex space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-200 ${
                    index === currentTestimonial 
                      ? 'bg-secondary w-8' 
                      : 'bg-secondary/30 hover:bg-secondary/50'
                  }`}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={nextTestimonial}
              className="rounded-full border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Customer Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: Star,
              stat: "4.9/5",
              label: "Average Rating",
              description: "From 2,500+ verified reviews"
            },
            {
              icon: Quote,
              stat: "98%",
              label: "Satisfaction Rate", 
              description: "Customers would recommend us"
            },
            {
              icon: ChevronRight,
              stat: "15K+",
              label: "Happy Customers",
              description: "Across 75+ countries"
            }
          ].map((highlight, index) => (
            <div key={index} className="text-center space-y-4">
              <div className="bg-secondary/10 rounded-2xl w-16 h-16 flex items-center justify-center mx-auto">
                <highlight.icon className="h-8 w-8 text-secondary" />
              </div>
              
              <div className="space-y-2">
                <div className="text-3xl font-bold text-foreground">{highlight.stat}</div>
                <div className="font-semibold text-foreground">{highlight.label}</div>
                <div className="text-sm text-muted-foreground">{highlight.description}</div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <div className="bg-background/60 backdrop-blur-sm rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="heading-traditional text-2xl text-foreground mb-4">
              Join Our Satisfied Customers
            </h3>
            <p className="text-muted-foreground mb-6">
              Experience the quality and service that has made thousands of customers around the world choose Jetpur sarees.
            </p>
            <Button className="btn-hero" asChild>
              <a href="/categories">
                Start Shopping Now
                <ChevronRight className="h-4 w-4 ml-2" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;