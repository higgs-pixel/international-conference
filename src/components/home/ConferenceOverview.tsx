import { Card, CardContent } from '@/components/ui/card';
import { Target, Users, Globe, Lightbulb, Rocket, Network } from 'lucide-react';

const ConferenceOverview = () => {
  const features = [
    {
      icon: Target,
      title: 'Mission-Driven',
      description: 'Advancing technology for global impact and sustainable innovation'
    },
    {
      icon: Users,
      title: 'Expert Network',
      description: 'Connect with 500+ industry leaders and visionary researchers'
    },
    {
      icon: Globe,
      title: 'Global Reach',
      description: 'Participants from 50+ countries sharing diverse perspectives'
    },
    {
      icon: Lightbulb,
      title: 'Innovation Focus',
      description: 'Cutting-edge research and breakthrough technology showcases'
    },
    {
      icon: Rocket,
      title: 'Future-Ready',
      description: 'Preparing for tomorrow\'s technological challenges and opportunities'
    },
    {
      icon: Network,
      title: 'Collaboration',
      description: 'Building partnerships that drive meaningful technological progress'
    },
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
            Conference <span className="text-gradient">Overview</span>
          </h2>
          <div className="max-w-4xl mx-auto">
            <p className="text-xl text-muted-foreground mb-8">
              TechConf 2024 is the premier global technology summit bringing together innovators, 
              researchers, and industry leaders to explore the future of technology and its impact on society.
            </p>
            <Card className="conference-card bg-gradient-to-br from-primary/5 to-secondary/5">
              <CardContent className="p-8">
                <p className="text-lg leading-relaxed text-muted-foreground">
                  Our mission is to foster collaboration, inspire innovation, and accelerate the development 
                  of technologies that will shape the next decade. Through keynote presentations, interactive 
                  workshops, and networking opportunities, we create an environment where breakthrough ideas flourish.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <Card key={index} className="conference-card group hover:scale-105 transition-all duration-300 animate-fade-in" 
                  style={{ animationDelay: `${index * 100}ms` }}>
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 rounded-full bg-gradient-primary mx-auto mb-4 
                  flex items-center justify-center group-hover:rotate-12 transition-transform duration-300">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ConferenceOverview;