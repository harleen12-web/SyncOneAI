import { useState } from 'react';
import { Plus, TrendingUp, Calendar, DollarSign, MapPin, Edit, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import FloatingNav from '@/components/FloatingNav';
import Starfield from '@/components/Starfield';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';

const Host = () => {
  const [isAddingSpace, setIsAddingSpace] = useState(false);

  const stats = [
    { label: 'Weekly Earnings', value: '₹3,240', icon: TrendingUp, color: 'text-success' },
    { label: 'Total Bookings', value: '48', icon: Calendar, color: 'text-primary' },
    { label: 'Active Listings', value: '3', icon: MapPin, color: 'text-warning' }
  ];

  const listings = [
    {
      id: '1',
      name: 'Premium Covered Parking',
      address: 'Connaught Place',
      rate: 80,
      status: 'active',
      image: 'https://images.unsplash.com/photo-1590674899484-d5640e854abe?w=400'
    }
  ];

  const handleAddSpace = () => {
    toast.success('Space added successfully! 🚀');
    setIsAddingSpace(false);
  };

  return (
    <div className="relative min-h-screen pb-24">
      <Starfield />
      
      <div className="relative z-10">
        <header className="p-6 space-y-4">
          <div>
            <h1 className="text-2xl font-bold">Host Dashboard</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Earn by Sharing Your Space
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3">
            {stats.map((stat) => (
              <div key={stat.label} className="glass-card p-4">
                <stat.icon className={`h-5 w-5 ${stat.color} mb-2`} />
                <div className={`text-xl font-bold ${stat.color}`}>{stat.value}</div>
                <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Earnings Chart Placeholder */}
          <div className="glass-card p-6">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <DollarSign className="h-5 w-5 text-success" />
              Weekly Performance
            </h3>
            <div className="h-32 flex items-end gap-2">
              {[40, 65, 45, 80, 55, 90, 70].map((height, i) => (
                <div
                  key={i}
                  className="flex-1 bg-gradient-to-t from-primary to-secondary rounded-t-lg transition-all hover:opacity-80"
                  style={{ height: `${height}%` }}
                />
              ))}
            </div>
            <div className="flex justify-between mt-2 text-xs text-muted-foreground">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
                <span key={day}>{day}</span>
              ))}
            </div>
          </div>
        </header>

        {/* Listings */}
        <div className="px-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Your Listings</h2>
            <Dialog open={isAddingSpace} onOpenChange={setIsAddingSpace}>
              <DialogTrigger asChild>
                <Button className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 btn-glow">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Space
                </Button>
              </DialogTrigger>
              <DialogContent className="glass-card border-border">
                <DialogHeader>
                  <DialogTitle>Add New Parking Space</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 mt-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Space Name</label>
                    <Input placeholder="e.g. Premium Covered Parking" className="bg-background/50" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Address</label>
                    <Input placeholder="Full address" className="bg-background/50" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Rate per Hour (₹)</label>
                    <Input type="number" placeholder="80" className="bg-background/50" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Description</label>
                    <Textarea 
                      placeholder="Describe your parking space..."
                      className="bg-background/50 min-h-[100px]"
                    />
                  </div>
                  <Button
                    onClick={handleAddSpace}
                    className="w-full bg-gradient-to-r from-primary to-secondary hover:opacity-90 btn-glow"
                  >
                    Add Space
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {listings.map((listing) => (
            <div key={listing.id} className="glass-card overflow-hidden animate-slide-up">
              <div className="flex gap-4 p-4">
                <img
                  src={listing.image}
                  alt={listing.name}
                  className="w-24 h-24 rounded-lg object-cover"
                />
                <div className="flex-1">
                  <h3 className="font-semibold">{listing.name}</h3>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                    <MapPin className="h-3 w-3" />
                    <span>{listing.address}</span>
                  </div>
                  <div className="text-primary font-bold mt-2">₹{listing.rate}/hr</div>
                </div>
              </div>
              <div className="border-t border-border p-4 flex items-center justify-between">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  listing.status === 'active' ? 'bg-success/20 text-success' : 'bg-muted text-muted-foreground'
                }`}>
                  {listing.status.toUpperCase()}
                </span>
                <div className="flex gap-2">
                  <Button size="sm" variant="ghost" className="hover:text-primary">
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button size="sm" variant="ghost" className="hover:text-destructive">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <FloatingNav />
    </div>
  );
};

export default Host;
