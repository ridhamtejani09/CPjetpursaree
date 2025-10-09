import React from 'react';
import { useParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import cottonSarees from '@/assets/cotton-sarees.jpg';
import printedSarees from '@/assets/printed-sarees.jpg';
import dyedSarees from '@/assets/dyed-sarees.jpg';

const ProductDetail = () => {
  const { id } = useParams();

  return (
    <div className="min-h-screen bg-background">
      <section className="py-16 bg-gradient-to-br from-primary to-accent paisley-pattern text-center">
        <h1 className="heading-traditional text-4xl md:text-5xl text-primary-foreground">Product {id}</h1>
      </section>

      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Gallery */}
          <div>
            <div className="aspect-[4/3] overflow-hidden rounded-xl border bg-background">
              <img src={printedSarees} alt="Main product" className="w-full h-full object-cover" />
            </div>
            <div className="grid grid-cols-3 gap-3 mt-3">
              {[printedSarees, cottonSarees, dyedSarees].map((src, i) => (
                <div key={i} className="aspect-[4/3] rounded-lg overflow-hidden border">
                  <img src={src} alt={`Thumb ${i+1}`} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>

          {/* Details */}
          <div className="space-y-6">
            <div>
              <div className="heading-traditional text-3xl mb-1">Elegant Jetpur Saree</div>
              <div className="text-sm text-muted-foreground">Product ID: {id}</div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="bg-primary/5 rounded-lg p-4">
                <div className="text-muted-foreground">Fabric</div>
                <div className="font-semibold">Pure Cotton</div>
              </div>
              <div className="bg-primary/5 rounded-lg p-4">
                <div className="text-muted-foreground">Type</div>
                <div className="font-semibold">Block Print</div>
              </div>
              <div className="bg-primary/5 rounded-lg p-4">
                <div className="text-muted-foreground">Origin</div>
                <div className="font-semibold">Jetpur, Gujarat</div>
              </div>
              <div className="bg-primary/5 rounded-lg p-4">
                <div className="text-muted-foreground">Colors</div>
                <div className="font-semibold">Red, Blue, Maroon</div>
              </div>
              <div className="bg-primary/5 rounded-lg p-4">
                <div className="text-muted-foreground">Price Range</div>
                <div className="font-semibold">₹300 – ₹1,200</div>
              </div>
              <div className="bg-primary/5 rounded-lg p-4">
                <div className="text-muted-foreground">Min Order (MOQ)</div>
                <div className="font-semibold">20 pcs</div>
              </div>
            </div>

            <p className="text-traditional">Crafted by master artisans using traditional wooden blocks and eco-friendly dyes. This saree blends soft breathable fabric with vibrant motifs—perfect for retail boutiques and export consignments.</p>

            <div className="space-y-2">
              <div className="font-semibold">Artisan Story</div>
              <p className="text-sm text-muted-foreground">Our partner artisans in Jetpur have practiced block printing for generations. Each motif is hand-aligned, reflecting heritage techniques and attention to detail.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <div className="font-semibold">Care Instructions</div>
                <ul className="text-sm text-muted-foreground list-disc pl-5">
                  <li>Dry clean recommended for first wash</li>
                  <li>Use mild detergent, shade dry</li>
                  <li>Do not bleach; medium iron</li>
                </ul>
              </div>
              <div className="space-y-2">
                <div className="font-semibold">Delivery & Export</div>
                <ul className="text-sm text-muted-foreground list-disc pl-5">
                  <li>Dispatch: 7–10 business days</li>
                  <li>Export-ready with documentation</li>
                  <li>Custom labeling/packaging on request</li>
                </ul>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <Button asChild>
                <a href={`/products/${id}/inquiry`}>Send Inquiry</a>
              </Button>
              <Button variant="outline" asChild>
                <a href={`/products/${id}/quote`}>Request Quote</a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProductDetail;


