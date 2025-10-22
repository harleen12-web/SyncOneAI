import { MapPin, Star, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ParkingSpace } from '@/lib/mockData';

interface ParkingCardProps {
  space: ParkingSpace;
  onBookClick?: () => void;
}

const ParkingCard = ({ space, onBookClick }: ParkingCardProps) => {
  return (
    <div className="glass-card overflow-hidden hover:scale-[1.02] transition-transform duration-300 animate-slide-up">
      <div className="relative h-40 overflow-hidden">
        <img src={space.image} alt={space.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
        <div className="absolute top-3 right-3 px-3 py-1 rounded-full glass-card">
          <span className="text-sm font-bold text-primary">₹{space.pricePerHour}/hr</span>
        </div>
      </div>

      <div className="p-4 space-y-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h3 className="font-semibold text-lg">{space.name}</h3>
            <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
              <MapPin className="h-3 w-3" />
              <span className="line-clamp-1">{space.address}</span>
            </div>
          </div>
          {space.hostVerified && (
            <Shield className="h-5 w-5 text-primary flex-shrink-0 ml-2" />
          )}
        </div>

        <div className="flex items-center gap-2 text-sm">
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-warning text-warning" />
            <span className="font-medium">{space.rating}</span>
            <span className="text-muted-foreground">({space.reviews})</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {space.features.slice(0, 3).map((feature) => (
            <span
              key={feature}
              className="px-2 py-1 rounded-full text-xs bg-primary/10 text-primary border border-primary/20"
            >
              {feature}
            </span>
          ))}
        </div>

        {onBookClick && (
          <Button
            onClick={onBookClick}
            className="w-full bg-gradient-to-r from-primary to-secondary hover:opacity-90 transition-opacity font-semibold tracking-wide btn-glow"
          >
            BOOK NOW
          </Button>
        )}
      </div>
    </div>
  );
};

export default ParkingCard;
