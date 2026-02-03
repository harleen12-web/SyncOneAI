import { NavLink } from 'react-router-dom';
import { Home, Search, Calendar, Briefcase, User } from 'lucide-react';

const FloatingNav = () => {
  const navItems = [
    { icon: Home, label: 'Home', path: '/home' },
    { icon: Search, label: 'Search', path: '/search' },
    { icon: Calendar, label: 'Bookings', path: '/bookings' },
    { icon: Briefcase, label: 'Host', path: '/host' },
    { icon: User, label: 'Profile', path: '/profile' }
  ];

  return (
    <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 glass-card px-6 py-3 flex gap-8">
      {navItems.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          className={({ isActive }) =>
            `flex flex-col items-center gap-1 transition-all duration-300 ${
              isActive
                ? 'text-primary scale-110'
                : 'text-muted-foreground hover:text-foreground hover:scale-105'
            }`
          }
        >
          {({ isActive }) => (
            <>
              <item.icon
                className={`h-6 w-6 transition-all ${
                  isActive ? 'drop-shadow-[0_0_8px_rgba(138,43,226,0.8)]' : ''
                }`}
              />
              <span className="text-xs font-medium tracking-wide">{item.label}</span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
};

export default FloatingNav;
