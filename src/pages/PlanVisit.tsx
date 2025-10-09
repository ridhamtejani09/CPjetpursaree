const PlanVisit = () => (
  <div className="max-w-5xl mx-auto px-4 py-12">
    <h1 className="heading-traditional text-3xl mb-4">Plan Your Visit to Jetpur</h1>
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="space-y-4">
        <p className="text-traditional">Explore Jetpur’s textile markets, meet artisans, and experience authentic saree making.</p>
        <h2 className="font-semibold">Travel Information</h2>
        <ul className="list-disc pl-5 text-sm text-muted-foreground">
          <li>Nearest Airport: Rajkot</li>
          <li>Nearest Railway: Jetpur</li>
          <li>Best Season: Oct–Mar</li>
        </ul>
        <h2 className="font-semibold">Cultural Highlights</h2>
        <p className="text-sm text-muted-foreground">Bandhani, block printing, and local markets offering vibrant textiles.</p>
      </div>
      <div className="w-full h-80 rounded-lg overflow-hidden border">
        <iframe
          title="Jetpur Map"
          width="100%"
          height="100%"
          loading="lazy"
          src="https://www.google.com/maps?q=Jetpur%2C%20Gujarat&output=embed"
        />
      </div>
    </div>
  </div>
);

export default PlanVisit;


