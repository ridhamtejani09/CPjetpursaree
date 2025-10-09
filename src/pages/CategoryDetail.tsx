import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const CategoryDetail = () => {
  const { slug } = useParams();

  return (
    <div className="min-h-screen bg-background">
      <section className="py-16 bg-gradient-to-br from-primary to-accent paisley-pattern text-center">
        <h1 className="heading-traditional text-4xl md:text-5xl text-primary-foreground">
          {slug?.replace(/-/g, ' ')}
        </h1>
        <p className="text-primary-foreground/90 mt-4">Browse products in this category.</p>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1,2,3,4,5,6].map((id) => (
              <div key={id} className="card-product p-4">
                <div className="h-48 bg-muted rounded-lg mb-4" />
                <div className="font-semibold mb-1">Sample Product {id}</div>
                <div className="text-sm text-muted-foreground mb-4">Great looking saree with authentic craftsmanship.</div>
                <div className="flex gap-2">
                  <Button variant="outline" asChild>
                    <a href={`/products/${slug}-${id}/inquiry`}>Send Inquiry</a>
                  </Button>
                  <Button asChild>
                    <a href={`/products/${slug}-${id}/quote`}>Request Quote</a>
                  </Button>
                </div>
                <Button className="w-full mt-3" variant="ghost" asChild>
                  <Link to={`/products/${slug}-${id}`}>View Details</Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default CategoryDetail;


