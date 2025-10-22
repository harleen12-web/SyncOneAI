import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Navigation } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import ParkingCard from '@/components/ParkingCard';
import FloatingNav from '@/components/FloatingNav';
import { mockParkingSpaces } from '@/lib/mockData';
import Starfield from '@/components/Starfield';

const Home = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const nearbySpaces = mockParkingSpaces.slice(0, 3);

  return (
    <div className="relative min-h-screen pb-24">
      <Starfield />
      
      <div className="relative z-10">
        {/* Header */}
        <header className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">
                Park<span className="text-primary">Share</span>
              </h1>
              <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                <MapPin className="h-3 w-3" />
                New Delhi, India
              </p>
            </div>
            <Button
              size="icon"
              variant="outline"
              className="rounded-full border-primary/30 hover:bg-primary/10 btn-glow"
            >
              <Navigation className="h-5 w-5 text-primary" />
            </Button>
          </div>

          {/* Search Bar */}
          <div className="relative glass-card">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search location or parking space..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-transparent border-none focus-visible:ring-0 focus-visible:ring-offset-0"
              onFocus={() => navigate('/search')}
            />
          </div>
        </header>

        {/* Map Section */}
        <div className="px-6 mb-6">
          <div 
            className="relative h-64 rounded-2xl overflow-hidden glass-card cursor-pointer group"
            onClick={() => navigate('/search')}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center space-y-2">
                <MapPin className="h-12 w-12 text-primary mx-auto animate-bounce" />
                <p className="text-sm font-medium">Tap to view map</p>
                <p className="text-xs text-muted-foreground">Find parking spaces nearby</p>
              </div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
        </div>

        {/* Quick Stats */}
        <div className="px-6 mb-6">
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: 'Available', value: '150+', color: 'text-success' },
              { label: 'Cities', value: '12', color: 'text-primary' },
              { label: 'Saved', value: '₹2.4k', color: 'text-warning' }
            ].map((stat) => (
              <div key={stat.label} className="glass-card p-4 text-center">
                <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
                <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Nearby Spaces */}
        <div className="px-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Nearby Spaces</h2>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/search')}
              className="text-primary hover:text-primary/80"
            >
              View All
            </Button>
          </div>

          <div className="grid gap-4">
            {nearbySpaces.map((space) => (
              <ParkingCard
                key={space.id}
                space={space}
                onBookClick={() => navigate(`/booking/${space.id}`)}
              />
            ))}
          </div>
        </div>
      </div>

      <FloatingNav />
    </div>
  );
};

export default Home;
