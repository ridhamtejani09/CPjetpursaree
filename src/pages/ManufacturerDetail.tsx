import React from 'react';
import { useParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import cottonSarees from '@/assets/cotton-sarees.jpg';
import printedSarees from '@/assets/printed-sarees.jpg';
import dyedSarees from '@/assets/dyed-sarees.jpg';

const ManufacturerDetail = () => {
  const { id } = useParams();

  return (
    <div className="min-h-screen bg-background">
      <section className="py-16 bg-gradient-to-br from-primary to-accent paisley-pattern text-center">
        <h1 className="heading-traditional text-4xl md:text-5xl text-primary-foreground">Manufacturer #{id}</h1>
        <p className="text-primary-foreground/90 mt-4">Profile, products, and contact options</p>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Left: Product gallery grid */}
          <div className="lg:col-span-2">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[printedSarees, cottonSarees, dyedSarees, printedSarees, cottonSarees, dyedSarees].map((src, n) => (
                <div key={n} className="card-product p-3">
                  <div className="h-40 rounded-lg overflow-hidden border mb-2">
                    <img src={src} alt={`Product ${n+1}`} className="w-full h-full object-cover" />
                  </div>
                  <div className="font-semibold mb-2">Signature Saree {n+1}</div>
                  <div className="text-xs text-muted-foreground mb-3">Fabric: Cotton • MOQ: 20 • Export: Yes</div>
                  <div className="flex gap-2">
                    <Button variant="outline" asChild>
                      <a href={`/products/m${id}-${n+1}/inquiry`}>Send Inquiry</a>
                    </Button>
                    <Button asChild>
                      <a href={`/products/m${id}-${n+1}/quote`}>Request Quote</a>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Profile and certifications */}
          <div className="space-y-6">
            <div className="card-traditional p-5">
              <div className="heading-traditional text-xl mb-2">Business Profile</div>
              <div className="text-sm text-muted-foreground">Location: Jetpur, Gujarat</div>
              <div className="text-sm text-muted-foreground">Speciality: Block Print Sarees</div>
              <div className="text-sm text-muted-foreground">Established: 1985</div>
              <div className="text-sm text-muted-foreground">Export Capability: Certified</div>
              <div className="mt-3 text-sm">We are a heritage workshop with three generations of expertise in traditional block printing and eco-friendly dyeing. Our facility supports bulk and export orders with strict quality checks.</div>
            </div>

            <div className="card-traditional p-5">
              <div className="font-semibold mb-2">Certifications</div>
              <ul className="text-sm text-muted-foreground list-disc pl-5 space-y-1">
                <li>ISO 9001: Quality Management</li>
                <li>OEKO-TEX Standard Dyes</li>
                <li>Export License Registered</li>
              </ul>
            </div>

            <div className="card-traditional p-5 space-y-2">
              <Button asChild className="w-full">
                <a href={`https://wa.me/918758093179`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
              </Button>
              <Button asChild variant="outline" className="w-full">
                <a href={`tel:+918758093179`}>Call</a>
              </Button>
              <Button asChild variant="outline" className="w-full">
                <a href={`mailto:info@example.com`}>Email</a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ManufacturerDetail;


