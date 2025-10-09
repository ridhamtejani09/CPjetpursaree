import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import logo from '@/assets/logo.jpg';

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground paisley-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <img src={logo} alt="Jetpur Sarees" className="h-10 w-10 rounded-lg" />
              <div>
                <div className="heading-traditional text-xl text-primary-foreground">Jetpur Sarees</div>
                <div className="text-sm text-primary-foreground/80">Heritage Marketplace</div>
              </div>
            </div>
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              Connecting Jetpur's finest saree makers with customers worldwide. 
              Authentic, affordable, and export-ready textiles from the heart of Gujarat.
            </p>
            <div className="flex space-x-4">
              <Button variant="ghost" size="sm" className="text-primary-foreground hover:text-secondary">
                <Facebook className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="text-primary-foreground hover:text-secondary">
                <Instagram className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="text-primary-foreground hover:text-secondary">
                <Twitter className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="text-primary-foreground hover:text-secondary">
                <Youtube className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="heading-traditional text-lg text-primary-foreground">Quick Links</h3>
            <ul className="space-y-2">
              {[
                { name: 'About Us', href: '/about' },
                { name: 'Categories', href: '/categories' },
                { name: 'Manufacturers', href: '/manufacturers' },
                { name: 'Export Services', href: '/exports' },
              ].map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.href}
                    className="text-primary-foreground/80 hover:text-secondary text-sm transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div className="space-y-4">
            <h3 className="heading-traditional text-lg text-primary-foreground">Categories</h3>
            <ul className="space-y-2">
              {[
                'Cotton Sarees',
                'Printed Sarees', 
                'Dyed Sarees',
                'Designer Sarees',
                'Export Collection',
                'Bandhani Sarees',
              ].map((category) => (
                <li key={category}>
                  <Link 
                    to={`/categories/${category.toLowerCase().replace(' ', '-')}`}
                    className="text-primary-foreground/80 hover:text-secondary text-sm transition-colors"
                  >
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="heading-traditional text-lg text-primary-foreground">Stay Connected</h3>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin className="h-4 w-4 text-secondary flex-shrink-0" />
                <span className="text-primary-foreground/80 text-sm">
                  Jetpur, Rajkot, Gujarat 360370
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-secondary flex-shrink-0" />
                <span className="text-primary-foreground/80 text-sm">
                  +91 8758093179
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-secondary flex-shrink-0" />
                <span className="text-primary-foreground/80 text-sm">
                  info@jetpursarees.com
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/20 mt-8 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-primary-foreground/80 text-sm">
              © 2024 Jetpur Sarees Marketplace. All rights reserved.
            </div>
            <div className="flex space-x-6">
              <Link 
                to="/privacy-policy" 
                className="text-primary-foreground/80 hover:text-secondary text-sm transition-colors"
              >
                Privacy Policy
              </Link>
              <Link 
                to="/terms-of-service" 
                className="text-primary-foreground/80 hover:text-secondary text-sm transition-colors"
              >
                Terms of Service
              </Link>
              <Link 
                to="/shipping" 
                className="text-primary-foreground/80 hover:text-secondary text-sm transition-colors"
              >
                Shipping Info
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;