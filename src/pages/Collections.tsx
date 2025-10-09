import React from 'react';
import { Button } from '@/components/ui/button';

const Collections = () => {
  const collections = [
    { id: 'festive', name: 'Festive Collection' },
    { id: 'wedding', name: 'Wedding Collection' },
    { id: 'summer', name: 'Summer Cotton' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <section className="py-16 bg-gradient-to-br from-primary to-accent paisley-pattern text-center">
        <h1 className="heading-traditional text-4xl md:text-5xl text-primary-foreground">Collections</h1>
        <p className="text-primary-foreground/90 mt-4">Curated sets of sarees by theme.</p>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          {collections.map((c) => (
            <div key={c.id} className="card-traditional p-6">
              <div className="h-40 rounded-lg bg-muted mb-4" />
              <div className="heading-traditional text-xl mb-2">{c.name}</div>
              <Button asChild>
                <a href={`/collections/${c.id}`}>View Collection</a>
              </Button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Collections;


