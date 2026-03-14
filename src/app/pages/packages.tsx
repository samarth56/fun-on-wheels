import { PackageCard } from '../components/package-card';

export function PackagesPage() {
  const packages = [
    {
      id: 'shirdi-shani-nashik',
      name: 'Shirdi - Shani Shingnapur - Nashik',
      image: 'https://images.unsplash.com/photo-1719465236914-71562b2c59dd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXNoaWslMjB0ZW1wbGUlMjBtYWhhcmFzaHRyYXxlbnwxfHx8fDE3NzM0MTEyODh8MA&ixlib=rb-4.1.0&q=80&w=1080',
      duration: '1 Day Tour',
      price: '₹4,500',
      description: 'Visit three sacred destinations in one day with comfortable travel and expert guidance.',
      destinations: ['Shirdi', 'Shani Shingnapur', 'Nashik'],
    },
    {
      id: 'shirdi-trimbakeshwar',
      name: 'Shirdi - Trimbakeshwar Temple',
      image: 'https://images.unsplash.com/photo-1761144476959-3bc0f8f21adb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB0ZW1wbGUlMjBhcmNoaXRlY3R1cmUlMjBwaWxncmltYWdlfGVufDF8fHx8MTc3MzQxMTI4NXww&ixlib=rb-4.1.0&q=80&w=1080',
      duration: '1 Day Tour',
      price: '₹3,800',
      description: 'Experience divine blessings at Trimbakeshwar Jyotirlinga, one of the twelve sacred shrines.',
      destinations: ['Shirdi', 'Trimbakeshwar'],
    },
    {
      id: 'ajanta-ellora',
      name: 'Ajanta & Ellora Cave Tour',
      image: 'https://images.unsplash.com/photo-1751964383659-27cd4c303bdb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmNpZW50JTIwY2F2ZXMlMjBpbmRpYSUyMHJvY2t8ZW58MXx8fHwxNzczNDExMjkzfDA&ixlib=rb-4.1.0&q=80&w=1080',
      duration: '2 Days / 1 Night',
      price: '₹8,500',
      description: 'Explore UNESCO World Heritage Sites with ancient Buddhist cave temples and monuments.',
      destinations: ['Ajanta Caves', 'Ellora Caves', 'Daulatabad Fort'],
    },
    {
      id: 'mumbai-shirdi',
      name: 'Mumbai to Shirdi Package',
      image: 'https://images.unsplash.com/photo-1667849521367-61c7f5662163?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdW1iYWklMjBnYXRld2F5JTIwaW5kaWF8ZW58MXx8fHwxNzczNDExMjg5fDA&ixlib=rb-4.1.0&q=80&w=1080',
      duration: '2 Days / 1 Night',
      price: '₹9,999',
      description: 'Complete package with pickup from Mumbai airport, accommodation, and guided tours.',
      destinations: ['Mumbai', 'Shirdi', 'Shani Shingnapur'],
    },
    {
      id: 'pune-shirdi',
      name: 'Pune to Shirdi Day Trip',
      image: 'https://images.unsplash.com/photo-1761203091809-e45f79927820?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwdW5lJTIwaW5kaWFuJTIwY2l0eSUyMHNreWxpbmV8ZW58MXx8fHwxNzczNDExMjg5fDA&ixlib=rb-4.1.0&q=80&w=1080',
      duration: '1 Day Tour',
      price: '₹3,200',
      description: 'Same-day return trip from Pune to Shirdi with comfortable AC vehicles.',
      destinations: ['Pune', 'Shirdi'],
    },
    {
      id: 'local-shirdi',
      name: 'Shirdi Local Sightseeing',
      image: 'https://images.unsplash.com/photo-1708684939578-38c1ba0bbc7f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaGlyZGklMjBzYWklMjBiYWJhJTIwdGVtcGxlJTIwc3Vuc2V0fGVufDF8fHx8MTc3MzQxMTI4NXww&ixlib=rb-4.1.0&q=80&w=1080',
      duration: '4-5 Hours',
      price: '₹1,800',
      description: 'Visit all major attractions in Shirdi including temple, Dwarkamai, and Chavadi.',
      destinations: ['Sai Baba Temple', 'Dwarkamai', 'Chavadi', 'Lendi Baug'],
    },
    {
      id: 'nashik-trimbak',
      name: 'Nashik - Trimbakeshwar Combo',
      image: 'https://images.unsplash.com/photo-1759990251928-6993294ad9a4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB0ZW1wbGUlMjBzcGlyaXR1YWwlMjBqb3VybmV5fGVufDF8fHx8MTc3MzQxMTI5MHww&ixlib=rb-4.1.0&q=80&w=1080',
      duration: '1 Day Tour',
      price: '₹3,500',
      description: 'Visit Trimbakeshwar Temple and explore the holy city of Nashik in one day.',
      destinations: ['Trimbakeshwar', 'Nashik', 'Panchavati'],
    },
    {
      id: 'airport-transfer',
      name: 'Airport Transfer Service',
      image: 'https://images.unsplash.com/photo-1667849521367-61c7f5662163?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdW1iYWklMjBnYXRld2F5JTIwaW5kaWF8ZW58MXx8fHwxNzczNDExMjg5fDA&ixlib=rb-4.1.0&q=80&w=1080',
      duration: 'One Way',
      price: '₹2,500',
      description: 'Reliable pickup and drop service from Mumbai/Pune airports to Shirdi.',
      destinations: ['Mumbai Airport', 'Pune Airport', 'Shirdi'],
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Header Banner */}
      <section className="relative h-80 flex items-center justify-center bg-gradient-to-r from-primary to-secondary">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-5xl mb-4">Our Tour Packages</h1>
          <p className="text-xl max-w-2xl mx-auto">
            Choose from our carefully designed pilgrimage and sightseeing packages
          </p>
        </div>
      </section>

      {/* Packages Grid */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {packages.map((pkg) => (
              <PackageCard key={pkg.id} {...pkg} />
            ))}
          </div>
        </div>
      </section>

      {/* Package Info Section */}
      <section className="py-16 px-4 bg-muted/50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl mb-8 text-center">Package Inclusions</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl mb-4 text-primary">✓ Included</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• AC Vehicle as per itinerary</li>
                <li>• Professional driver with local knowledge</li>
                <li>• All toll taxes and parking charges</li>
                <li>• Pick-up and drop from specified location</li>
                <li>• Fuel charges included</li>
                <li>• GST included in price</li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl mb-4 text-destructive">✗ Not Included</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Accommodation (unless specified)</li>
                <li>• Meals and refreshments</li>
                <li>• Entry fees to monuments/temples</li>
                <li>• Personal expenses</li>
                <li>• Travel insurance</li>
                <li>• Any other services not mentioned</li>
              </ul>
            </div>
          </div>

          <div className="bg-primary/5 p-6 rounded-lg border-l-4 border-primary">
            <h3 className="text-xl mb-3">Important Notes</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li>• Prices are subject to change based on season and vehicle availability</li>
              <li>• Customized packages available on request</li>
              <li>• Advance booking recommended during peak season</li>
              <li>• Cancellation policy applies as per terms and conditions</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
