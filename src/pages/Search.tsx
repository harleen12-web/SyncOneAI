import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search as SearchIcon, Filter, X, MapPin } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import ParkingCard from '@/components/ParkingCard';
import FloatingNav from '@/components/FloatingNav';
import { mockParkingSpaces } from '@/lib/mockData';
import Starfield from '@/components/Starfield';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';

const Search = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [priceRange, setPriceRange] = useState([0, 200]);
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);

  const features = ['EV Charging', 'Covered', '24x7', 'CCTV', 'Gated', 'Valet'];

  const filteredSpaces = mockParkingSpaces.filter(space => {
    const matchesSearch = space.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         space.address.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPrice = space.pricePerHour >= priceRange[0] && space.pricePerHour <= priceRange[1];
    const matchesFeatures = selectedFeatures.length === 0 ||
                           selectedFeatures.every(f => space.features.includes(f));
    
    return matchesSearch && matchesPrice && matchesFeatures;
  });

  return (
    <div className="relative min-h-screen pb-24">
      <Starfield />
      
      <div className="relative z-10">
        {/* Header */}
        <header className="sticky top-0 z-20 glass-card p-4 space-y-4">
          <div className="flex items-center gap-3">
            <Button
              size="icon"
              variant="ghost"
              onClick={() => navigate('/home')}
              className="rounded-full"
            >
              <X className="h-5 w-5" />
            </Button>
            
            <div className="relative flex-1">
              <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Search location..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-background/50 border-border"
                autoFocus
              />
            </div>

            <Sheet>
              <SheetTrigger asChild>
                <Button
                  size="icon"
                  variant="outline"
                  className="rounded-full border-primary/30 btn-glow"
                >
                  <Filter className="h-5 w-5 text-primary" />
                </Button>
              </SheetTrigger>
              <SheetContent side="bottom" className="glass-card border-border">
                <SheetHeader>
                  <SheetTitle>Filters</SheetTitle>
                  <SheetDescription>Refine your parking search</SheetDescription>
                </SheetHeader>
                
                <div className="space-y-6 mt-6">
                  <div>
                    <label className="text-sm font-medium mb-3 block">
                      Price Range: ₹{priceRange[0]} - ₹{priceRange[1]}/hr
                    </label>
                    <Slider
                      value={priceRange}
                      onValueChange={setPriceRange}
                      max={200}
                      step={10}
                      className="mt-2"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-3 block">Features</label>
                    <div className="grid grid-cols-2 gap-3">
                      {features.map((feature) => (
                        <label
                          key={feature}
                          className="flex items-center gap-2 cursor-pointer"
                        >
                          <Checkbox
                            checked={selectedFeatures.includes(feature)}
                            onCheckedChange={(checked) => {
                              if (checked) {
                                setSelectedFeatures([...selectedFeatures, feature]);
                              } else {
                                setSelectedFeatures(selectedFeatures.filter(f => f !== feature));
                              }
                            }}
                          />
                          <span className="text-sm">{feature}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <Button
                    onClick={() => {
                      setSelectedFeatures([]);
                      setPriceRange([0, 200]);
                    }}
                    variant="outline"
                    className="w-full"
                  >
                    Clear Filters
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </header>

        {/* Results */}
        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              {filteredSpaces.length} spaces found
            </p>
            <Button
              variant="ghost"
              size="sm"
              className="text-primary hover:text-primary/80"
            >
              <MapPin className="h-4 w-4 mr-1" />
              Map View
            </Button>
          </div>

          {filteredSpaces.length > 0 ? (
            <div className="grid gap-4">
              {filteredSpaces.map((space) => (
                <ParkingCard
                  key={space.id}
                  space={space}
                  onBookClick={() => navigate(`/booking/${space.id}`)}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 space-y-4">
              <div className="w-24 h-24 mx-auto rounded-full glass-card flex items-center justify-center">
                <SearchIcon className="h-12 w-12 text-muted-foreground" />
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">No spaces found</h3>
                <p className="text-sm text-muted-foreground">
                  Try adjusting your filters or search query
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      <FloatingNav />
    </div>
  );
};

export default Search;
