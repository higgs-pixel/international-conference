import { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Clock } from 'lucide-react';

const CountdownTimer = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const targetDate = new Date('2024-03-15T09:00:00').getTime();

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const timeUnits = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ];

  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-center space-x-2 mb-4">
        <Clock className="w-6 h-6 text-primary" />
        <h3 className="text-2xl font-bold text-white">Conference Countdown</h3>
      </div>
      <div className="grid grid-cols-4 gap-4">
        {timeUnits.map((unit, index) => (
          <Card key={index} className="bg-black/40 border-primary/30 backdrop-blur-sm">
            <CardContent className="p-4 text-center">
              <div className="text-3xl font-bold text-primary mb-1 animate-pulse">
                {unit.value.toString().padStart(2, '0')}
              </div>
              <div className="text-sm text-white/70">{unit.label}</div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default CountdownTimer;