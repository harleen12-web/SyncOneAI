import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, MapPin, Star, Shield, Clock, Calendar, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { mockParkingSpaces } from '@/lib/mockData';
import Starfield from '@/components/Starfield';
import { toast } from 'sonner';

const BookingDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const space = mockParkingSpaces.find(s => s.id === id);
  const [hours, setHours] = useState(2);
  const [showSuccess, setShowSuccess] = useState(false);

  if (!space) {
    return <div>Space not found</div>;
  }

  const totalPrice = space.pricePerHour * hours;

  const handleBooking = () => {
    setShowSuccess(true);
    setTimeout(() => {
      toast.success('Booking Confirmed! 🎉');
      navigate('/bookings');
    }, 2000);
  };

  if (showSuccess) {
    return (
      <div className="relative min-h-screen flex items-center justify-center">
        <Starfield />
        <div className="relative z-10 text-center space-y-6 animate-slide-up">
          <div className="w-24 h-24 mx-auto rounded-full bg-success/20 flex items-center justify-center animate-scale-in">
            <Check className="h-12 w-12 text-success" />
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-2">Booking Confirmed!</h2>
            <p className="text-muted-foreground">Your parking space is reserved</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen pb-32">
      <Starfield />
      
      <div className="relative z-10">
        {/* Header Image */}
        <div className="relative h-64">
          <img src={space.image} alt={space.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
          
          <Button
            size="icon"
            variant="ghost"
            onClick={() => navigate(-1)}
            className="absolute top-4 left-4 rounded-full glass-card"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>

          <div className="absolute bottom-4 left-4 right-4">
            <h1 className="text-2xl font-bold mb-1">{space.name}</h1>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4" />
              <span>{space.address}, {space.city}</span>
            </div>
          </div>
        </div>

        {/* Details Section */}
        <div className="p-6 space-y-6">
          {/* Host Info */}
          <div className="glass-card p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                <span className="text-lg font-bold text-primary">
                  {space.hostName.charAt(0)}
                </span>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-semibold">{space.hostName}</span>
                  {space.hostVerified && (
                    <Shield className="h-4 w-4 text-primary" />
                  )}
                </div>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Star className="h-3 w-3 fill-warning text-warning" />
                  <span>{space.rating} ({space.reviews} reviews)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Features */}
          <div>
            <h3 className="font-semibold mb-3">Features</h3>
            <div className="flex flex-wrap gap-2">
              {space.features.map((feature) => (
                <span
                  key={feature}
                  className="px-4 py-2 rounded-full glass-card text-sm border border-primary/30"
                >
                  {feature}
                </span>
              ))}
            </div>
          </div>

          {/* Description */}
          <div>
            <h3 className="font-semibold mb-2">Description</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {space.description}
            </p>
          </div>

          {/* Duration Selector */}
          <div>
            <h3 className="font-semibold mb-3">Booking Duration</h3>
            <div className="glass-card p-4 space-y-4">
              <div className="flex items-center gap-4">
                <Clock className="h-5 w-5 text-primary" />
                <span className="text-sm text-muted-foreground">Select hours:</span>
              </div>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 6, 8].map((h) => (
                  <button
                    key={h}
                    onClick={() => setHours(h)}
                    className={`flex-1 py-2 rounded-lg transition-all ${
                      hours === h
                        ? 'bg-gradient-to-r from-primary to-secondary text-white font-semibold'
                        : 'glass-card hover:border-primary/50'
                    }`}
                  >
                    {h}h
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Price Summary */}
          <div className="glass-card p-4 space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Rate per hour</span>
              <span className="font-medium">₹{space.pricePerHour}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Duration</span>
              <span className="font-medium">{hours} hours</span>
            </div>
            <div className="border-t border-border pt-3 flex justify-between">
              <span className="font-semibold">Total Amount</span>
              <span className="text-2xl font-bold text-primary">₹{totalPrice}</span>
            </div>
          </div>
        </div>

        {/* Booking Button */}
        <div className="fixed bottom-0 left-0 right-0 p-6 glass-card border-t border-border">
          <Button
            onClick={handleBooking}
            className="w-full h-14 bg-gradient-to-r from-primary to-secondary hover:opacity-90 transition-opacity font-semibold tracking-wide text-lg btn-glow"
          >
            CONFIRM BOOKING
          </Button>
        </div>
      </div>
    </div>
  );
};

export default BookingDetails;
