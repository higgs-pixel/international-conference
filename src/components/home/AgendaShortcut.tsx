import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Calendar, ArrowRight, Clock, MapPin, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

const AgendaShortcut = () => {
  const highlights = [
    {
      day: 'Day 1',
      date: 'March 15, 2024',
      events: ['Opening Ceremony', 'Keynote: AI Revolution', 'Panel Discussion'],
      color: 'from-blue-500 to-cyan-500'
    },
    {
      day: 'Day 2',
      date: 'March 16, 2024', 
      events: ['Workshops', 'Research Presentations', 'Networking Lunch'],
      color: 'from-purple-500 to-pink-500'
    },
    {
      day: 'Day 3',
      date: 'March 17, 2024',
      events: ['Tech Demos', 'Awards Ceremony', 'Closing Reception'],
      color: 'from-green-500 to-emerald-500'
    },
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <Calendar className="w-8 h-8 text-primary animate-pulse" />
            <h2 className="font-display text-4xl md:text-5xl font-bold">
              Conference <span className="text-gradient">Agenda</span>
            </h2>
          </div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Three days packed with innovation, learning, and networking opportunities
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto mb-12">
          {highlights.map((day, index) => (
            <Card key={index} className="conference-card group hover:scale-105 transition-all duration-300 animate-fade-in"
                  style={{ animationDelay: `${index * 150}ms` }}>
              <CardContent className="p-6">
                <div className={`w-full h-2 rounded-t-lg bg-gradient-to-r ${day.color} mb-6`}></div>
                
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">
                    {day.day}
                  </h3>
                  <div className="flex items-center justify-center space-x-2 text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span>{day.date}</span>
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  {day.events.map((event, eventIndex) => (
                    <div key={eventIndex} className="flex items-center space-x-3 p-3 rounded-lg
                      bg-muted/30 hover:bg-primary/10 transition-colors group-hover:translate-x-1">
                      <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${day.color}`}></div>
                      <span className="text-sm font-medium">{event}</span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <div className="flex items-center space-x-1">
                    <Users className="w-4 h-4" />
                    <span>150+ Attendees</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <MapPin className="w-4 h-4" />
                    <span>Multiple Venues</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Card className="conference-card max-w-2xl mx-auto bg-gradient-to-r from-primary/10 to-secondary/10 
            hover:scale-102 transition-all duration-300 group">
            <CardContent className="p-8">
              <Calendar className="w-16 h-16 text-primary mx-auto mb-6 group-hover:rotate-12 transition-transform duration-300" />
              <h3 className="text-2xl font-bold mb-4">Complete Schedule</h3>
              <p className="text-muted-foreground mb-8">
                Explore the full conference agenda with detailed timings, speaker information, 
                and session descriptions for all three days.
              </p>
              <Link to="/agenda">
                <Button className="btn-conference text-lg px-8 py-4 group-hover:shadow-glow transition-all">
                  View Full Agenda
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default AgendaShortcut;