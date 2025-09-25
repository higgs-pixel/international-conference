import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MapPin, Navigation, Phone, Mail, Clock, Car, Train, Plane } from 'lucide-react';

const LocationMap = () => {
  const contactInfo = [
    {
      icon: Phone,
      label: 'Phone',
      value: '+1 (555) 123-4567',
      link: 'tel:+15551234567'
    },
    {
      icon: Mail,
      label: 'Email',
      value: 'info@techconf2024.com',
      link: 'mailto:info@techconf2024.com'
    },
    {
      icon: MapPin,
      label: 'Address',
      value: 'Moscone Center, San Francisco, CA',
      link: 'https://maps.google.com/?q=Moscone+Center+San+Francisco'
    },
  ];

  const transportOptions = [
    { icon: Car, label: 'Parking', description: 'Valet & self-parking available' },
    { icon: Train, label: 'Metro', description: 'Powell St. Station - 5 min walk' },
    { icon: Plane, label: 'Airport', description: 'SFO - 30 min by BART' },
  ];

  return (
    <section className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <MapPin className="w-8 h-8 text-primary" />
            <h2 className="font-display text-4xl md:text-5xl font-bold">
              Reach <span className="text-gradient">Us</span>
            </h2>
          </div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Join us at the heart of San Francisco's technology district
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Information */}
          <div className="space-y-8">
            <Card className="conference-card">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6 flex items-center space-x-3">
                  <Navigation className="w-6 h-6 text-primary" />
                  <span>Conference Venue</span>
                </h3>
                
                <div className="space-y-6 mb-8">
                  {contactInfo.map((info, index) => (
                    <div key={index} className="flex items-center space-x-4 group">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center
                        group-hover:bg-primary/20 transition-colors">
                        <info.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">{info.label}</div>
                        <a href={info.link} className="font-semibold hover:text-primary transition-colors">
                          {info.value}
                        </a>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-4 bg-primary/5 rounded-lg border border-primary/10 mb-6">
                  <div className="flex items-center space-x-2 mb-2">
                    <Clock className="w-5 h-5 text-primary" />
                    <span className="font-semibold">Conference Hours</span>
                  </div>
                  <div className="space-y-1 text-sm text-muted-foreground">
                    <div>March 15-16: 8:00 AM - 8:00 PM</div>
                    <div>March 17: 8:00 AM - 6:00 PM</div>
                  </div>
                </div>

                <Button className="btn-conference w-full">
                  <Navigation className="w-4 h-4 mr-2" />
                  Get Directions
                </Button>
              </CardContent>
            </Card>

            {/* Transportation */}
            <Card className="conference-card">
              <CardContent className="p-6">
                <h4 className="text-lg font-bold mb-4">Transportation Options</h4>
                <div className="space-y-4">
                  {transportOptions.map((option, index) => (
                    <div key={index} className="flex items-center space-x-3 p-3 rounded-lg
                      hover:bg-primary/5 transition-colors">
                      <option.icon className="w-5 h-5 text-primary" />
                      <div>
                        <div className="font-semibold text-sm">{option.label}</div>
                        <div className="text-xs text-muted-foreground">{option.description}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Map */}
          <div className="space-y-8">
            <Card className="conference-card overflow-hidden">
              <CardContent className="p-0">
                <div className="relative h-96 bg-gradient-to-br from-primary/20 to-secondary/20">
                  {/* Placeholder for interactive map */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <MapPin className="w-16 h-16 text-primary mx-auto mb-4 animate-pulse" />
                      <h4 className="text-xl font-bold mb-2">Interactive Map</h4>
                      <p className="text-muted-foreground">
                        Moscone Center<br />
                        San Francisco, CA
                      </p>
                    </div>
                  </div>
                  
                  {/* Map overlay with venue details */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <Card className="bg-white/95 backdrop-blur-sm">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <h5 className="font-bold">Moscone Center</h5>
                            <p className="text-sm text-muted-foreground">
                              747 Howard St, San Francisco
                            </p>
                          </div>
                          <Button size="sm" variant="outline">
                            View Larger
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Nearby Amenities */}
            <Card className="conference-card">
              <CardContent className="p-6">
                <h4 className="text-lg font-bold mb-4">Nearby Amenities</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="space-y-2">
                    <div className="font-semibold text-primary">Hotels</div>
                    <div className="space-y-1 text-muted-foreground">
                      <div>St. Regis (0.2 mi)</div>
                      <div>W Hotel (0.3 mi)</div>
                      <div>Marriott Marquis (0.1 mi)</div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="font-semibold text-primary">Dining</div>
                    <div className="space-y-1 text-muted-foreground">
                      <div>Food Court (On-site)</div>
                      <div>Café Central (0.1 mi)</div>
                      <div>Union Square (0.5 mi)</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationMap;