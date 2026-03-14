import { VehicleCard } from '../components/vehicle-card';
import { Check } from 'lucide-react';

export function VehiclesPage() {
  const vehicles = [
    {
      id: 'innova',
      name: 'Toyota Innova',
      image: 'https://images.unsplash.com/photo-1748215210939-ad8b6c8c086d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0b3lvdGElMjBpbm5vdmElMjB3aGl0ZSUyMGNhcnxlbnwxfHx8fDE3NzM0MTEyODV8MA&ixlib=rb-4.1.0&q=80&w=1080',
      seating: 7,
      luggage: 4,
      ac: true,
      pricePerKm: '₹18/km',
    },
    {
      id: 'innova-crysta',
      name: 'Toyota Innova Crysta',
      image: 'https://images.unsplash.com/photo-1748215210939-ad8b6c8c086d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0b3lvdGElMjBpbm5vdmElMjB3aGl0ZSUyMGNhcnxlbnwxfHx8fDE3NzM0MTEyODV8MA&ixlib=rb-4.1.0&q=80&w=1080',
      seating: 7,
      luggage: 4,
      ac: true,
      pricePerKm: '₹22/km',
    },
    {
      id: 'dzire',
      name: 'Swift Dzire',
      image: 'https://images.unsplash.com/photo-1714502524998-e8ea4dd3781d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGl0ZSUyMHNlZGFuJTIwY2FyJTIwaW5kaWF8ZW58MXx8fHwxNzczNDExMjkyfDA&ixlib=rb-4.1.0&q=80&w=1080',
      seating: 4,
      luggage: 2,
      ac: true,
      pricePerKm: '₹12/km',
    },
    {
      id: 'ertiga',
      name: 'Maruti Ertiga',
      image: 'https://images.unsplash.com/photo-1758411898310-ada9284a3086?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXYlMjBjYXIlMjByZW50YWwlMjB3aGl0ZXxlbnwxfHx8fDE3NzM0MTEyOTJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      seating: 6,
      luggage: 3,
      ac: true,
      pricePerKm: '₹15/km',
    },
    {
      id: 'tempo-12',
      name: 'Tempo Traveller 12 Seater',
      image: 'https://images.unsplash.com/photo-1552561018-5fea54c08479?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBtaW5pdmFuJTIwcGFzc2VuZ2VyfGVufDF8fHx8MTc3MzQxMTI5M3ww&ixlib=rb-4.1.0&q=80&w=1080',
      seating: 12,
      luggage: 8,
      ac: true,
      pricePerKm: '₹25/km',
    },
    {
      id: 'tempo-17',
      name: 'Tempo Traveller 17 Seater',
      image: 'https://images.unsplash.com/photo-1552561018-5fea54c08479?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBtaW5pdmFuJTIwcGFzc2VuZ2VyfGVufDF8fHx8MTc3MzQxMTI5M3ww&ixlib=rb-4.1.0&q=80&w=1080',
      seating: 17,
      luggage: 12,
      ac: true,
      pricePerKm: '₹30/km',
    },
  ];

  const features = [
    'GPS enabled vehicles for safe journey',
    'Well-maintained and regularly serviced',
    'Professional and experienced drivers',
    'Clean and sanitized interiors',
    'Comfortable seating with ample legroom',
    'Music system available',
    'First aid kit onboard',
    'Breakdown assistance available',
  ];

  return (
    <div className="min-h-screen">
      {/* Header Banner */}
      <section className="relative h-80 flex items-center justify-center bg-gradient-to-r from-primary to-secondary">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-5xl mb-4">Our Vehicle Fleet</h1>
          <p className="text-xl max-w-2xl mx-auto">
            Choose from our range of comfortable, well-maintained vehicles for your journey
          </p>
        </div>
      </section>

      {/* Vehicles Grid */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {vehicles.map((vehicle) => (
              <VehicleCard key={vehicle.id} {...vehicle} />
            ))}
          </div>
        </div>
      </section>

      {/* Vehicle Features */}
      <section className="py-16 px-4 bg-muted/50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl mb-8 text-center">Vehicle Features & Benefits</h2>
          
          <div className="bg-white p-8 rounded-lg shadow-md">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-muted-foreground">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 bg-primary/5 p-6 rounded-lg border-l-4 border-primary">
            <h3 className="text-xl mb-3">Pricing Information</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li>• Minimum booking: 250 km per day or 10 hours</li>
              <li>• Driver allowance: ₹400 per day (for multi-day trips)</li>
              <li>• Extra km charges apply beyond package limit</li>
              <li>• Night charges (10 PM - 6 AM): Additional ₹200</li>
              <li>• Hill station charges may apply</li>
              <li>• All prices include GST, toll, and parking</li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-primary to-secondary text-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl mb-4">Need a Custom Vehicle Solution?</h2>
          <p className="text-xl mb-8">
            Contact us for special requirements, group bookings, or long-term rental plans
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+919175931544"
              className="inline-block bg-white text-primary px-8 py-3 rounded-md hover:bg-white/90 transition-colors"
            >
              📞 Call Now
            </a>
            <a
              href="https://wa.me/919175931544"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block border-2 border-white text-white px-8 py-3 rounded-md hover:bg-white/10 transition-colors"
            >
              💬 WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
