import { Award, Users, MapPin, Heart, Shield, Clock } from 'lucide-react';

export function AboutPage() {
  const stats = [
    { icon: Users, label: 'Happy Customers', value: '10,000+' },
    { icon: MapPin, label: 'Trips Completed', value: '15,000+' },
    { icon: Award, label: 'Years of Service', value: '12+' },
    { icon: Heart, label: 'Customer Rating', value: '4.9/5' },
  ];

  const values = [
    {
      icon: Shield,
      title: 'Trust & Reliability',
      description: 'We have built our reputation on trust, transparency, and reliable service over the years.',
    },
    {
      icon: Heart,
      title: 'Customer First',
      description: 'Your comfort, safety, and satisfaction are our top priorities in every journey.',
    },
    {
      icon: Clock,
      title: 'Punctuality',
      description: 'We value your time and ensure timely pickups and adherence to schedules.',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Header Banner */}
      <section className="relative h-80 flex items-center justify-center bg-gradient-to-r from-primary to-secondary">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-5xl mb-4">About Us</h1>
          <p className="text-xl max-w-2xl mx-auto">
            Your trusted travel partner in Shirdi since 2014
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl mb-6">Welcome to FUN on Wheels Tours & Travels</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Established in 2014, FUN on Wheels Tours & Travels has been proudly serving pilgrims 
              and tourists visiting the holy town of Shirdi. Located near the revered Sai Baba Temple, 
              we have dedicated ourselves to providing comfortable, safe, and reliable travel services 
              to thousands of devotees from across India and abroad.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="relative h-80 rounded-lg overflow-hidden shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1708684939578-38c1ba0bbc7f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaGlyZGklMjBzYWklMjBiYWJhJTIwdGVtcGxlJTIwc3Vuc2V0fGVufDF8fHx8MTc3MzQxMTI4NXww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Shirdi Sai Baba Temple"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col justify-center space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                What started as a small taxi service has grown into one of Shirdi's most trusted 
                travel agencies. Our founder, inspired by the teachings of Sai Baba, envisioned 
                creating a service that would help devotees experience their pilgrimage with peace 
                and comfort.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Today, we operate a fleet of well-maintained vehicles and employ experienced drivers 
                who are not just professionals but also local experts familiar with every temple, 
                route, and destination in and around Shirdi.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                  <stat.icon className="w-8 h-8 text-primary" />
                </div>
                <p className="text-4xl mb-2">{stat.value}</p>
                <p className="text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-md border-t-4 border-primary">
              <h3 className="text-2xl mb-4">Our Mission</h3>
              <p className="text-muted-foreground leading-relaxed">
                To provide safe, comfortable, and affordable travel services that enhance the 
                spiritual journey of every pilgrim visiting Shirdi and nearby sacred destinations. 
                We strive to make every trip memorable through our commitment to excellence and 
                customer satisfaction.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-md border-t-4 border-secondary">
              <h3 className="text-2xl mb-4">Our Vision</h3>
              <p className="text-muted-foreground leading-relaxed">
                To become the most trusted and preferred travel partner for pilgrims and tourists 
                in Maharashtra, recognized for our integrity, service quality, and contribution to 
                making spiritual tourism accessible to all. We aim to expand our services while 
                maintaining the personal touch that defines us.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 px-4 bg-muted/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl text-center mb-12">Our Core Values</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white p-8 rounded-lg shadow-md text-center hover:shadow-xl transition-shadow">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                  <value.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl mb-3">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl text-center mb-12">Why Travelers Trust Us</h2>
          
          <div className="space-y-6">
            <div className="flex items-start space-x-4 p-6 bg-white rounded-lg shadow-md">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white flex-shrink-0 mt-1">
                ✓
              </div>
              <div>
                <h3 className="text-lg mb-2">Local Expertise</h3>
                <p className="text-muted-foreground">
                  Our drivers are Shirdi locals with deep knowledge of temples, timings, best routes, 
                  and local customs. They serve as both drivers and informal guides.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4 p-6 bg-white rounded-lg shadow-md">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white flex-shrink-0 mt-1">
                ✓
              </div>
              <div>
                <h3 className="text-lg mb-2">Transparent Pricing</h3>
                <p className="text-muted-foreground">
                  No hidden charges, no surprises. All our packages include toll taxes, parking, 
                  and driver allowances. What you see is what you pay.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4 p-6 bg-white rounded-lg shadow-md">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white flex-shrink-0 mt-1">
                ✓
              </div>
              <div>
                <h3 className="text-lg mb-2">24/7 Customer Support</h3>
                <p className="text-muted-foreground">
                  Our customer service team is available round the clock to assist you with bookings, 
                  queries, or any support you need during your journey.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4 p-6 bg-white rounded-lg shadow-md">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white flex-shrink-0 mt-1">
                ✓
              </div>
              <div>
                <h3 className="text-lg mb-2">Flexible Customization</h3>
                <p className="text-muted-foreground">
                  Every pilgrimage is unique. We offer customizable packages to suit your schedule, 
                  budget, and specific requirements.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-primary to-secondary text-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl mb-4">Join Thousands of Satisfied Pilgrims</h2>
          <p className="text-xl mb-8">
            Experience the FUN on Wheels difference on your next spiritual journey
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="inline-block bg-white text-primary px-8 py-3 rounded-md hover:bg-white/90 transition-colors"
            >
              Book Your Trip
            </a>
            <a
              href="tel:+919175931544"
              className="inline-block border-2 border-white text-white px-8 py-3 rounded-md hover:bg-white/10 transition-colors"
            >
              Call Us Now
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
