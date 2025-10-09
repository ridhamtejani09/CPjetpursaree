import React from 'react';
import { Globe, Ship, Shield, Award, CheckCircle, Truck, Package, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Exports = () => {
  const exportSteps = [
    {
      icon: Package,
      title: "Product Selection",
      description: "Choose from our export-ready catalog of premium Jetpur sarees with international quality standards."
    },
    {
      icon: FileText,
      title: "Documentation",
      description: "We handle all export documentation including invoices, packing lists, and certificates of origin."
    },
    {
      icon: Ship,
      title: "Shipping & Logistics",
      description: "Secure packaging and reliable shipping partners ensure your products reach safely worldwide."
    },
    {
      icon: CheckCircle,
      title: "Quality Assurance",
      description: "Every shipment undergoes rigorous quality checks before dispatch to maintain our export standards."
    }
  ];

  const exportCountries = [
    "United States", "United Kingdom", "Canada", "Australia", "Germany", "France",
    "Italy", "Netherlands", "Sweden", "Norway", "UAE", "Saudi Arabia",
    "Japan", "South Korea", "Singapore", "Malaysia", "South Africa", "Kenya"
  ];

  const exportFeatures = [
    {
      icon: Shield,
      title: "Quality Certified",
      description: "All export products meet international quality standards and certifications."
    },
    {
      icon: Truck,
      title: "Reliable Shipping",
      description: "Partnership with trusted logistics providers for timely and safe delivery."
    },
    {
      icon: Globe,
      title: "Global Reach",
      description: "Successfully serving customers in 75+ countries across all continents."
    },
    {
      icon: Award,
      title: "Export Excellence", 
      description: "Recognized for outstanding export quality and customer satisfaction."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-accent paisley-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="bg-primary-foreground/10 rounded-full w-20 h-20 flex items-center justify-center mx-auto">
              <Globe className="h-10 w-10 text-primary-foreground" />
            </div>
            
            <h1 className="heading-traditional text-4xl md:text-5xl lg:text-6xl text-primary-foreground">
              Export Services
            </h1>
            
            <p className="text-xl text-primary-foreground/90 leading-relaxed">
              Take Jetpur's authentic sarees to global markets. We provide end-to-end export solutions 
              with international quality standards and reliable worldwide shipping.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
              <Button className="btn-hero bg-primary-foreground text-primary hover:bg-primary-foreground/90" asChild>
                <a href="/exports/register">
                  <Ship className="h-5 w-5 mr-2" />
                  Start Exporting
                </a>
              </Button>
              <Button variant="outline" className="btn-outline-gold border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary" asChild>
                <a href="/catalog.pdf" target="_blank" rel="noopener noreferrer">Download Catalog</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Export Process */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="heading-traditional text-3xl md:text-4xl text-foreground mb-8">
              How Export Process Works
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our streamlined export process ensures hassle-free international business 
              with complete documentation and quality assurance.
            </p>
            <div className="section-divider mt-8"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {exportSteps.map((step, index) => (
              <div key={index} className="text-center space-y-4 fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="relative">
                  <div className="bg-secondary/10 rounded-2xl w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <step.icon className="h-8 w-8 text-secondary" />
                  </div>
                  <div className="absolute -top-2 -right-2 bg-secondary text-secondary-foreground rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">
                    {index + 1}
                  </div>
                </div>
                
                <h3 className="heading-traditional text-xl text-foreground">{step.title}</h3>
                <p className="text-traditional text-sm leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Export Features */}
      <section className="py-20 bg-gradient-to-br from-cream to-warm-white geometric-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="heading-traditional text-3xl md:text-4xl text-foreground mb-8">
              Why Choose Us for Exports?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {exportFeatures.map((feature, index) => (
              <div key={index} className="card-traditional p-6 text-center hover:scale-105 transition-all duration-300">
                <div className="bg-accent/10 rounded-2xl w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="h-8 w-8 text-accent" />
                </div>
                <h3 className="heading-traditional text-lg text-foreground mb-2">{feature.title}</h3>
                <p className="text-traditional text-sm">{feature.description}</p>
              </div>
            ))}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">75+</div>
              <div className="text-lg font-semibold text-foreground mb-1">Countries Served</div>
              <div className="text-sm text-muted-foreground">Global export reach</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-secondary mb-2">10K+</div>
              <div className="text-lg font-semibold text-foreground mb-1">Export Orders</div>
              <div className="text-sm text-muted-foreground">Successfully completed</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-accent mb-2">99.8%</div>
              <div className="text-lg font-semibold text-foreground mb-1">On-Time Delivery</div>
              <div className="text-sm text-muted-foreground">Reliable shipping</div>
            </div>
          </div>
        </div>
      </section>

      {/* Countries We Export To */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="heading-traditional text-3xl md:text-4xl text-foreground mb-8">
              Countries We Export To
            </h2>
            <p className="text-xl text-muted-foreground">
              Our authentic Jetpur sarees have found homes across the globe
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {exportCountries.map((country, index) => (
              <div 
                key={index} 
                className="bg-card border border-border rounded-lg p-4 text-center hover:bg-secondary/5 transition-colors"
              >
                <div className="text-sm font-medium text-foreground">{country}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-accent paisley-pattern">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <h2 className="heading-traditional text-3xl md:text-4xl text-primary-foreground">
            Ready to Start Exporting?
          </h2>
          
          <p className="text-xl text-primary-foreground/90">
            Join hundreds of successful international businesses who trust us for their 
            Jetpur saree export requirements. Get started today!
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="btn-hero bg-primary-foreground text-primary hover:bg-primary-foreground/90" asChild>
              <a href="/exports/quote">
                <FileText className="h-4 w-4 mr-2" />
                Request Export Quote
              </a>
            </Button>
            <Button variant="outline" className="btn-outline-gold border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary" asChild>
              <a href="/exports/guidelines">
                <Ship className="h-4 w-4 mr-2" />
                Export Guidelines
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Exports;