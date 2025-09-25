import { Brain, Rocket, Shield, Cpu, Globe, Zap, Database, Users } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const Tracks = () => {
  const tracks = [
    {
      title: 'Artificial Intelligence & Machine Learning',
      icon: Brain,
      color: 'from-blue-500 to-cyan-500',
      description: 'Explore the latest breakthroughs in AI, machine learning, neural networks, and deep learning technologies.',
      sessions: 15,
      workshops: 4,
      speakers: 12,
      topics: [
        'Deep Learning & Neural Networks',
        'Natural Language Processing',
        'Computer Vision',
        'Reinforcement Learning',
        'AI Ethics & Bias',
        'MLOps & Production AI',
      ],
      highlights: [
        'Keynote by Yann LeCun on the Future of AI',
        'Hands-on TensorFlow Workshop',
        'AI Ethics Panel Discussion',
        'GPT and Large Language Models Session',
      ],
    },
    {
      title: 'Space Technology & Exploration',
      icon: Rocket,
      color: 'from-purple-500 to-pink-500',
      description: 'Discover cutting-edge developments in space exploration, satellite technology, and commercial spaceflight.',
      sessions: 12,
      workshops: 3,
      speakers: 10,
      topics: [
        'Commercial Spaceflight',
        'Satellite Communications',
        'Mars Mission Planning',
        'Space Manufacturing',
        'Orbital Debris Management',
        'Interplanetary Internet',
      ],
      highlights: [
        'Keynote by Elon Musk on Space Innovation',
        'NASA Mars Mission Workshop',
        'Commercial Space Industry Panel',
        'Satellite Technology Deep Dive',
      ],
    },
    {
      title: 'Cybersecurity & Privacy',
      icon: Shield,
      color: 'from-green-500 to-emerald-500',
      description: 'Learn about next-generation security solutions, privacy frameworks, and threat protection strategies.',
      sessions: 18,
      workshops: 5,
      speakers: 15,
      topics: [
        'Zero Trust Architecture',
        'Quantum Cryptography',
        'Privacy-Preserving Technologies',
        'Threat Intelligence',
        'Security Automation',
        'Incident Response',
      ],
      highlights: [
        'Keynote by Bruce Schneier on Future Security',
        'Ethical Hacking Workshop',
        'Zero Trust Implementation Session',
        'Privacy in the Digital Age Panel',
      ],
    },
    {
      title: 'Quantum Computing',
      icon: Cpu,
      color: 'from-indigo-500 to-purple-500',
      description: 'Dive into quantum computing fundamentals, algorithms, and real-world applications.',
      sessions: 10,
      workshops: 2,
      speakers: 8,
      topics: [
        'Quantum Algorithms',
        'Quantum Error Correction',
        'Quantum Cryptography',
        'Quantum Supremacy',
        'Hybrid Classical-Quantum Systems',
        'Quantum Hardware',
      ],
      highlights: [
        'Quantum Computing Fundamentals Session',
        'IBM Quantum Workshop',
        'Quantum Cryptography Deep Dive',
        'Future of Quantum Technologies Panel',
      ],
    },
    {
      title: 'Blockchain & Web3',
      icon: Database,
      color: 'from-yellow-500 to-orange-500',
      description: 'Explore decentralized technologies, cryptocurrency, smart contracts, and the future of Web3.',
      sessions: 14,
      workshops: 4,
      speakers: 11,
      topics: [
        'DeFi and Smart Contracts',
        'NFTs and Digital Assets',
        'Consensus Mechanisms',
        'Layer 2 Scaling Solutions',
        'Web3 Development',
        'Cryptocurrency Economics',
      ],
      highlights: [
        'Vitalik Buterin on Ethereum Future',
        'Smart Contract Development Workshop',
        'DeFi Innovation Panel',
        'Web3 User Experience Session',
      ],
    },
    {
      title: 'Internet of Things (IoT)',
      icon: Globe,
      color: 'from-teal-500 to-green-500',
      description: 'Discover IoT innovations, edge computing, smart cities, and connected device ecosystems.',
      sessions: 11,
      workshops: 3,
      speakers: 9,
      topics: [
        'Edge Computing',
        'Smart Cities',
        'Industrial IoT',
        'IoT Security',
        'Sensor Networks',
        'Connected Vehicles',
      ],
      highlights: [
        'Smart Cities Implementation Panel',
        'IoT Security Best Practices Workshop',
        'Edge Computing Architecture Session',
        'Industrial IoT Case Studies',
      ],
    },
    {
      title: 'Clean Technology & Sustainability',
      icon: Zap,
      color: 'from-lime-500 to-green-500',
      description: 'Focus on renewable energy, carbon capture, sustainable computing, and green technology solutions.',
      sessions: 9,
      workshops: 2,
      speakers: 7,
      topics: [
        'Renewable Energy Systems',
        'Carbon Capture Technology',
        'Sustainable Computing',
        'Green Data Centers',
        'Energy Storage Solutions',
        'Climate Tech Innovation',
      ],
      highlights: [
        'Clean Energy Innovation Panel',
        'Sustainable Computing Workshop',
        'Carbon Capture Technology Session',
        'Green Data Center Design',
      ],
    },
    {
      title: 'Human-Computer Interaction (HCI)',
      icon: Users,
      color: 'from-pink-500 to-rose-500',
      description: 'Explore user experience design, accessibility, augmented reality, and the future of human-tech interaction.',
      sessions: 8,
      workshops: 3,
      speakers: 6,
      topics: [
        'User Experience Design',
        'Accessibility Technology',
        'Augmented Reality',
        'Voice Interfaces',
        'Gesture Recognition',
        'Brain-Computer Interfaces',
      ],
      highlights: [
        'Accessible Technology Design Workshop',
        'AR/VR User Experience Panel',
        'Voice Interface Design Session',
        'Future of Human-AI Interaction',
      ],
    },
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-6">
            Conference Tracks
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Eight specialized tracks covering the most innovative and impactful areas 
            of technology, each designed to provide deep insights and practical knowledge.
          </p>
        </div>

        {/* Track Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mb-20">
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">97</div>
            <div className="text-sm text-muted-foreground">Total Sessions</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">26</div>
            <div className="text-sm text-muted-foreground">Workshops</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">78</div>
            <div className="text-sm text-muted-foreground">Expert Speakers</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">8</div>
            <div className="text-sm text-muted-foreground">Specialized Tracks</div>
          </div>
        </div>

        {/* Tracks Grid */}
        <div className="grid lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
          {tracks.map((track, index) => (
            <Card key={index} className="conference-card group">
              <CardContent className="p-8">
                {/* Track Header */}
                <div className="flex items-start space-x-4 mb-6">
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-r ${track.color} 
                    flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                    <track.icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="font-display text-xl font-bold mb-2">{track.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {track.description}
                    </p>
                  </div>
                </div>

                {/* Track Stats */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="text-center p-3 bg-muted/50 rounded-lg">
                    <div className="text-lg font-bold text-primary">{track.sessions}</div>
                    <div className="text-xs text-muted-foreground">Sessions</div>
                  </div>
                  <div className="text-center p-3 bg-muted/50 rounded-lg">
                    <div className="text-lg font-bold text-primary">{track.workshops}</div>
                    <div className="text-xs text-muted-foreground">Workshops</div>
                  </div>
                  <div className="text-center p-3 bg-muted/50 rounded-lg">
                    <div className="text-lg font-bold text-primary">{track.speakers}</div>
                    <div className="text-xs text-muted-foreground">Speakers</div>
                  </div>
                </div>

                {/* Topics */}
                <div className="mb-6">
                  <h4 className="font-semibold mb-3">Key Topics</h4>
                  <div className="flex flex-wrap gap-2">
                    {track.topics.map((topic, topicIndex) => (
                      <Badge key={topicIndex} variant="outline" className="text-xs">
                        {topic}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Highlights */}
                <div className="mb-6">
                  <h4 className="font-semibold mb-3">Track Highlights</h4>
                  <ul className="space-y-2">
                    {track.highlights.map((highlight, highlightIndex) => (
                      <li key={highlightIndex} className="text-sm text-muted-foreground flex items-start">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Button */}
                <Button variant="outline" className="w-full btn-conference-outline">
                  View Full Track Schedule
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-20">
          <Card className="conference-card max-w-3xl mx-auto">
            <CardContent className="p-12">
              <h2 className="font-display text-3xl font-bold mb-6">
                Can't Decide Which Track to Follow?
              </h2>
              <p className="text-muted-foreground mb-8 text-lg">
                Don't worry! Many sessions are recorded, and you'll have access to all track materials. 
                Plus, our mobile app helps you create a personalized schedule across multiple tracks.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
                <Button className="btn-conference">
                  Build My Schedule
                </Button>
                <Button variant="outline" className="btn-conference-outline">
                  Download Track Guide
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Tracks;