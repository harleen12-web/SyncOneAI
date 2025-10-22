import { useState } from 'react';
import { QrCode, MapPin, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import FloatingNav from '@/components/FloatingNav';
import { mockBookings } from '@/lib/mockData';
import Starfield from '@/components/Starfield';

const Bookings = () => {
  const [activeTab, setActiveTab] = useState('active');

  const activeBookings = mockBookings.filter(b => b.status === 'active');
  const completedBookings = mockBookings.filter(b => b.status === 'completed');
  const cancelledBookings = mockBookings.filter(b => b.status === 'cancelled');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'text-success bg-success/20';
      case 'completed':
        return 'text-primary bg-primary/20';
      case 'cancelled':
        return 'text-destructive bg-destructive/20';
      default:
        return 'text-muted-foreground bg-muted';
    }
  };

  const BookingCard = ({ booking }: { booking: any }) => (
    <div className="glass-card overflow-hidden animate-slide-up">
      <div className="flex gap-4 p-4">
        <img
          src={booking.spaceImage}
          alt={booking.spaceName}
          className="w-24 h-24 rounded-lg object-cover"
        />
        <div className="flex-1 space-y-2">
          <h3 className="font-semibold">{booking.spaceName}</h3>
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <MapPin className="h-3 w-3" />
            <span className="line-clamp-1">{booking.spaceAddress}</span>
          </div>
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <Calendar className="h-3 w-3" />
            <span>{new Date(booking.startTime).toLocaleString('en-IN', {
              dateStyle: 'medium',
              timeStyle: 'short'
            })}</span>
          </div>
        </div>
      </div>

      <div className="border-t border-border p-4 flex items-center justify-between">
        <div>
          <div className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(booking.status)}`}>
            {booking.status.toUpperCase()}
          </div>
          <div className="text-sm text-muted-foreground mt-1">
            Total: <span className="font-semibold text-foreground">₹{booking.totalPrice}</span>
          </div>
        </div>
        {booking.status === 'active' && (
          <Button
            size="sm"
            variant="outline"
            className="border-primary/30 hover:bg-primary/10"
          >
            <QrCode className="h-4 w-4 mr-2" />
            QR Code
          </Button>
        )}
      </div>
    </div>
  );

  const EmptyState = ({ message }: { message: string }) => (
    <div className="text-center py-12 space-y-4">
      <div className="w-24 h-24 mx-auto rounded-full glass-card flex items-center justify-center">
        <Calendar className="h-12 w-12 text-muted-foreground" />
      </div>
      <div>
        <h3 className="font-semibold text-lg mb-2">No bookings</h3>
        <p className="text-sm text-muted-foreground">{message}</p>
      </div>
    </div>
  );

  return (
    <div className="relative min-h-screen pb-24">
      <Starfield />
      
      <div className="relative z-10">
        <header className="p-6">
          <h1 className="text-2xl font-bold">My Bookings</h1>
          <p className="text-sm text-muted-foreground mt-1">Manage your parking reservations</p>
        </header>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="px-6">
          <TabsList className="grid w-full grid-cols-3 glass-card">
            <TabsTrigger value="active" className="data-[state=active]:bg-primary data-[state=active]:text-white">
              Active
            </TabsTrigger>
            <TabsTrigger value="completed" className="data-[state=active]:bg-primary data-[state=active]:text-white">
              Completed
            </TabsTrigger>
            <TabsTrigger value="cancelled" className="data-[state=active]:bg-primary data-[state=active]:text-white">
              Cancelled
            </TabsTrigger>
          </TabsList>

          <TabsContent value="active" className="mt-6 space-y-4">
            {activeBookings.length > 0 ? (
              activeBookings.map((booking) => (
                <BookingCard key={booking.id} booking={booking} />
              ))
            ) : (
              <EmptyState message="You don't have any active bookings" />
            )}
          </TabsContent>

          <TabsContent value="completed" className="mt-6 space-y-4">
            {completedBookings.length > 0 ? (
              completedBookings.map((booking) => (
                <BookingCard key={booking.id} booking={booking} />
              ))
            ) : (
              <EmptyState message="You haven't completed any bookings yet" />
            )}
          </TabsContent>

          <TabsContent value="cancelled" className="mt-6 space-y-4">
            {cancelledBookings.length > 0 ? (
              cancelledBookings.map((booking) => (
                <BookingCard key={booking.id} booking={booking} />
              ))
            ) : (
              <EmptyState message="No cancelled bookings" />
            )}
          </TabsContent>
        </Tabs>
      </div>

      <FloatingNav />
    </div>
  );
};

export default Bookings;
