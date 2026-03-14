import { Link } from 'react-router';
import { Clock, MapPin, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardFooter } from './ui/card';
import { Button } from './ui/button';

interface PackageCardProps {
  id: string;
  name: string;
  image: string;
  duration: string;
  price: string;
  description: string;
  destinations: string[];
}

export function PackageCard({ id, name, image, duration, price, description, destinations }: PackageCardProps) {
  return (
    <Card className="overflow-hidden group hover:shadow-xl transition-all duration-300">
      <div className="relative h-56 overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute top-4 right-4 bg-primary text-white px-3 py-1 rounded-full text-sm">
          {price}
        </div>
      </div>
      <CardContent className="p-6">
        <h3 className="text-xl mb-2">{name}</h3>
        <p className="text-muted-foreground text-sm mb-4">{description}</p>
        
        <div className="space-y-2">
          <div className="flex items-center text-sm text-muted-foreground">
            <Clock className="w-4 h-4 mr-2 text-primary" />
            <span>{duration}</span>
          </div>
          <div className="flex items-start text-sm text-muted-foreground">
            <MapPin className="w-4 h-4 mr-2 text-primary mt-0.5 flex-shrink-0" />
            <span>{destinations.join(', ')}</span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="p-6 pt-0">
        <Button asChild className="w-full group/btn">
          <Link to={`/packages/${id}`}>
            View Details
            <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
