import { Star } from 'lucide-react';
import { Card, CardContent } from './ui/card';

interface TestimonialCardProps {
  name: string;
  location: string;
  review: string;
  rating: number;
  image: string;
}

export function TestimonialCard({ name, location, review, rating, image }: TestimonialCardProps) {
  return (
    <Card className="h-full">
      <CardContent className="p-6">
        <div className="flex items-center space-x-4 mb-4">
          <img
            src={image}
            alt={name}
            className="w-12 h-12 rounded-full object-cover"
          />
          <div>
            <h4 className="text-base">{name}</h4>
            <p className="text-sm text-muted-foreground">{location}</p>
          </div>
        </div>
        
        <div className="flex space-x-1 mb-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 ${
                i < rating ? 'fill-secondary text-secondary' : 'text-gray-300'
              }`}
            />
          ))}
        </div>

        <p className="text-sm text-muted-foreground italic">"{review}"</p>
      </CardContent>
    </Card>
  );
}
