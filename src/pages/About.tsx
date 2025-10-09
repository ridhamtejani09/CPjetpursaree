import React from 'react';
import { Heart, Users, Award, Globe, Clock, MapPin, Sparkles, Shield } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-accent paisley-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto space-y-6">
            <h1 className="heading-traditional text-4xl md:text-5xl lg:text-6xl text-primary-foreground">
              The Story of Jetpur Sarees
            </h1>
            <p className="text-xl text-primary-foreground/90 leading-relaxed">
              For over a century, Jetpur has been the beating heart of Gujarat's textile industry, 
              where tradition meets innovation in every thread.
            </p>
            <div className="section-divider bg-primary-foreground/30"></div>
          </div>
        </div>
      </section>

      {/* Heritage Story */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="inline-flex items-center space-x-2 bg-secondary/10 rounded-full px-4 py-2 text-sm font-medium text-secondary">
                  <Clock className="h-4 w-4" />
                  <span>Heritage Since 1920</span>
                </div>
                
                <h2 className="heading-traditional text-3xl md:text-4xl text-foreground">
                  A Century of Textile Excellence
                </h2>
                
                <p className="text-traditional text-lg leading-relaxed">
                  Jetpur's journey in textiles began in the early 20th century when skilled artisans 
                  from across Gujarat settled in this vibrant town. What started as small family 
                  workshops has evolved into a thriving ecosystem of manufacturers, each preserving 
                  traditional techniques while embracing modern innovation.
                </p>
              </div>

              <div className="space-y-6">
                {[
                  {
                    year: "1920s",
                    title: "The Beginning",
                    description: "First textile workshops established by master craftsmen"
                  },
                  {
                    year: "1960s", 
                    title: "Industrial Growth",
                    description: "Mechanization while preserving traditional block printing"
                  },
                  {
                    year: "1990s",
                    title: "Export Excellence", 
                    description: "International recognition for quality and craftsmanship"
                  },
                  {
                    year: "2020s",
                    title: "Digital Marketplace",
                    description: "Connecting heritage manufacturers with global buyers"
                  }
                ].map((milestone, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="bg-secondary rounded-full px-3 py-1 text-secondary-foreground text-sm font-semibold flex-shrink-0">
                      {milestone.year}
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">{milestone.title}</h3>
                      <p className="text-muted-foreground text-sm">{milestone.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {[
                { icon: Users, stat: "500+", label: "Master Artisans" },
                { icon: Award, stat: "100+", label: "Years of Heritage" },
                { icon: Globe, stat: "75+", label: "Countries Served" },
                { icon: Heart, stat: "25K+", label: "Happy Customers" }
              ].map((item, index) => (
                <div key={index} className="card-traditional p-6 text-center">
                  <div className="bg-secondary/10 rounded-2xl w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <item.icon className="h-8 w-8 text-secondary" />
                  </div>
                  <div className="text-3xl font-bold text-foreground mb-2">{item.stat}</div>
                  <div className="text-sm text-muted-foreground">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gradient-to-br from-cream to-warm-white geometric-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="heading-traditional text-3xl md:text-4xl text-foreground mb-8">
              Our Mission & Vision
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="card-traditional p-8 text-center">
              <div className="bg-primary/10 rounded-2xl w-20 h-20 flex items-center justify-center mx-auto mb-6">
                <Heart className="h-10 w-10 text-primary" />
              </div>
              <h3 className="heading-traditional text-2xl text-foreground mb-4">Our Mission</h3>
              <p className="text-traditional leading-relaxed">
                To bridge the gap between Jetpur's heritage textile manufacturers and customers worldwide, 
                ensuring authentic craftsmanship reaches every corner of the globe while supporting 
                local artisan communities.
              </p>
            </div>

            <div className="card-traditional p-8 text-center">
              <div className="bg-secondary/10 rounded-2xl w-20 h-20 flex items-center justify-center mx-auto mb-6">
                <Sparkles className="h-10 w-10 text-secondary" />
              </div>
              <h3 className="heading-traditional text-2xl text-foreground mb-4">Our Vision</h3>
              <p className="text-traditional leading-relaxed">
                To be the world's most trusted platform for authentic Indian textiles, where tradition 
                meets technology, and every saree tells a story of heritage, quality, and 
                sustainable craftsmanship.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="heading-traditional text-3xl md:text-4xl text-foreground mb-8">
              Our Core Values
            </h2>
            <div className="section-divider"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Shield,
                title: "Authenticity",
                description: "Every product represents genuine Jetpur craftsmanship and traditional techniques."
              },
              {
                icon: Heart,
                title: "Quality",
                description: "Rigorous standards ensure each saree meets the highest quality expectations."
              },
              {
                icon: Users,
                title: "Community",
                description: "Supporting local artisans and their families through fair trade practices."
              },
              {
                icon: Globe,
                title: "Global Reach",
                description: "Connecting Jetpur's heritage with customers across the world."
              }
            ].map((value, index) => (
              <div key={index} className="text-center space-y-4">
                <div className="bg-accent/10 rounded-2xl w-16 h-16 flex items-center justify-center mx-auto">
                  <value.icon className="h-8 w-8 text-accent" />
                </div>
                <h3 className="heading-traditional text-xl text-foreground">{value.title}</h3>
                <p className="text-traditional text-sm leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="py-20 bg-gradient-to-r from-primary to-accent paisley-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="bg-primary-foreground/10 rounded-full w-20 h-20 flex items-center justify-center mx-auto">
              <MapPin className="h-10 w-10 text-primary-foreground" />
            </div>
            
            <h2 className="heading-traditional text-3xl md:text-4xl text-primary-foreground">
              Visit Jetpur, Gujarat
            </h2>
            
            <p className="text-xl text-primary-foreground/90 leading-relaxed">
              Located in the heart of Gujarat, Jetpur is easily accessible and welcomes visitors 
              to experience our textile heritage firsthand. Come visit our manufacturers, 
              witness the craftsmanship, and be part of our story.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
              <button className="btn-hero bg-primary-foreground text-primary hover:bg-primary-foreground/90">
                Plan Your Visit
              </button>
              <button className="btn-outline-gold border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;