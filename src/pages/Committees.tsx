import { Mail, Linkedin, Twitter, Building } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const Committees = () => {
  const organizingCommittee = [
    {
      name: 'Dr. Sarah Chen',
      role: 'Conference Chair',
      organization: 'Stanford University',
      email: 'sarah.chen@techconf.com',
      linkedin: '#',
      twitter: '#',
      bio: 'Leading AI researcher with 15 years in machine learning and neural networks.',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=400&h=400&fit=crop&crop=face',
    },
    {
      name: 'Dr. Michael Rodriguez',
      role: 'Program Committee Chair',
      organization: 'MIT',
      email: 'michael.r@techconf.com',
      linkedin: '#',
      twitter: '#',
      bio: 'Expert in cybersecurity and distributed systems with over 20 published papers.',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face',
    },
    {
      name: 'Dr. Emily Watson',
      role: 'Industry Relations Chair',
      organization: 'Google Research',
      email: 'emily.watson@techconf.com',
      linkedin: '#',
      twitter: '#',
      bio: 'Technology evangelist bridging academia and industry in emerging technologies.',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face',
    },
    {
      name: 'Prof. David Kim',
      role: 'Technical Program Chair',
      organization: 'Carnegie Mellon',
      email: 'david.kim@techconf.com',
      linkedin: '#',
      twitter: '#',
      bio: 'Pioneer in quantum computing and advanced algorithms research.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
    },
    {
      name: 'Dr. Lisa Thompson',
      role: 'Workshops Chair',
      organization: 'UC Berkeley',
      email: 'lisa.thompson@techconf.com',
      linkedin: '#',
      twitter: '#',
      bio: 'Specialist in human-computer interaction and accessible technology design.',
      image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&h=400&fit=crop&crop=face',
    },
    {
      name: 'Dr. James Park',
      role: 'Sponsorship Chair',
      organization: 'Microsoft Research',
      email: 'james.park@techconf.com',
      linkedin: '#',
      twitter: '#',
      bio: 'Leader in cloud computing architecture and enterprise technology solutions.',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face',
    },
  ];

  const advisoryBoard = [
    {
      name: 'Dr. Angela Foster',
      role: 'Senior Advisor',
      organization: 'IBM Watson',
      specialty: 'AI Ethics & Policy',
    },
    {
      name: 'Prof. Robert Chang',
      role: 'Technical Advisor',
      organization: 'Caltech',
      specialty: 'Space Technology',
    },
    {
      name: 'Dr. Maria Santos',
      role: 'Industry Advisor',
      organization: 'Tesla',
      specialty: 'Autonomous Systems',
    },
    {
      name: 'Prof. Alex Johnson',
      role: 'Academic Advisor',
      organization: 'Oxford University',
      specialty: 'Quantum Computing',
    },
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-6">
            Organizing Committee
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Meet the distinguished team of researchers, industry leaders, and visionaries 
            who are making TechConf 2024 an unforgettable experience.
          </p>
        </div>

        {/* Organizing Committee */}
        <section className="mb-20">
          <h2 className="font-display text-3xl font-bold text-center mb-12">
            Executive Committee
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {organizingCommittee.map((member, index) => (
              <Card key={index} className="conference-card group">
                <CardContent className="p-0">
                  <div className="relative overflow-hidden rounded-t-xl">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  
                  <div className="p-6">
                    <h3 className="font-display text-xl font-bold mb-1">{member.name}</h3>
                    <p className="text-primary font-semibold mb-2">{member.role}</p>
                    
                    <div className="flex items-center text-sm text-muted-foreground mb-4">
                      <Building className="w-4 h-4 mr-2" />
                      {member.organization}
                    </div>
                    
                    <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                      {member.bio}
                    </p>
                    
                    <div className="flex items-center space-x-4">
                      <a
                        href={`mailto:${member.email}`}
                        className="w-8 h-8 bg-muted rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
                        title="Email"
                      >
                        <Mail className="w-4 h-4" />
                      </a>
                      <a
                        href={member.linkedin}
                        className="w-8 h-8 bg-muted rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
                        title="LinkedIn"
                      >
                        <Linkedin className="w-4 h-4" />
                      </a>
                      <a
                        href={member.twitter}
                        className="w-8 h-8 bg-muted rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
                        title="Twitter"
                      >
                        <Twitter className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Advisory Board */}
        <section className="mb-16">
          <h2 className="font-display text-3xl font-bold text-center mb-12">
            Advisory Board
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {advisoryBoard.map((advisor, index) => (
              <Card key={index} className="conference-card text-center">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white font-display font-bold text-xl">
                      {advisor.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  
                  <h3 className="font-display text-lg font-bold mb-1">{advisor.name}</h3>
                  <p className="text-primary font-semibold text-sm mb-2">{advisor.role}</p>
                  <p className="text-sm text-muted-foreground mb-3">{advisor.organization}</p>
                  <p className="text-xs bg-muted px-3 py-1 rounded-full inline-block">
                    {advisor.specialty}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section className="text-center bg-gradient-subtle rounded-2xl p-12">
          <h2 className="font-display text-3xl font-bold mb-6">
            Get in Touch
          </h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Have questions about the conference? Want to connect with our organizing team? 
            We're here to help make your TechConf 2024 experience exceptional.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Button className="btn-conference">
              <Mail className="w-4 h-4 mr-2" />
              Contact Committee
            </Button>
            <Button variant="outline" className="btn-conference-outline">
              Join Our Team
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Committees;