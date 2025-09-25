import { Calendar, Clock, MapPin, Users, Star, Coffee, Award } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';

const Agenda = () => {
  const days = [
    {
      date: 'March 15, 2024',
      day: 'Day 1',
      theme: 'Opening & AI Revolution',
      sessions: [
        {
          time: '8:00 - 9:00',
          title: 'Registration & Welcome Coffee',
          type: 'break',
          location: 'Main Lobby',
          icon: Coffee,
        },
        {
          time: '9:00 - 9:30',
          title: 'Opening Ceremony',
          speaker: 'Dr. Sarah Chen',
          type: 'keynote',
          location: 'Main Auditorium',
          capacity: '500 attendees',
          icon: Star,
        },
        {
          time: '9:30 - 10:30',
          title: 'The Future of Artificial Intelligence',
          speaker: 'Dr. Yann LeCun',
          type: 'keynote',
          location: 'Main Auditorium',
          description: 'Exploring the next decade of AI breakthroughs and their societal impact.',
          capacity: '500 attendees',
          icon: Star,
        },
        {
          time: '10:30 - 11:00',
          title: 'Networking Break',
          type: 'break',
          location: 'Exhibition Hall',
          icon: Coffee,
        },
        {
          time: '11:00 - 12:00',
          title: 'Machine Learning in Production',
          speaker: 'Sarah Johnson (Google)',
          type: 'session',
          location: 'Room A',
          track: 'AI/ML',
          capacity: '200 attendees',
          icon: Users,
        },
        {
          time: '11:00 - 12:00',
          title: 'Quantum Computing Fundamentals',
          speaker: 'Prof. David Kim',
          type: 'session',
          location: 'Room B',
          track: 'Quantum',
          capacity: '150 attendees',
          icon: Users,
        },
        {
          time: '12:00 - 13:30',
          title: 'Lunch & Exhibitions',
          type: 'break',
          location: 'Exhibition Hall',
          icon: Coffee,
        },
        {
          time: '13:30 - 14:30',
          title: 'Building Ethical AI Systems',
          speaker: 'Dr. Timnit Gebru',
          type: 'keynote',
          location: 'Main Auditorium',
          description: 'Addressing bias, fairness, and responsibility in AI development.',
          capacity: '500 attendees',
          icon: Star,
        },
        {
          time: '14:30 - 15:30',
          title: 'Hands-on: TensorFlow Workshop',
          speaker: 'TensorFlow Team',
          type: 'workshop',
          location: 'Lab 1',
          capacity: '50 attendees',
          icon: Award,
        },
        {
          time: '15:30 - 16:00',
          title: 'Afternoon Break',
          type: 'break',
          location: 'Networking Lounge',
          icon: Coffee,
        },
        {
          time: '16:00 - 17:00',
          title: 'AI in Healthcare Panel',
          speaker: 'Industry Experts',
          type: 'panel',
          location: 'Room A',
          capacity: '200 attendees',
          icon: Users,
        },
        {
          time: '18:00 - 20:00',
          title: 'Welcome Reception',
          type: 'social',
          location: 'Rooftop Terrace',
          icon: Coffee,
        },
      ],
    },
    {
      date: 'March 16, 2024',
      day: 'Day 2',
      theme: 'Space Tech & Innovation',
      sessions: [
        {
          time: '8:30 - 9:00',
          title: 'Morning Coffee & Networking',
          type: 'break',
          location: 'Main Lobby',
          icon: Coffee,
        },
        {
          time: '9:00 - 10:00',
          title: 'Space Technology Revolution',
          speaker: 'Elon Musk',
          type: 'keynote',
          location: 'Main Auditorium',
          description: 'The future of space exploration and commercial spaceflight.',
          capacity: '500 attendees',
          icon: Star,
        },
        {
          time: '10:00 - 10:30',
          title: 'Coffee Break',
          type: 'break',
          location: 'Exhibition Hall',
          icon: Coffee,
        },
        {
          time: '10:30 - 11:30',
          title: 'Satellite Technology & IoT',
          speaker: 'Dr. Maria Santos',
          type: 'session',
          location: 'Room A',
          track: 'Space Tech',
          capacity: '200 attendees',
          icon: Users,
        },
        {
          time: '10:30 - 11:30',
          title: 'Cybersecurity in Space',
          speaker: 'Lt. Col. Jane Smith',
          type: 'session',
          location: 'Room B',
          track: 'Security',
          capacity: '150 attendees',
          icon: Users,
        },
        {
          time: '11:30 - 12:30',
          title: 'Mars Mission Planning Workshop',
          speaker: 'NASA Team',
          type: 'workshop',
          location: 'Lab 2',
          capacity: '40 attendees',
          icon: Award,
        },
        {
          time: '12:30 - 14:00',
          title: 'Lunch & Innovation Showcase',
          type: 'break',
          location: 'Exhibition Hall',
          icon: Coffee,
        },
        {
          time: '14:00 - 15:00',
          title: 'Commercial Space Industry Panel',
          speaker: 'Industry Leaders',
          type: 'panel',
          location: 'Main Auditorium',
          capacity: '500 attendees',
          icon: Users,
        },
        {
          time: '15:00 - 16:00',
          title: 'Autonomous Vehicles & AI',
          speaker: 'Dr. Alex Chen',
          type: 'session',
          location: 'Room A',
          track: 'AI/ML',
          capacity: '200 attendees',
          icon: Users,
        },
        {
          time: '16:00 - 16:30',
          title: 'Networking Break',
          type: 'break',
          location: 'Networking Lounge',
          icon: Coffee,
        },
        {
          time: '16:30 - 17:30',
          title: 'Future Transportation Systems',
          speaker: 'Hyperloop Team',
          type: 'session',
          location: 'Room B',
          track: 'Innovation',
          capacity: '150 attendees',
          icon: Users,
        },
        {
          time: '19:00 - 22:00',
          title: 'Gala Dinner & Awards',
          type: 'social',
          location: 'Grand Ballroom',
          icon: Award,
        },
      ],
    },
    {
      date: 'March 17, 2024',
      day: 'Day 3',
      theme: 'Cybersecurity & Future Tech',
      sessions: [
        {
          time: '8:30 - 9:00',
          title: 'Final Day Coffee',
          type: 'break',
          location: 'Main Lobby',
          icon: Coffee,
        },
        {
          time: '9:00 - 10:00',
          title: 'The Future of Cybersecurity',
          speaker: 'Dr. Bruce Schneier',
          type: 'keynote',
          location: 'Main Auditorium',
          description: 'Emerging threats and next-generation security solutions.',
          capacity: '500 attendees',
          icon: Star,
        },
        {
          time: '10:00 - 10:30',
          title: 'Morning Break',
          type: 'break',
          location: 'Exhibition Hall',
          icon: Coffee,
        },
        {
          time: '10:30 - 11:30',
          title: 'Zero Trust Architecture',
          speaker: 'John Kindervag',
          type: 'session',
          location: 'Room A',
          track: 'Security',
          capacity: '200 attendees',
          icon: Users,
        },
        {
          time: '10:30 - 11:30',
          title: 'Blockchain & Web3',
          speaker: 'Vitalik Buterin',
          type: 'session',
          location: 'Room B',
          track: 'Blockchain',
          capacity: '150 attendees',
          icon: Users,
        },
        {
          time: '11:30 - 12:30',
          title: 'Ethical Hacking Workshop',
          speaker: 'Security Experts',
          type: 'workshop',
          location: 'Lab 3',
          capacity: '30 attendees',
          icon: Award,
        },
        {
          time: '12:30 - 14:00',
          title: 'Final Lunch & Networking',
          type: 'break',
          location: 'Exhibition Hall',
          icon: Coffee,
        },
        {
          time: '14:00 - 15:00',
          title: 'Privacy in the Digital Age',
          speaker: 'Privacy Advocates',
          type: 'panel',
          location: 'Main Auditorium',
          capacity: '500 attendees',
          icon: Users,
        },
        {
          time: '15:00 - 16:00',
          title: 'Future Tech Predictions',
          speaker: 'Tech Visionaries',
          type: 'panel',
          location: 'Room A',
          capacity: '200 attendees',
          icon: Users,
        },
        {
          time: '16:00 - 16:30',
          title: 'Closing Remarks & Next Steps',
          speaker: 'Dr. Sarah Chen',
          type: 'closing',
          location: 'Main Auditorium',
          capacity: '500 attendees',
          icon: Star,
        },
      ],
    },
  ];

  const getSessionTypeColor = (type: string) => {
    switch (type) {
      case 'keynote': return 'bg-primary text-white';
      case 'session': return 'bg-blue-100 text-blue-800';
      case 'workshop': return 'bg-green-100 text-green-800';
      case 'panel': return 'bg-purple-100 text-purple-800';
      case 'break': return 'bg-gray-100 text-gray-600';
      case 'social': return 'bg-pink-100 text-pink-800';
      case 'closing': return 'bg-primary text-white';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-6">
            Conference Agenda
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Three days of groundbreaking sessions, workshops, and networking opportunities 
            with the world's leading technology innovators.
          </p>
        </div>

        {/* Days Tabs */}
        <Tabs defaultValue="day1" className="max-w-7xl mx-auto">
          <TabsList className="grid w-full grid-cols-3 mb-12">
            {days.map((day, index) => (
              <TabsTrigger key={index} value={`day${index + 1}`} className="py-4">
                <div className="text-center">
                  <div className="font-semibold">{day.day}</div>
                  <div className="text-sm text-muted-foreground">{day.date}</div>
                  <div className="text-xs font-medium text-primary">{day.theme}</div>
                </div>
              </TabsTrigger>
            ))}
          </TabsList>

          {days.map((day, dayIndex) => (
            <TabsContent key={dayIndex} value={`day${dayIndex + 1}`}>
              <div className="space-y-6">
                {day.sessions.map((session, sessionIndex) => (
                  <Card key={sessionIndex} className="conference-card">
                    <CardContent className="p-6">
                      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                        {/* Time & Icon */}
                        <div className="flex items-center space-x-4">
                          <div className="flex-shrink-0">
                            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                              <session.icon className="w-6 h-6 text-primary" />
                            </div>
                          </div>
                          
                          <div className="flex-1">
                            <div className="flex items-center space-x-3 mb-2">
                              <Badge className={getSessionTypeColor(session.type)}>
                                {session.type.charAt(0).toUpperCase() + session.type.slice(1)}
                              </Badge>
                              <div className="flex items-center text-sm text-muted-foreground">
                                <Clock className="w-4 h-4 mr-1" />
                                {session.time}
                              </div>
                            </div>
                            
                            <h3 className="font-display text-lg font-bold mb-1">
                              {session.title}
                            </h3>
                            
                            {session.speaker && (
                              <p className="text-primary font-semibold text-sm mb-2">
                                {session.speaker}
                              </p>
                            )}
                            
                            {session.description && (
                              <p className="text-muted-foreground text-sm mb-3">
                                {session.description}
                              </p>
                            )}
                            
                            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                              <div className="flex items-center">
                                <MapPin className="w-4 h-4 mr-1" />
                                {session.location}
                              </div>
                              
                              {session.capacity && (
                                <div className="flex items-center">
                                  <Users className="w-4 h-4 mr-1" />
                                  {session.capacity}
                                </div>
                              )}
                              
                              {session.track && (
                                <Badge variant="outline">{session.track}</Badge>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Action Button */}
                        {session.type !== 'break' && (
                          <div className="flex-shrink-0">
                            <Button variant="outline" size="sm">
                              {session.type === 'workshop' ? 'Register' : 'Add to Calendar'}
                            </Button>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>

        {/* Download Schedule */}
        <div className="text-center mt-16">
          <Card className="conference-card max-w-2xl mx-auto">
            <CardContent className="p-8">
              <Calendar className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="font-display text-xl font-bold mb-4">
                Take the Schedule With You
              </h3>
              <p className="text-muted-foreground mb-6">
                Download the complete conference agenda and add sessions to your calendar.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
                <Button className="btn-conference">
                  Download PDF
                </Button>
                <Button variant="outline" className="btn-conference-outline">
                  Add to Google Calendar
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Agenda;