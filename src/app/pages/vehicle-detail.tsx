import { useParams, Link } from 'react-router';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Users, Briefcase, Wind, Gauge, Shield, Check } from 'lucide-react';

export function VehicleDetailPage() {
  const { id } = useParams();

  const vehicleDetails = {
    'innova': {
      name: 'Toyota Innova',
      image: 'https://images.unsplash.com/photo-1748215210939-ad8b6c8c086d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0b3lvdGElMjBpbm5vdmElMjB3aGl0ZSUyMGNhcnxlbnwxfHx8fDE3NzM0MTEyODV8MA&ixlib=rb-4.1.0&q=80&w=1080',
      seating: 7,
      luggage: 4,
      ac: true,
      pricePerKm: '₹18/km',
      description: 'The Toyota Innova is our most popular choice for family pilgrimages. Spacious, comfortable, and reliable, it\'s perfect for groups of 6-7 people.',
      features: [
        'Spacious interior with comfortable seating',
        'Powerful air conditioning',
        'Ample luggage space',
        'Smooth suspension for comfortable rides',
        'Music system',
        'Child seat available on request',
        'USB charging ports',
        'First aid kit',
      ],
      specifications: {
        'Seating Capacity': '6-7 passengers',
        'Luggage Capacity': '4 large bags',
        'Fuel Type': 'Diesel',
        'Transmission': 'Manual/Automatic',
        'Air Conditioning': 'Yes',
        'GPS Tracking': 'Yes',
      },
    },
    'dzire': {
      name: 'Swift Dzire',
      image: 'https://images.unsplash.com/photo-1714502524998-e8ea4dd3781d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGl0ZSUyMHNlZGFuJTIwY2FyJTIwaW5kaWF8ZW58MXx8fHwxNzczNDExMjkyfDA&ixlib=rb-4.1.0&q=80&w=1080',
      seating: 4,
      luggage: 2,
      ac: true,
      pricePerKm: '₹12/km',
      description: 'Perfect for solo travelers or small groups, the Swift Dzire offers excellent fuel efficiency and a smooth ride.',
      features: [
        'Compact and fuel-efficient',
        'Comfortable seating for 4',
        'Adequate boot space',
        'Modern interiors',
        'Music system',
        'Power windows',
        'Central locking',
        'Well-maintained',
      ],
      specifications: {
        'Seating Capacity': '4 passengers',
        'Luggage Capacity': '2 large bags',
        'Fuel Type': 'Petrol/Diesel',
        'Transmission': 'Manual',
        'Air Conditioning': 'Yes',
        'GPS Tracking': 'Yes',
      },
    },
    'ertiga': {
      name: 'Maruti Ertiga',
      image: 'https://images.unsplash.com/photo-1758411898310-ada9284a3086?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXYlMjBjYXIlMjByZW50YWwlMjB3aGl0ZXxlbnwxfHx8fDE3NzM0MTEyOTJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      seating: 6,
      luggage: 3,
      ac: true,
      pricePerKm: '₹15/km',
      description: 'A versatile MPV perfect for medium-sized groups, offering comfort and affordability.',
      features: [
        'Spacious 6-seater configuration',
        'Comfortable middle and rear seats',
        'Good luggage space',
        'Efficient AC system',
        'Music system',
        'Power steering',
        'Safety features',
        'Well-maintained',
      ],
      specifications: {
        'Seating Capacity': '6 passengers',
        'Luggage Capacity': '3 large bags',
        'Fuel Type': 'Petrol/CNG',
        'Transmission': 'Manual',
        'Air Conditioning': 'Yes',
        'GPS Tracking': 'Yes',
      },
    },
    'tempo': {
      name: 'Tempo Traveller 12 Seater',
      image: 'https://images.unsplash.com/photo-1552561018-5fea54c08479?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBtaW5pdmFuJTIwcGFzc2VuZ2VyfGVufDF8fHx8MTc3MzQxMTI5M3ww&ixlib=rb-4.1.0&q=80&w=1080',
      seating: 12,
      luggage: 8,
      ac: true,
      pricePerKm: '₹25/km',
      description: 'Ideal for large groups and families, the Tempo Traveller offers comfortable seating with ample space.',
      features: [
        'Spacious seating for 12 passengers',
        'Push-back seats for comfort',
        'Large luggage storage',
        'Powerful AC',
        'Music system',
        'Reading lights',
        'Experienced group drivers',
        'First aid kit',
      ],
      specifications: {
        'Seating Capacity': '12 passengers',
        'Luggage Capacity': '8 large bags',
        'Fuel Type': 'Diesel',
        'Transmission': 'Manual',
        'Air Conditioning': 'Yes',
        'GPS Tracking': 'Yes',
      },
    },
  };

  const vehicle = vehicleDetails[id as keyof typeof vehicleDetails];

  if (!vehicle) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl mb-4">Vehicle Not Found</h1>
          <Button asChild>
            <Link to="/vehicles">View All Vehicles</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-96 bg-muted">
        <img
          src={vehicle.image}
          alt={vehicle.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/30" />
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-5xl text-white mb-4">{vehicle.name}</h1>
            <div className="flex flex-wrap gap-4 text-white">
              <div className="flex items-center space-x-2">
                <Users className="w-5 h-5" />
                <span>{vehicle.seating} Seater</span>
              </div>
              <div className="text-2xl">•</div>
              <div className="flex items-center space-x-2">
                <Wind className="w-5 h-5" />
                <span>{vehicle.ac ? 'AC' : 'Non-AC'}</span>
              </div>
              <div className="text-2xl">•</div>
              <div className="flex items-center space-x-2">
                <span className="text-2xl">{vehicle.pricePerKm}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Details */}
            <div className="lg:col-span-2 space-y-8">
              {/* Overview */}
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-2xl mb-4">Overview</h2>
                  <p className="text-muted-foreground leading-relaxed">{vehicle.description}</p>
                </CardContent>
              </Card>

              {/* Specifications */}
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-2xl mb-6">Specifications</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {Object.entries(vehicle.specifications).map(([key, value]) => (
                      <div key={key} className="flex items-center justify-between py-3 border-b">
                        <span className="text-muted-foreground">{key}</span>
                        <span className="">{value}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Features */}
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-2xl mb-6">Features & Amenities</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {vehicle.features.map((feature, index) => (
                      <div key={index} className="flex items-start space-x-2">
                        <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Safety & Comfort */}
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-2xl mb-6">Safety & Comfort</h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center">
                      <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                        <Shield className="w-8 h-8 text-primary" />
                      </div>
                      <h3 className="text-lg mb-2">Safety First</h3>
                      <p className="text-sm text-muted-foreground">
                        Regular safety checks and maintenance
                      </p>
                    </div>
                    <div className="text-center">
                      <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                        <Users className="w-8 h-8 text-primary" />
                      </div>
                      <h3 className="text-lg mb-2">Comfort</h3>
                      <p className="text-sm text-muted-foreground">
                        Spacious and comfortable seating
                      </p>
                    </div>
                    <div className="text-center">
                      <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                        <Gauge className="w-8 h-8 text-primary" />
                      </div>
                      <h3 className="text-lg mb-2">Performance</h3>
                      <p className="text-sm text-muted-foreground">
                        Well-maintained vehicles for smooth rides
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Column - Booking */}
            <div>
              <Card className="sticky top-24">
                <CardContent className="p-6">
                  <div className="text-center mb-6">
                    <p className="text-sm text-muted-foreground mb-2">Starting from</p>
                    <p className="text-4xl text-primary mb-1">{vehicle.pricePerKm}</p>
                    <p className="text-sm text-muted-foreground">per kilometer</p>
                  </div>

                  <div className="space-y-3 mb-6">
                    <div className="flex items-center space-x-3 p-3 bg-muted/50 rounded-lg">
                      <Users className="w-5 h-5 text-primary" />
                      <div>
                        <p className="text-xs text-muted-foreground">Seating</p>
                        <p className="text-sm">{vehicle.seating} People</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 p-3 bg-muted/50 rounded-lg">
                      <Briefcase className="w-5 h-5 text-primary" />
                      <div>
                        <p className="text-xs text-muted-foreground">Luggage</p>
                        <p className="text-sm">{vehicle.luggage} Bags</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 p-3 bg-muted/50 rounded-lg">
                      <Wind className="w-5 h-5 text-primary" />
                      <div>
                        <p className="text-xs text-muted-foreground">AC</p>
                        <p className="text-sm">{vehicle.ac ? 'Available' : 'Not Available'}</p>
                      </div>
                    </div>
                  </div>

                  <Button size="lg" className="w-full mb-3" asChild>
                    <Link to="/contact">Book Now</Link>
                  </Button>

                  <a
                    href={`https://wa.me/919175931544?text=${encodeURIComponent(`I'm interested in booking a ${vehicle.name}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                  >
                    <Button size="lg" variant="outline" className="w-full">
                      💬 Chat on WhatsApp
                    </Button>
                  </a>

                  <div className="mt-6 pt-6 border-t">
                    <p className="text-sm text-muted-foreground mb-3">Rental Terms:</p>
                    <ul className="text-xs text-muted-foreground space-y-1">
                      <li>• Minimum 250 km per day</li>
                      <li>• Driver allowance included</li>
                      <li>• Toll & parking included</li>
                      <li>• Extra km charges apply</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
