import React from 'react';
import { Shield, DollarSign, Truck, Users, Award, Globe, Heart, Sparkles } from 'lucide-react';

const WhyJetpurSection = () => {
  const features = [
    {
      icon: Shield,
      title: "100% Authentic",
      description: "Every saree is crafted by genuine Jetpur artisans using traditional techniques passed down through generations.",
      color: "text-primary",
      bgColor: "bg-primary/10"
    },
    {
      icon: DollarSign,
      title: "Factory Prices",
      description: "Direct connection with manufacturers eliminates middlemen, ensuring you get the best prices without compromising quality.",
      color: "text-secondary", 
      bgColor: "bg-secondary/10"
    },
    {
      icon: Truck,
      title: "Export Ready",
      description: "All products meet international quality standards with proper packaging and documentation for global shipping.",
      color: "text-accent",
      bgColor: "bg-accent/10"
    },
    {
      icon: Users,
      title: "Trusted Network",
      description: "Work with verified manufacturers who have served thousands of satisfied customers worldwide for decades.",
      color: "text-primary",
      bgColor: "bg-primary/10"
    }
  ];

  const stats = [
    {
      icon: Award,
      number: "50+",
      label: "Years of Heritage",
      description: "Decades of textile tradition"
    },
    {
      icon: Globe,
      number: "75+",
      label: "Countries Served",
      description: "Global reach and trust"
    },
    {
      icon: Heart,
      number: "25K+",
      label: "Happy Customers",
      description: "Satisfied buyers worldwide"
    },
    {
      icon: Sparkles,
      number: "500+",
      label: "Master Artisans",
      description: "Skilled craftspeople"
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 bg-accent/10 rounded-full px-4 py-2 text-sm font-medium text-accent">
            <Heart className="h-4 w-4" />
            <span>Heritage Excellence</span>
          </div>
          
          <h2 className="heading-traditional text-3xl md:text-4xl lg:text-5xl text-foreground">
            Why Choose Jetpur Sarees?
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Jetpur has been the heart of Gujarat's textile industry for generations. Discover what makes 
            our sarees and manufacturers the preferred choice for buyers worldwide.
          </p>
          
          <div className="section-divider mt-8"></div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="text-center space-y-4 fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div className={`w-16 h-16 ${feature.bgColor} rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className={`h-8 w-8 ${feature.color}`} />
              </div>
              
              {/* Content */}
              <div className="space-y-2">
                <h3 className="heading-traditional text-xl text-foreground">
                  {feature.title}
                </h3>
                <p className="text-traditional text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Heritage Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Left - Content */}
          <div className="space-y-6">
            <div className="space-y-4">
              <h3 className="heading-traditional text-2xl md:text-3xl text-foreground">
                The Jetpur Heritage Story
              </h3>
              <p className="text-traditional text-lg leading-relaxed">
                Located in the heart of Gujarat, Jetpur has been synonymous with exceptional textile craftsmanship for over a century. Our town is home to master artisans who have perfected the art of saree making through generations of dedicated practice.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-start space-x-4">
                <div className="w-2 h-2 bg-secondary rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Traditional Techniques</h4>
                  <p className="text-muted-foreground text-sm">Block printing, bandhani, and hand-dyeing methods preserved for generations</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-2 h-2 bg-secondary rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Quality Cotton</h4>
                  <p className="text-muted-foreground text-sm">Premium cotton sourced from the finest regions of Gujarat and Maharashtra</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-2 h-2 bg-secondary rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Sustainable Practices</h4>
                  <p className="text-muted-foreground text-sm">Eco-friendly dyes and water conservation methods in our manufacturing process</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Stats */}
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <div 
                key={index}
                className="card-traditional p-6 text-center hover:scale-105 transition-all duration-300"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="bg-secondary/10 rounded-2xl w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="h-8 w-8 text-secondary" />
                </div>
                
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-foreground">{stat.number}</div>
                  <div className="font-semibold text-foreground text-sm">{stat.label}</div>
                  <div className="text-xs text-muted-foreground">{stat.description}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-gradient-to-r from-primary to-accent rounded-2xl p-12 text-center paisley-pattern">
          <div className="max-w-2xl mx-auto space-y-6">
            <h3 className="heading-traditional text-2xl md:text-3xl text-primary-foreground">
              Ready to Experience Jetpur Excellence?
            </h3>
            
            <p className="text-primary-foreground/90 text-lg">
              Join thousands of satisfied customers who trust Jetpur for authentic, high-quality sarees. 
              Start exploring our collections today!
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <a href="/collections" className="btn-hero bg-primary-foreground text-primary hover:bg-primary-foreground/90 inline-flex items-center justify-center">
                <Sparkles className="h-5 w-5 mr-2" />
                Browse Collections
              </a>
              
              <a href="/manufacturers" className="btn-outline-gold border-primary text-primary hover:bg-primary hover:text-primary-foreground inline-flex items-center justify-center">
                <Users className="h-5 w-5 mr-2" />
                Meet Our Artisans
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyJetpurSection;