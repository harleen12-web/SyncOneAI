import { useNavigate } from 'react-router-dom';
import { ChevronRight, CreditCard, HelpCircle, Shield, Bell, LogOut, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import FloatingNav from '@/components/FloatingNav';
import { mockUser } from '@/lib/mockData';
import Starfield from '@/components/Starfield';
import { toast } from 'sonner';

const Profile = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('parkshare_user');
    toast.success('Logged out successfully');
    navigate('/login');
  };

  const menuItems = [
    { icon: CreditCard, label: 'Payment Methods', action: () => {} },
    { icon: Bell, label: 'Notifications', action: () => {} },
    { icon: HelpCircle, label: 'Help & Support', action: () => {} },
    { icon: Shield, label: 'Privacy & Security', action: () => {} }
  ];

  return (
    <div className="relative min-h-screen pb-24">
      <Starfield />
      
      <div className="relative z-10">
        <header className="p-6">
          <h1 className="text-2xl font-bold">Profile</h1>
          <p className="text-sm text-muted-foreground mt-1">Manage your account settings</p>
        </header>

        {/* User Card */}
        <div className="px-6 mb-6">
          <div className="glass-card p-6 space-y-4">
            <div className="flex items-center gap-4">
              <div className="relative">
                <img
                  src={mockUser.avatar}
                  alt={mockUser.name}
                  className="w-20 h-20 rounded-full border-2 border-primary"
                />
                {mockUser.isHost && (
                  <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-primary flex items-center justify-center border-2 border-background">
                    <Star className="h-4 w-4 text-white fill-white" />
                  </div>
                )}
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-bold">{mockUser.name}</h2>
                <p className="text-sm text-muted-foreground">{mockUser.email}</p>
                {mockUser.isHost && (
                  <span className="inline-block mt-2 px-3 py-1 rounded-full text-xs font-medium bg-primary/20 text-primary border border-primary/30">
                    Verified Host
                  </span>
                )}
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">{mockUser.totalBookings}</div>
                <div className="text-xs text-muted-foreground mt-1">Total Bookings</div>
              </div>
              {mockUser.isHost && (
                <div className="text-center">
                  <div className="text-2xl font-bold text-success">₹{mockUser.totalEarnings.toLocaleString()}</div>
                  <div className="text-xs text-muted-foreground mt-1">Total Earnings</div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Menu Items */}
        <div className="px-6 space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.label}
              onClick={item.action}
              className="w-full glass-card p-4 flex items-center justify-between hover:bg-primary/5 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <item.icon className="h-5 w-5 text-primary" />
                </div>
                <span className="font-medium">{item.label}</span>
              </div>
              <ChevronRight className="h-5 w-5 text-muted-foreground" />
            </button>
          ))}

          {!mockUser.isHost && (
            <button
              onClick={() => navigate('/host')}
              className="w-full glass-card p-4 border-2 border-primary/30 hover:border-primary/50 transition-colors"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center">
                    <Star className="h-5 w-5 text-white" />
                  </div>
                  <div className="text-left">
                    <div className="font-semibold">Become a Host</div>
                    <div className="text-xs text-muted-foreground">Start earning today</div>
                  </div>
                </div>
                <ChevronRight className="h-5 w-5 text-primary" />
              </div>
            </button>
          )}

          <Button
            onClick={handleLogout}
            variant="outline"
            className="w-full mt-6 border-destructive/30 text-destructive hover:bg-destructive/10"
          >
            <LogOut className="h-4 w-4 mr-2" />
            Logout
          </Button>
        </div>
      </div>

      <FloatingNav />
    </div>
  );
};

export default Profile;
