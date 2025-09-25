import { Linkedin, Twitter, Globe, Award, Clock, Users } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const Speakers = () => {
  const keynoteSpeakers = [
    {
      name: 'Dr. Yann LeCun',
      title: 'Chief AI Scientist',
      company: 'Meta',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
      bio: 'Turing Award winner and pioneer in deep learning. His work on convolutional neural networks has revolutionized computer vision and AI.',
      talkTitle: 'The Future of Artificial Intelligence',
      talkTime: 'March 15, 9:30 AM',
      expertise: ['Deep Learning', 'Computer Vision', 'AI Research'],
      social: {
        linkedin: '#',
        twitter: '#',
        website: '#',
      },
      featured: true,
    },
    {
      name: 'Elon Musk',
      title: 'CEO',
      company: 'SpaceX & Tesla',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face',
      bio: 'Entrepreneur and innovator leading the charge in space exploration, electric vehicles, and sustainable energy solutions.',
      talkTitle: 'Space Technology Revolution',
      talkTime: 'March 16, 9:00 AM',
      expertise: ['Space Technology', 'Electric Vehicles', 'Sustainable Energy'],
      social: {
        linkedin: '#',
        twitter: '#',
        website: '#',
      },
      featured: true,
    },
    {
      name: 'Dr. Bruce Schneier',
      title: 'Security Technologist',
      company: 'Harvard Kennedy School',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face',
      bio: 'Internationally renowned security expert and author. Leading voice in cybersecurity, privacy, and digital rights.',
      talkTitle: 'The Future of Cybersecurity',
      talkTime: 'March 17, 9:00 AM',
      expertise: ['Cybersecurity', 'Privacy', 'Cryptography'],
      social: {
        linkedin: '#',
        twitter: '#',
        website: '#',
      },
      featured: true,
    },
  ];

  const industryExperts = [
    {
      name: 'Sarah Johnson',
      title: 'Senior ML Engineer',
      company: 'Google',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=400&h=400&fit=crop&crop=face',
      talkTitle: 'Machine Learning in Production',
      track: 'AI/ML',
      expertise: ['MLOps', 'Production ML', 'TensorFlow'],
    },
    {
      name: 'Dr. Timnit Gebru',
      title: 'AI Ethics Researcher',
      company: 'DAIR Institute',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face',
      talkTitle: 'Building Ethical AI Systems',
      track: 'AI/ML',
      expertise: ['AI Ethics', 'Algorithmic Bias', 'Responsible AI'],
    },
    {
      name: 'Vitalik Buterin',
      title: 'Co-founder',
      company: 'Ethereum',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
      talkTitle: 'Blockchain & Web3 Future',
      track: 'Blockchain',
      expertise: ['Blockchain', 'Smart Contracts', 'Cryptocurrency'],
    },
    {
      name: 'John Kindervag',
      title: 'Creator of Zero Trust',
      company: 'ON2IT Cybersecurity',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face',
      talkTitle: 'Zero Trust Architecture',
      track: 'Security',
      expertise: ['Zero Trust', 'Network Security', 'Cybersecurity'],
    },
    {
      name: 'Dr. Maria Santos',
      title: 'Space Systems Engineer',
      company: 'NASA JPL',
      image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&h=400&fit=crop&crop=face',
      talkTitle: 'Satellite Technology & IoT',
      track: 'Space Tech',
      expertise: ['Satellite Systems', 'Space Engineering', 'IoT'],
    },
    {
      name: 'Prof. David Kim',
      title: 'Quantum Computing Researcher',
      company: 'Carnegie Mellon',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face',
      talkTitle: 'Quantum Computing Fundamentals',
      track: 'Quantum',
      expertise: ['Quantum Computing', 'Quantum Algorithms', 'Physics'],
    },
    {
      name: 'Dr. Alex Chen',
      title: 'Autonomous Systems Lead',
      company: 'Waymo',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
      talkTitle: 'Autonomous Vehicles & AI',
      track: 'AI/ML',
      expertise: ['Autonomous Vehicles', 'Computer Vision', 'Robotics'],
    },
    {
      name: 'Lt. Col. Jane Smith',
      title: 'Cybersecurity Specialist',
      company: 'US Space Force',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=400&h=400&fit=crop&crop=face',
      talkTitle: 'Cybersecurity in Space',
      track: 'Security',
      expertise: ['Space Security', 'Military Cybersecurity', 'Threat Intelligence'],
    },
    {
      name: 'Dr. Lisa Thompson',
      title: 'HCI Researcher',
      company: 'UC Berkeley',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face',
      talkTitle: 'Accessible Technology Design',
      track: 'HCI',
      expertise: ['Accessibility', 'User Experience', 'Inclusive Design'],
    },
  ];

  const getTrackColor = (track: string) => {
    switch (track) {
      case 'AI/ML': return 'bg-blue-100 text-blue-800';
      case 'Security': return 'bg-green-100 text-green-800';
      case 'Space Tech': return 'bg-purple-100 text-purple-800';
      case 'Blockchain': return 'bg-yellow-100 text-yellow-800';
      case 'Quantum': return 'bg-indigo-100 text-indigo-800';
      case 'HCI': return 'bg-pink-100 text-pink-800';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-6">
            Our Speakers
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Learn from the world's leading innovators, researchers, and visionaries 
            who are shaping the future of technology across every industry.
          </p>
        </div>

        {/* Speaker Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mb-20">
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">78</div>
            <div className="text-sm text-muted-foreground">Expert Speakers</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">25</div>
            <div className="text-sm text-muted-foreground">Countries</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">15</div>
            <div className="text-sm text-muted-foreground">Fortune 500 Companies</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">12</div>
            <div className="text-sm text-muted-foreground">Academic Institutions</div>
          </div>
        </div>

        {/* Keynote Speakers */}
        <section className="mb-20">
          <h2 className="font-display text-3xl font-bold text-center mb-12">
            Keynote Speakers
          </h2>
          
          <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {keynoteSpeakers.map((speaker, index) => (
              <Card key={index} className="conference-card group relative overflow-hidden">
                <CardContent className="p-0">
                  {/* Speaker Image */}
                  <div className="relative overflow-hidden">
                    <img
                      src={speaker.image}
                      alt={speaker.name}
                      className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                    
                    {/* Featured Badge */}
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-primary text-white">
                        <Award className="w-3 h-3 mr-1" />
                        Keynote
                      </Badge>
                    </div>

                    {/* Talk Info Overlay */}
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <h4 className="font-bold text-lg mb-1">{speaker.talkTitle}</h4>
                      <div className="flex items-center text-sm opacity-90">
                        <Clock className="w-4 h-4 mr-1" />
                        {speaker.talkTime}
                      </div>
                    </div>
                  </div>

                  {/* Speaker Info */}
                  <div className="p-6">
                    <h3 className="font-display text-xl font-bold mb-1">{speaker.name}</h3>
                    <p className="text-primary font-semibold mb-1">{speaker.title}</p>
                    <p className="text-sm text-muted-foreground mb-4">{speaker.company}</p>
                    
                    <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                      {speaker.bio}
                    </p>

                    {/* Expertise Tags */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {speaker.expertise.map((skill, skillIndex) => (
                        <Badge key={skillIndex} variant="outline" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>

                    {/* Social Links */}
                    <div className="flex items-center justify-between">
                      <div className="flex space-x-3">
                        <a
                          href={speaker.social.linkedin}
                          className="w-8 h-8 bg-muted rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
                          title="LinkedIn"
                        >
                          <Linkedin className="w-4 h-4" />
                        </a>
                        <a
                          href={speaker.social.twitter}
                          className="w-8 h-8 bg-muted rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
                          title="Twitter"
                        >
                          <Twitter className="w-4 h-4" />
                        </a>
                        <a
                          href={speaker.social.website}
                          className="w-8 h-8 bg-muted rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
                          title="Website"
                        >
                          <Globe className="w-4 h-4" />
                        </a>
                      </div>
                      
                      <Button variant="outline" size="sm">
                        View Bio
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Industry Experts */}
        <section className="mb-16">
          <h2 className="font-display text-3xl font-bold text-center mb-12">
            Industry Experts & Researchers
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {industryExperts.map((speaker, index) => (
              <Card key={index} className="conference-card group">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <img
                      src={speaker.image}
                      alt={speaker.name}
                      className="w-16 h-16 rounded-full object-cover flex-shrink-0 group-hover:scale-110 transition-transform duration-300"
                    />
                    
                    <div className="flex-1 min-w-0">
                      <h3 className="font-display text-lg font-bold mb-1 truncate">{speaker.name}</h3>
                      <p className="text-primary font-semibold text-sm mb-1 truncate">{speaker.title}</p>
                      <p className="text-xs text-muted-foreground mb-3 truncate">{speaker.company}</p>
                      
                      <h4 className="font-semibold text-sm mb-2">{speaker.talkTitle}</h4>
                      
                      <div className="flex items-center justify-between">
                        <Badge className={getTrackColor(speaker.track)} variant="outline">
                          {speaker.track}
                        </Badge>
                        
                        <Button variant="ghost" size="sm" className="text-xs">
                          Details →
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Expertise Tags */}
                  <div className="mt-4 pt-4 border-t border-border">
                    <div className="flex flex-wrap gap-1">
                      {speaker.expertise.slice(0, 3).map((skill, skillIndex) => (
                        <span key={skillIndex} className="text-xs bg-muted px-2 py-1 rounded">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Call to Action */}
        <div className="text-center">
          <Card className="conference-card max-w-3xl mx-auto">
            <CardContent className="p-12">
              <Users className="w-12 h-12 text-primary mx-auto mb-6" />
              <h2 className="font-display text-3xl font-bold mb-6">
                Want to Speak at TechConf 2024?
              </h2>
              <p className="text-muted-foreground mb-8 text-lg">
                We're always looking for innovative speakers to share their expertise. 
                Submit your speaking proposal and join our amazing lineup of technology leaders.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
                <Button className="btn-conference">
                  Submit Speaking Proposal
                </Button>
                <Button variant="outline" className="btn-conference-outline">
                  Speaker Guidelines
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Speakers;