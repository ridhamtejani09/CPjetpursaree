import React, { useState } from 'react';
import { User, Mail, Phone, Building, Globe, Eye, EyeOff, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const Auth = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [userType, setUserType] = useState<'buyer' | 'manufacturer'>('buyer');

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream to-warm-white geometric-pattern flex items-center justify-center py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center mb-8">
          <h1 className="heading-traditional text-3xl md:text-4xl text-foreground mb-4">
            Join Jetpur Sarees Marketplace
          </h1>
          <p className="text-xl text-muted-foreground">
            Connect with authentic saree manufacturers or showcase your products to global buyers
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* User Type Selection */}
          <Card className="card-traditional p-6">
            <h2 className="heading-traditional text-2xl text-foreground mb-6 text-center">
              Choose Your Role
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              <button
                onClick={() => setUserType('buyer')}
                className={`p-6 rounded-xl border-2 transition-all duration-200 text-center ${
                  userType === 'buyer' 
                    ? 'border-secondary bg-secondary/10' 
                    : 'border-border hover:border-secondary/50'
                }`}
              >
                <User className="h-8 w-8 mx-auto mb-3 text-secondary" />
                <h3 className="font-semibold text-foreground mb-2">I'm a Buyer</h3>
                <p className="text-sm text-muted-foreground">
                  Looking to purchase sarees for retail, wholesale, or export
                </p>
              </button>

              <button
                onClick={() => setUserType('manufacturer')}
                className={`p-6 rounded-xl border-2 transition-all duration-200 text-center ${
                  userType === 'manufacturer' 
                    ? 'border-secondary bg-secondary/10' 
                    : 'border-border hover:border-secondary/50'
                }`}
              >
                <Building className="h-8 w-8 mx-auto mb-3 text-secondary" />
                <h3 className="font-semibold text-foreground mb-2">I'm a Manufacturer</h3>
                <p className="text-sm text-muted-foreground">
                  Want to showcase and sell my saree products
                </p>
              </button>
            </div>

            {/* Benefits based on user type */}
            <div className="bg-primary/5 rounded-lg p-4">
              <h4 className="font-semibold text-foreground mb-3">
                {userType === 'buyer' ? 'Buyer Benefits:' : 'Manufacturer Benefits:'}
              </h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {userType === 'buyer' ? (
                  <>
                    <li>• Direct access to verified manufacturers</li>
                    <li>• Factory-direct pricing without middlemen</li>
                    <li>• Export-ready products with documentation</li>
                    <li>• Quality assurance and buyer protection</li>
                  </>
                ) : (
                  <>
                    <li>• Showcase products to global buyers</li>
                    <li>• Verified manufacturer badge</li>
                    <li>• Export opportunity connections</li>
                    <li>• Marketing and business growth support</li>
                  </>
                )}
              </ul>
            </div>
          </Card>

          {/* Registration Forms */}
          <Card className="card-traditional p-6">
            <Tabs defaultValue="register" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-6">
                <TabsTrigger value="register">Register</TabsTrigger>
                <TabsTrigger value="login">Login</TabsTrigger>
              </TabsList>

              {/* Registration Form */}
              <TabsContent value="register" className="space-y-6">
                <div className="text-center mb-6">
                  <h3 className="heading-traditional text-xl text-foreground">
                    Create Your Account
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Join thousands of {userType === 'buyer' ? 'buyers' : 'manufacturers'} on our platform
                  </p>
                </div>

                <form className="space-y-4">
                  {userType === 'buyer' ? (
                    // Buyer Registration Fields
                    <>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">
                            Full Name *
                          </label>
                          <div className="relative">
                            <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                            <Input placeholder="Your full name" className="pl-10" />
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">
                            Email Address *
                          </label>
                          <div className="relative">
                            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                            <Input type="email" placeholder="your.email@example.com" className="pl-10" />
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">
                            Phone Number *
                          </label>
                          <div className="relative">
                            <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                            <Input placeholder="+91 98765 43210" className="pl-10" />
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">
                            Country *
                          </label>
                          <div className="relative">
                            <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                            <select className="w-full pl-10 pr-3 py-2 border border-border rounded-md bg-background">
                              <option>Select your country</option>
                              <option>India</option>
                              <option>United States</option>
                              <option>United Kingdom</option>
                              <option>Canada</option>
                              <option>Australia</option>
                            </select>
                          </div>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Business Type
                        </label>
                        <select className="w-full px-3 py-2 border border-border rounded-md bg-background">
                          <option>Select business type</option>
                          <option>Retail Store</option>
                          <option>Wholesale Distributor</option>
                          <option>Online Retailer</option>
                          <option>Export Business</option>
                          <option>Individual Buyer</option>
                        </select>
                      </div>
                    </>
                  ) : (
                    // Manufacturer Registration Fields
                    <>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">
                            Business Name *
                          </label>
                          <div className="relative">
                            <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                            <Input placeholder="Your business name" className="pl-10" />
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">
                            Contact Person *
                          </label>
                          <div className="relative">
                            <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                            <Input placeholder="Contact person name" className="pl-10" />
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">
                            Email Address *
                          </label>
                          <div className="relative">
                            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                            <Input type="email" placeholder="business@example.com" className="pl-10" />
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">
                            Phone Number *
                          </label>
                          <div className="relative">
                            <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                            <Input placeholder="+91 98765 43210" className="pl-10" />
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">
                            GST Number
                          </label>
                          <Input placeholder="Enter GST number" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">
                            Established Year
                          </label>
                          <Input placeholder="e.g., 1985" />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Specialization *
                        </label>
                        <select className="w-full px-3 py-2 border border-border rounded-md bg-background">
                          <option>Select your specialization</option>
                          <option>Block Print Sarees</option>
                          <option>Bandhani & Tie-Dye</option>
                          <option>Digital Printing</option>
                          <option>Cotton Sarees</option>
                          <option>Designer Sarees</option>
                          <option>Mixed Production</option>
                        </select>
                      </div>
                    </>
                  )}

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Password *
                    </label>
                    <div className="relative">
                      <Input 
                        type={showPassword ? "text" : "password"}
                        placeholder="Create a strong password"
                        className="pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground"
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <input type="checkbox" id="terms" className="rounded border-border" />
                    <label htmlFor="terms" className="text-sm text-muted-foreground">
                      I agree to the <a href="#" className="text-secondary hover:underline">Terms & Conditions</a> and <a href="#" className="text-secondary hover:underline">Privacy Policy</a>
                    </label>
                  </div>

                  <Button className="w-full btn-hero">
                    Create Account
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </form>
              </TabsContent>

              {/* Login Form */}
              <TabsContent value="login" className="space-y-6">
                <div className="text-center mb-6">
                  <h3 className="heading-traditional text-xl text-foreground">
                    Welcome Back
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Sign in to your account to continue
                  </p>
                </div>

                <form className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                      <Input type="email" placeholder="your.email@example.com" className="pl-10" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Password
                    </label>
                    <div className="relative">
                      <Input 
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter your password"
                        className="pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground"
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <input type="checkbox" id="remember" className="rounded border-border" />
                      <label htmlFor="remember" className="text-sm text-muted-foreground">
                        Remember me
                      </label>
                    </div>
                    <a href="#" className="text-sm text-secondary hover:underline">
                      Forgot password?
                    </a>
                  </div>

                  <Button className="w-full btn-hero">
                    Sign In
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Auth;