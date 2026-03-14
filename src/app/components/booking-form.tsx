import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

export function BookingForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    pickup: '',
    date: '',
    service: '',
    passengers: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    const message = `New Booking Request:\nName: ${formData.name}\nPhone: ${formData.phone}\nPickup: ${formData.pickup}\nDate: ${formData.date}\nService: ${formData.service}\nPassengers: ${formData.passengers}`;
    const whatsappUrl = `https://wa.me/919175931544?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <Card className="shadow-xl">
      <CardHeader className="bg-gradient-to-r from-primary to-secondary text-white">
        <CardTitle className="text-center">Quick Booking</CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="name">Full Name</Label>
            <Input
              id="name"
              type="text"
              placeholder="Enter your name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
          </div>

          <div>
            <Label htmlFor="phone">Phone Number</Label>
            <Input
              id="phone"
              type="tel"
              placeholder="+91 XXXXX XXXXX"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              required
            />
          </div>

          <div>
            <Label htmlFor="pickup">Pickup Location</Label>
            <Input
              id="pickup"
              type="text"
              placeholder="Enter pickup location"
              value={formData.pickup}
              onChange={(e) => setFormData({ ...formData, pickup: e.target.value })}
              required
            />
          </div>

          <div>
            <Label htmlFor="date">Travel Date</Label>
            <Input
              id="date"
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              required
            />
          </div>

          <div>
            <Label htmlFor="service">Select Service</Label>
            <Select value={formData.service} onValueChange={(value) => setFormData({ ...formData, service: value })}>
              <SelectTrigger>
                <SelectValue placeholder="Choose a service" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="taxi">Taxi Service</SelectItem>
                <SelectItem value="shirdi-shani">Shirdi - Shani Shingnapur</SelectItem>
                <SelectItem value="shirdi-nashik">Shirdi - Nashik - Trimbakeshwar</SelectItem>
                <SelectItem value="ajanta-ellora">Ajanta & Ellora Caves</SelectItem>
                <SelectItem value="mumbai-shirdi">Mumbai to Shirdi</SelectItem>
                <SelectItem value="custom">Custom Package</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="passengers">Number of Passengers</Label>
            <Input
              id="passengers"
              type="number"
              min="1"
              max="20"
              placeholder="Enter number"
              value={formData.passengers}
              onChange={(e) => setFormData({ ...formData, passengers: e.target.value })}
              required
            />
          </div>

          <Button type="submit" className="w-full">
            Book Now
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
