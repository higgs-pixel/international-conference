import { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, MessageSquare, Users, Calendar } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const { toast } = useToast();

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }

    // Here you would typically send the data to your backend
    toast({
      title: "Message sent successfully!",
      description: "We'll get back to you within 24 hours.",
    });

    // Reset form
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email Us',
      details: ['info@techconf2024.com', 'speakers@techconf2024.com'],
      action: 'Send Email',
    },
    {
      icon: Phone,
      title: 'Call Us',
      details: ['+1 (555) 123-4567', '+1 (555) 123-4568'],
      action: 'Call Now',
    },
    {
      icon: MapPin,
      title: 'Visit Us',
      details: ['Moscone Center', '747 Howard Street', 'San Francisco, CA 94103'],
      action: 'Get Directions',
    },
    {
      icon: Clock,
      title: 'Office Hours',
      details: ['Monday - Friday: 9:00 AM - 6:00 PM PST', 'Saturday: 10:00 AM - 4:00 PM PST'],
      action: 'View Calendar',
    },
  ];

  const quickHelp = [
    {
      icon: Users,
      title: 'Registration Support',
      description: 'Help with ticket purchases, group bookings, and payment issues.',
      email: 'registration@techconf2024.com',
    },
    {
      icon: MessageSquare,
      title: 'Speaker Inquiries',
      description: 'Questions about speaking opportunities and session submissions.',
      email: 'speakers@techconf2024.com',
    },
    {
      icon: Calendar,
      title: 'Schedule & Logistics',
      description: 'Information about sessions, venues, and conference logistics.',
      email: 'info@techconf2024.com',
    },
    {
      icon: MapPin,
      title: 'Venue & Travel',
      description: 'Directions, accommodations, and local travel information.',
      email: 'travel@techconf2024.com',
    },
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-6">
            Contact Us
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Have questions about TechConf 2024? We're here to help! Reach out to our team 
            for registration support, speaker inquiries, or any other conference-related questions.
          </p>
        </div>

        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <Card className="conference-card">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Send className="w-6 h-6 text-primary" />
                    <span>Send us a Message</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Full Name *
                        </label>
                        <Input
                          type="text"
                          value={formData.name}
                          onChange={(e) => handleInputChange('name', e.target.value)}
                          placeholder="Enter your full name"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Email Address *
                        </label>
                        <Input
                          type="email"
                          value={formData.email}
                          onChange={(e) => handleInputChange('email', e.target.value)}
                          placeholder="Enter your email"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Subject
                      </label>
                      <Select onValueChange={(value) => handleInputChange('subject', value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a subject" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="registration">Registration Support</SelectItem>
                          <SelectItem value="speaking">Speaking Opportunities</SelectItem>
                          <SelectItem value="sponsorship">Sponsorship Inquiries</SelectItem>
                          <SelectItem value="media">Media & Press</SelectItem>
                          <SelectItem value="technical">Technical Issues</SelectItem>
                          <SelectItem value="general">General Information</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Message *
                      </label>
                      <Textarea
                        value={formData.message}
                        onChange={(e) => handleInputChange('message', e.target.value)}
                        placeholder="Tell us how we can help you..."
                        rows={6}
                        required
                      />
                    </div>

                    <Button type="submit" className="btn-conference w-full">
                      <Send className="w-4 h-4 mr-2" />
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              {/* Quick Contact */}
              <div className="grid gap-6">
                {contactInfo.map((info, index) => (
                  <Card key={index} className="conference-card">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                          <info.icon className="w-6 h-6 text-primary" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold mb-2">{info.title}</h3>
                          <div className="space-y-1 mb-4">
                            {info.details.map((detail, detailIndex) => (
                              <p key={detailIndex} className="text-sm text-muted-foreground">
                                {detail}
                              </p>
                            ))}
                          </div>
                          <Button variant="outline" size="sm">
                            {info.action}
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Quick Help Section */}
        <section className="mt-20">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl font-bold mb-4">
              Quick Help
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Get direct access to the right team for your specific needs. 
              Each department is staffed with experts ready to assist you.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {quickHelp.map((help, index) => (
              <Card key={index} className="conference-card text-center group">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <help.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-semibold mb-2">{help.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                    {help.description}
                  </p>
                  <a
                    href={`mailto:${help.email}`}
                    className="text-primary text-sm font-medium hover:underline"
                  >
                    {help.email}
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Map Section */}
        <section className="mt-20">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl font-bold mb-4">
              Conference Venue
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              TechConf 2024 will be held at the iconic Moscone Center in the heart of San Francisco. 
              Easy to reach by public transport with plenty of nearby accommodations.
            </p>
          </div>

          <Card className="conference-card max-w-5xl mx-auto">
            <CardContent className="p-8">
              <div className="grid lg:grid-cols-2 gap-8 items-center">
                <div>
                  <h3 className="font-display text-2xl font-bold mb-4">Moscone Center</h3>
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <MapPin className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                      <div>
                        <p className="font-semibold">Address</p>
                        <p className="text-sm text-muted-foreground">
                          747 Howard Street<br />
                          San Francisco, CA 94103
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-3">
                      <Clock className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                      <div>
                        <p className="font-semibold">Conference Hours</p>
                        <p className="text-sm text-muted-foreground">
                          March 15-17, 2024<br />
                          8:00 AM - 6:00 PM daily
                        </p>
                      </div>
                    </div>
                    
                    <div className="pt-4">
                      <Button className="btn-conference mr-4">
                        Get Directions
                      </Button>
                      <Button variant="outline" className="btn-conference-outline">
                        View Parking Info
                      </Button>
                    </div>
                  </div>
                </div>
                
                {/* Map Placeholder */}
                <div className="bg-muted rounded-lg h-64 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">Interactive Map</p>
                    <p className="text-sm text-muted-foreground">
                      Click "Get Directions" for Google Maps
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* FAQ Link */}
        <div className="text-center mt-16">
          <Card className="conference-card max-w-2xl mx-auto">
            <CardContent className="p-8">
              <MessageSquare className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="font-display text-xl font-bold mb-4">
                Still Have Questions?
              </h3>
              <p className="text-muted-foreground mb-6">
                Check out our comprehensive FAQ section or join our community forum 
                where attendees help each other with conference-related questions.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
                <Button variant="outline" className="btn-conference-outline">
                  View FAQ
                </Button>
                <Button variant="outline" className="btn-conference-outline">
                  Join Community Forum
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Contact;