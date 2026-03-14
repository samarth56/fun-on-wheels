import { Link } from 'react-router';
import { Users, Briefcase, Wind, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardFooter } from './ui/card';
import { Button } from './ui/button';

interface VehicleCardProps {
  id: string;
  name: string;
  image: string;
  seating: number;
  luggage: number;
  ac: boolean;
  pricePerKm: string;
}

export function VehicleCard({ id, name, image, seating, luggage, ac, pricePerKm }: VehicleCardProps) {
  return (
    <Card className="overflow-hidden group hover:shadow-xl transition-all duration-300">
      <div className="relative h-52 overflow-hidden bg-muted">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        {ac && (
          <div className="absolute top-4 right-4 bg-secondary text-white px-3 py-1 rounded-full text-sm flex items-center">
            <Wind className="w-3 h-3 mr-1" />
            AC
          </div>
        )}
      </div>
      <CardContent className="p-6">
        <h3 className="text-xl mb-4">{name}</h3>
        
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="flex items-center space-x-2">
            <Users className="w-5 h-5 text-primary" />
            <div>
              <p className="text-xs text-muted-foreground">Seating</p>
              <p className="text-sm">{seating} People</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Briefcase className="w-5 h-5 text-primary" />
            <div>
              <p className="text-xs text-muted-foreground">Luggage</p>
              <p className="text-sm">{luggage} Bags</p>
            </div>
          </div>
        </div>

        <div className="bg-muted p-3 rounded-lg">
          <p className="text-xs text-muted-foreground">Starting from</p>
          <p className="text-xl text-primary">{pricePerKm}</p>
        </div>
      </CardContent>
      <CardFooter className="p-6 pt-0">
        <Button asChild className="w-full group/btn">
          <Link to={`/vehicles/${id}`}>
            Book Now
            <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
