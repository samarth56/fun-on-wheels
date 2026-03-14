import { useParams, Link } from 'react-router';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Clock, MapPin, Users, Car, Check, X } from 'lucide-react';

export function PackageDetailPage() {
  const { id } = useParams();

  // In a real app, you'd fetch this data based on the id
  const packageDetails = {
    'shirdi-shani-nashik': {
      name: 'Shirdi - Shani Shingnapur - Nashik',
      image: 'https://images.unsplash.com/photo-1719465236914-71562b2c59dd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXNoaWslMjB0ZW1wbGUlMjBtYWhhcmFzaHRyYXxlbnwxfHx8fDE3NzM0MTEyODh8MA&ixlib=rb-4.1.0&q=80&w=1080',
      duration: '1 Day Tour',
      price: '₹4,500',
      description: 'Experience the divine blessings of three sacred destinations in one comfortable day trip from Shirdi.',
      highlights: [
        'Visit Shirdi Sai Baba Temple',
        'Darshan at Shani Shingnapur',
        'Explore temples in Nashik',
        'Comfortable AC vehicle',
        'Experienced local driver',
      ],
      itinerary: [
        { time: '6:00 AM', activity: 'Pickup from Shirdi hotel/location' },
        { time: '6:30 AM', activity: 'Depart for Shani Shingnapur (70 km, 1.5 hours)' },
        { time: '8:00 AM', activity: 'Shani Shingnapur Temple darshan' },
        { time: '10:00 AM', activity: 'Depart for Nashik (90 km)' },
        { time: '12:00 PM', activity: 'Lunch break (on your own)' },
        { time: '1:00 PM', activity: 'Visit Trimbakeshwar Temple' },
        { time: '3:00 PM', activity: 'Nashik sightseeing - Panchavati, Kalaram Temple' },
        { time: '5:00 PM', activity: 'Return journey to Shirdi' },
        { time: '7:00 PM', activity: 'Drop at Shirdi hotel/location' },
      ],
      inclusions: [
        'AC vehicle (Sedan/SUV/Tempo as per group size)',
        'Professional driver',
        'All toll taxes and parking charges',
        'Fuel charges',
        'Driver allowance',
        'GST',
      ],
      exclusions: [
        'Meals and refreshments',
        'Entry fees to temples/monuments',
        'Personal expenses',
        'Accommodation',
        'Travel insurance',
        'Anything not mentioned in inclusions',
      ],
    },
    // You can add more package details here
  };

  const pkg = packageDetails[id as keyof typeof packageDetails];

  if (!pkg) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl mb-4">Package Not Found</h1>
          <Button asChild>
            <Link to="/packages">View All Packages</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-96">
        <img
          src={pkg.image}
          alt={pkg.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/30" />
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-5xl text-white mb-4">{pkg.name}</h1>
            <div className="flex flex-wrap gap-4 text-white">
              <div className="flex items-center space-x-2">
                <Clock className="w-5 h-5" />
                <span>{pkg.duration}</span>
              </div>
              <div className="text-2xl">•</div>
              <div className="flex items-center space-x-2">
                <span className="text-2xl">{pkg.price}</span>
                <span className="text-sm">per person</span>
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
                  <p className="text-muted-foreground leading-relaxed">{pkg.description}</p>
                </CardContent>
              </Card>

              {/* Highlights */}
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-2xl mb-4">Tour Highlights</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {pkg.highlights.map((highlight, index) => (
                      <div key={index} className="flex items-start space-x-2">
                        <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-muted-foreground">{highlight}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Itinerary */}
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-2xl mb-6">Day-wise Itinerary</h2>
                  <div className="space-y-4">
                    {pkg.itinerary.map((item, index) => (
                      <div key={index} className="flex items-start space-x-4 pb-4 border-b last:border-b-0 last:pb-0">
                        <div className="w-20 flex-shrink-0">
                          <span className="text-sm font-medium text-primary">{item.time}</span>
                        </div>
                        <div className="flex-1">
                          <p className="text-muted-foreground">{item.activity}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Inclusions & Exclusions */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-xl mb-4 flex items-center">
                      <Check className="w-5 h-5 text-primary mr-2" />
                      Inclusions
                    </h3>
                    <ul className="space-y-2">
                      {pkg.inclusions.map((item, index) => (
                        <li key={index} className="flex items-start space-x-2 text-sm text-muted-foreground">
                          <span className="text-primary mt-0.5">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-xl mb-4 flex items-center">
                      <X className="w-5 h-5 text-destructive mr-2" />
                      Exclusions
                    </h3>
                    <ul className="space-y-2">
                      {pkg.exclusions.map((item, index) => (
                        <li key={index} className="flex items-start space-x-2 text-sm text-muted-foreground">
                          <span className="text-destructive mt-0.5">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Right Column - Booking */}
            <div>
              <Card className="sticky top-24">
                <CardContent className="p-6">
                  <div className="text-center mb-6">
                    <p className="text-sm text-muted-foreground mb-2">Starting from</p>
                    <p className="text-4xl text-primary mb-1">{pkg.price}</p>
                    <p className="text-sm text-muted-foreground">per person</p>
                  </div>

                  <div className="space-y-3 mb-6">
                    <div className="flex items-center justify-between py-2 border-b">
                      <span className="text-sm text-muted-foreground">Duration</span>
                      <span className="text-sm">{pkg.duration}</span>
                    </div>
                    <div className="flex items-center justify-between py-2 border-b">
                      <span className="text-sm text-muted-foreground">Min. Persons</span>
                      <span className="text-sm">1</span>
                    </div>
                    <div className="flex items-center justify-between py-2">
                      <span className="text-sm text-muted-foreground">Vehicle Type</span>
                      <span className="text-sm">AC</span>
                    </div>
                  </div>

                  <Button size="lg" className="w-full mb-3" asChild>
                    <Link to="/contact">Book Now</Link>
                  </Button>

                  <a
                    href={`https://wa.me/919175931544?text=${encodeURIComponent(`I'm interested in the ${pkg.name} package`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                  >
                    <Button size="lg" variant="outline" className="w-full">
                      💬 Chat on WhatsApp
                    </Button>
                  </a>

                  <div className="mt-6 pt-6 border-t">
                    <p className="text-sm text-muted-foreground text-center">
                      Need customization? Contact us for tailored packages.
                    </p>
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
