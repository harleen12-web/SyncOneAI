import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Starfield from '@/components/Starfield';
import logo from '@/assets/parkshare-logo.png';

const Splash = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/login');
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      <Starfield />
      
      <div className="relative z-10 flex flex-col items-center gap-8 animate-float">
        <div className="relative">
          <img 
            src={logo} 
            alt="ParkShare Logo" 
            className="w-64 h-64 object-contain animate-glow-pulse"
          />
          <div className="absolute inset-0 blur-3xl bg-primary/30 -z-10" />
        </div>
        
        <div className="text-center space-y-2 animate-fade-in">
          <h1 className="text-4xl font-bold tracking-wider">
            Park<span className="text-primary">Share</span>
          </h1>
          <p className="text-lg text-muted-foreground tracking-[0.2em]">
            Find. Park. Share. Simplify.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Splash;
