import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, MessageCircle, Send, Users, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card } from '@/components/ui/card';
import { supabase } from '@/integrations/supabase/client';
import { sendEmail, formatHtml } from '@/lib/email';
import { useToast } from '@/hooks/use-toast';

const Contact = () => {
  const contactMethods = [
    {
      icon: Phone,
      title: "Phone Support",
      detail: "+91 8758093179",
      description: "Call us for immediate assistance",
      action: "Call Now"
    },
    {
      icon: MessageCircle,
      title: "WhatsApp",
      detail: "+91 8758093179", 
      description: "Quick responses via WhatsApp",
      action: "Chat Now"
    },
    {
      icon: Mail,
      title: "Email Support",
      detail: "info@jetpursarees.com",
      description: "Send us detailed inquiries",
      action: "Email Us"
    },
    {
      icon: MapPin,
      title: "Visit Us",
      detail: "Jetpur, Rajkot, Gujarat",
      description: "Come see our manufacturers",
      action: "Get Directions"
    }
  ];

  const officeHours = [
    { day: "Monday - Friday", hours: "9:00 AM - 7:00 PM" },
    { day: "Saturday", hours: "9:00 AM - 5:00 PM" },
    { day: "Sunday", hours: "10:00 AM - 4:00 PM" }
  ];

  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    const formData = new FormData(e.currentTarget);
    const payload = {
      name: String(formData.get('name') || ''),
      email: String(formData.get('email') || ''),
      phone: String(formData.get('phone') || ''),
      inquiry_type: String(formData.get('inquiry_type') || 'General Inquiry'),
      message: String(formData.get('message') || ''),
    };
    try {
      const { error } = await (supabase as any).from('contact_messages').insert(payload);
      if (error) throw error;
      await sendEmail(
        'New Contact Message',
        formatHtml(payload)
      );
      toast({ title: 'Message sent', description: 'We will get back to you soon.' });
      e.currentTarget.reset();
    } catch (err) {
      console.error(err);
      toast({ title: 'Failed to send', description: 'Please try again.', variant: 'destructive' as any });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-accent paisley-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="bg-primary-foreground/10 rounded-full w-20 h-20 flex items-center justify-center mx-auto">
              <MessageCircle className="h-10 w-10 text-primary-foreground" />
            </div>
            
            <h1 className="heading-traditional text-4xl md:text-5xl lg:text-6xl text-primary-foreground">
              Get in Touch
            </h1>
            
            <p className="text-xl text-primary-foreground/90 leading-relaxed">
              Have questions about our sarees or want to connect with manufacturers? 
              We're here to help you every step of the way.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="heading-traditional text-3xl md:text-4xl text-foreground mb-8">
              Multiple Ways to Reach Us
            </h2>
            <div className="section-divider"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {contactMethods.map((method, index) => (
              <Card key={index} className="card-traditional p-6 text-center hover:scale-105 transition-all duration-300">
                <div className="bg-secondary/10 rounded-2xl w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <method.icon className="h-8 w-8 text-secondary" />
                </div>
                
                <h3 className="heading-traditional text-lg text-foreground mb-2">{method.title}</h3>
                <div className="font-semibold text-primary mb-2">{method.detail}</div>
                <p className="text-traditional text-sm mb-4">{method.description}</p>
                
                <Button variant="outline" size="sm" className="btn-outline-gold" asChild>
                  {method.title === 'Phone Support' ? (
                    <a href={`tel:${method.detail.replace(/\s/g,'')}`}>{method.action}</a>
                  ) : method.title === 'WhatsApp' ? (
                    <a href={`https://wa.me/${method.detail.replace(/[^\d]/g,'')}`} target="_blank" rel="noopener noreferrer">{method.action}</a>
                  ) : method.title === 'Email Support' ? (
                    <a href={`mailto:${method.detail}`}>{method.action}</a>
                  ) : (
                    <a href="https://maps.google.com/?q=Jetpur%2C%20Rajkot%2C%20Gujarat" target="_blank" rel="noopener noreferrer">{method.action}</a>
                  )}
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20 bg-gradient-to-br from-cream to-warm-white geometric-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div className="space-y-8">
              <div className="space-y-4">
                <h2 className="heading-traditional text-3xl text-foreground">
                  Send Us a Message
                </h2>
                <p className="text-traditional">
                  Fill out the form below and we'll get back to you within 24 hours. 
                  For urgent inquiries, please call or WhatsApp us directly.
                </p>
              </div>

              <Card className="card-traditional p-6">
                <form className="space-y-6" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Your Name *
                      </label>
                      <Input name="name" placeholder="Enter your full name" required />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Email Address *
                      </label>
                      <Input name="email" type="email" placeholder="your.email@example.com" required />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Phone Number
                      </label>
                      <Input name="phone" placeholder="+91 8758093179" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Inquiry Type
                      </label>
                      <select name="inquiry_type" className="w-full px-3 py-2 border border-border rounded-md bg-background">
                        <option value="General Inquiry">General Inquiry</option>
                        <option value="Bulk Orders">Bulk Orders</option>
                        <option value="Export Services">Export Services</option>
                        <option value="Manufacturer Partnership">Manufacturer Partnership</option>
                        <option value="Technical Support">Technical Support</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Message *
                    </label>
                    <Textarea 
                      name="message"
                      placeholder="Tell us about your requirements, questions, or how we can help you..."
                      rows={6}
                      required
                    />
                  </div>

                  <Button className="w-full btn-hero" type="submit" disabled={submitting}>
                    <Send className="h-4 w-4 mr-2" />
                    {submitting ? 'Sending...' : 'Send Message'}
                  </Button>
                </form>
              </Card>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <div className="space-y-4">
                <h2 className="heading-traditional text-3xl text-foreground">
                  Contact Information
                </h2>
                <p className="text-traditional">
                  We're always ready to help you find the perfect sarees or connect you 
                  with the right manufacturers for your needs.
                </p>
              </div>

              {/* Office Details */}
              <Card className="card-traditional p-6">
                <h3 className="heading-traditional text-xl text-foreground mb-4">
                  Main Office
                </h3>
                
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <MapPin className="h-5 w-5 text-secondary flex-shrink-0 mt-1" />
                    <div>
                      <div className="font-semibold text-foreground">Address</div>
                      <div className="text-muted-foreground text-sm">
                        Jetpur Sarees Marketplace<br />
                        Textile Hub, Jetpur<br />
                        Rajkot, Gujarat 360370<br />
                        India
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <Phone className="h-5 w-5 text-secondary flex-shrink-0 mt-1" />
                    <div>
                      <div className="font-semibold text-foreground">Phone</div>
                      <div className="text-muted-foreground text-sm">
                        +91 8758093179<br />
                        +91 8758093179
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <Mail className="h-5 w-5 text-secondary flex-shrink-0 mt-1" />
                    <div>
                      <div className="font-semibold text-foreground">Email</div>
                      <div className="text-muted-foreground text-sm">
                        info@jetpursarees.com<br />
                        support@jetpursarees.com
                      </div>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Office Hours */}
              <Card className="card-traditional p-6">
                <h3 className="heading-traditional text-xl text-foreground mb-4 flex items-center">
                  <Clock className="h-5 w-5 text-secondary mr-2" />
                  Office Hours
                </h3>
                
                <div className="space-y-3">
                  {officeHours.map((schedule, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <span className="text-foreground font-medium">{schedule.day}</span>
                      <span className="text-muted-foreground">{schedule.hours}</span>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Quick Stats */}
              <Card className="card-traditional p-6">
                <h3 className="heading-traditional text-xl text-foreground mb-4">
                  Response Time
                </h3>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-secondary mb-1">2 hrs</div>
                    <div className="text-sm text-muted-foreground">Average Email Response</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-accent mb-1">5 min</div>
                    <div className="text-sm text-muted-foreground">WhatsApp Response</div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ or Additional Help */}
      <section className="py-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <h2 className="heading-traditional text-3xl md:text-4xl text-foreground">
            Need Immediate Help?
          </h2>
          
          <p className="text-xl text-muted-foreground">
            For urgent inquiries or immediate assistance, reach out through our fastest channels
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="btn-hero">
              <MessageCircle className="h-4 w-4 mr-2" />
              WhatsApp Support
            </Button>
            <Button variant="outline" className="btn-outline-gold">
              <Phone className="h-4 w-4 mr-2" />
              Call Now
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;