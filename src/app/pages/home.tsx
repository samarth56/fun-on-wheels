import { Link } from 'react-router';
import { Button } from '../components/ui/button';
import { BookingForm } from '../components/booking-form';
import { PackageCard } from '../components/package-card';
import { VehicleCard } from '../components/vehicle-card';
import { TestimonialCard } from '../components/testimonial-card';
import { 
  Shield, 
  DollarSign, 
  Car, 
  Clock, 
  MapPin,
  Sun,
  Calendar,
  Map
} from 'lucide-react';

export function HomePage() {
  const packages = [
    {
      id: 'shirdi-shani-nashik',
      name: 'Shirdi - Shani Shingnapur - Nashik',
      image: 'https://images.unsplash.com/photo-1719465236914-71562b2c59dd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXNoaWslMjB0ZW1wbGUlMjBtYWhhcmFzaHRyYXxlbnwxfHx8fDE3NzM0MTEyODh8MA&ixlib=rb-4.1.0&q=80&w=1080',
      duration: '1 Day Tour',
      price: '₹4,500',
      description: 'Visit three sacred destinations in one day with comfortable travel',
      destinations: ['Shirdi', 'Shani Shingnapur', 'Nashik'],
    },
    {
      id: 'shirdi-trimbakeshwar',
      name: 'Shirdi - Trimbakeshwar Temple',
      image: 'https://images.unsplash.com/photo-1761144476959-3bc0f8f21adb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB0ZW1wbGUlMjBhcmNoaXRlY3R1cmUlMjBwaWxncmltYWdlfGVufDF8fHx8MTc3MzQxMTI4NXww&ixlib=rb-4.1.0&q=80&w=1080',
      duration: '1 Day Tour',
      price: '₹3,800',
      description: 'Experience divine blessings at Trimbakeshwar Jyotirlinga',
      destinations: ['Shirdi', 'Trimbakeshwar'],
    },
    {
      id: 'ajanta-ellora',
      name: 'Ajanta & Ellora Cave Tour',
      image: 'https://images.unsplash.com/photo-1751964383659-27cd4c303bdb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmNpZW50JTIwY2F2ZXMlMjBpbmRpYSUyMHJvY2t8ZW58MXx8fHwxNzczNDExMjkzfDA&ixlib=rb-4.1.0&q=80&w=1080',
      duration: '2 Days / 1 Night',
      price: '₹8,500',
      description: 'Explore UNESCO World Heritage Sites with expert guides',
      destinations: ['Ajanta Caves', 'Ellora Caves', 'Daulatabad Fort'],
    },
    {
      id: 'mumbai-shirdi',
      name: 'Mumbai to Shirdi Package',
      image: 'https://images.unsplash.com/photo-1667849521367-61c7f5662163?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdW1iYWklMjBnYXRld2F5JTIwaW5kaWF8ZW58MXx8fHwxNzczNDExMjg5fDA&ixlib=rb-4.1.0&q=80&w=1080',
      duration: '2 Days / 1 Night',
      price: '₹9,999',
      description: 'Complete package with pickup from Mumbai airport',
      destinations: ['Mumbai', 'Shirdi', 'Shani Shingnapur'],
    },
  ];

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
      id: 'tempo',
      name: 'Tempo Traveller',
      image: 'https://images.unsplash.com/photo-1552561018-5fea54c08479?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBtaW5pdmFuJTIwcGFzc2VuZ2VyfGVufDF8fHx8MTc3MzQxMTI5M3ww&ixlib=rb-4.1.0&q=80&w=1080',
      seating: 12,
      luggage: 8,
      ac: true,
      pricePerKm: '₹25/km',
    },
  ];

  const testimonials = [
    {
      name: 'Rajesh Kumar',
      location: 'Mumbai',
      review: 'Excellent service! The driver was polite and knowledgeable. Our Shirdi trip was smooth and comfortable. Highly recommended!',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1772179460076-2d84c0b9c938?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB0b3VyaXN0JTIwZmFtaWx5JTIwaGFwcHl8ZW58MXx8fHwxNzczNDExMjg4fDA&ixlib=rb-4.1.0&q=80&w=400',
    },
    {
      name: 'Priya Sharma',
      location: 'Pune',
      review: 'Very professional and affordable. The vehicle was clean and well-maintained. Perfect for our family pilgrimage.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1772179460076-2d84c0b9c938?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB0b3VyaXN0JTIwZmFtaWx5JTIwaGFwcHl8ZW58MXx8fHwxNzczNDExMjg4fDA&ixlib=rb-4.1.0&q=80&w=400',
    },
    {
      name: 'Amit Patel',
      location: 'Nashik',
      review: 'Best travel agency in Shirdi! They arranged everything perfectly for our Ajanta-Ellora tour. Will book again!',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1772179460076-2d84c0b9c938?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB0b3VyaXN0JTIwZmFtaWx5JTIwaGFwcHl8ZW58MXx8fHwxNzczNDExMjg4fDA&ixlib=rb-4.1.0&q=80&w=400',
    },
  ];

  const features = [
    {
      icon: Shield,
      title: 'Experienced Drivers',
      description: 'Professional, licensed drivers with local knowledge',
    },
    {
      icon: DollarSign,
      title: 'Affordable Pricing',
      description: 'Transparent pricing with no hidden charges',
    },
    {
      icon: Car,
      title: 'Clean Vehicles',
      description: 'Well-maintained, sanitized, and comfortable vehicles',
    },
    {
      icon: Clock,
      title: '24/7 Support',
      description: 'Round-the-clock customer service and assistance',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1708684939578-38c1ba0bbc7f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaGlyZGklMjBzYWklMjBiYWJhJTIwdGVtcGxlJTIwc3Vuc2V0fGVufDF8fHx8MTc3MzQxMTI4NXww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Shirdi Sai Baba Temple"
            className="w-full h-full object-cover animate-[scale_20s_ease-in-out_infinite_alternate]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/50" />
        </div>
        
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto animate-[fadeIn_1s_ease-in]">
          <h1 className="text-5xl md:text-6xl mb-6">
            Comfortable & Trusted Travel Services from Shirdi
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-200">
            Taxi Services | Pilgrimage Packages | Local Sightseeing | Airport Transfers
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-lg px-8" asChild>
              <Link to="/contact">Book Now</Link>
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 bg-white/10 hover:bg-white/20 text-white border-white" asChild>
              <Link to="/packages">View Packages</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Quick Booking Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="mb-8">
                <h2 className="text-4xl mb-4">Plan Your Sacred Journey</h2>
                <p className="text-muted-foreground text-lg">
                  Experience divine blessings with our comfortable and reliable travel services. 
                  We specialize in pilgrimage tours from Shirdi to nearby temples and destinations.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-4 p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <feature.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg mb-1">{feature.title}</h3>
                      <p className="text-sm text-muted-foreground">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <BookingForm />
            </div>
          </div>
        </div>
      </section>

      {/* Popular Packages */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl mb-4">Popular Tour Packages</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Discover our specially curated pilgrimage packages to sacred destinations
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {packages.map((pkg) => (
              <PackageCard key={pkg.id} {...pkg} />
            ))}
          </div>

          <div className="text-center">
            <Button size="lg" variant="outline" asChild>
              <Link to="/packages">View All Packages</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Vehicles Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl mb-4">Our Fleet</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Choose from our range of well-maintained, comfortable vehicles
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {vehicles.map((vehicle) => (
              <VehicleCard key={vehicle.id} {...vehicle} />
            ))}
          </div>

          <div className="text-center">
            <Button size="lg" variant="outline" asChild>
              <Link to="/vehicles">View All Vehicles</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl mb-4">What Our Customers Say</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Read experiences from our satisfied pilgrims
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} {...testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* Temple Guide Section */}
      <section className="py-16 px-4 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl mb-4">Shirdi Travel Guide</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Essential information for your pilgrimage
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow">
              <Sun className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-xl mb-3">Best Time to Visit</h3>
              <p className="text-muted-foreground">
                October to March is ideal for visiting Shirdi. The weather is pleasant for temple visits and sightseeing.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow">
              <Calendar className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-xl mb-3">Temple Timings</h3>
              <p className="text-muted-foreground">
                Shirdi Sai Baba Temple is open from 4:00 AM to 11:00 PM daily. Darshan timings vary throughout the day.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow">
              <Map className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-xl mb-3">Nearby Attractions</h3>
              <p className="text-muted-foreground">
                Shani Shingnapur (70km), Nashik (90km), Trimbakeshwar (110km), Ajanta-Ellora Caves (220km).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-primary to-secondary text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl mb-6">Ready to Begin Your Spiritual Journey?</h2>
          <p className="text-xl mb-8 text-white/90">
            Book your pilgrimage tour today and experience divine blessings with comfort and convenience
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="outline" className="bg-white text-primary hover:bg-white/90 text-lg px-8" asChild>
              <Link to="/contact">Contact Us</Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 text-lg px-8" asChild>
              <a href="tel:+919175931544">📞 Call Now</a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}